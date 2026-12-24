const STORE = "friend-clocks";
const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
const $ = (id) => document.getElementById(id);
const DAY = 86400000;

let state = load();
let shiftHours = 0;
let editingId = null;
let incoming = [];

// ---------- storage ----------

function isZone(zone) {
  try {
    new Intl.DateTimeFormat("en", { timeZone: zone });
    return true;
  } catch {
    return false;
  }
}

// A trip's last day is stored as YYYY-MM-DD.
function isDay(text) {
  return /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(Date.parse(text));
}

// Anything from storage, a file or a link passes through here.
function clean(list) {
  if (!Array.isArray(list)) return [];
  return list
    .filter((f) => f && typeof f.name === "string" && f.name.trim() && Object.hasOwn(CULTURES, f.country) && typeof f.zone === "string" && isZone(f.zone) && (f.until == null || isDay(f.until)))
    .map((f) => ({ id: crypto.randomUUID?.() ?? String(Math.random()), name: f.name.trim().slice(0, 40), country: f.country, zone: f.zone, ...(f.until && { until: f.until }) }));
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE)) || {};
    return { friends: clean(saved.friends), hour12: saved.hour12 ?? true };
  } catch {
    return { friends: [], hour12: true };
  }
}

function save() {
  try {
    localStorage.setItem(STORE, JSON.stringify(state));
  } catch {
    say("Couldn't save in this browser. Use Export to keep a copy.");
  }
}

const portable = () => state.friends.map(({ name, country, zone, until }) => ({ name, country, zone, until }));

function merge(list) {
  const key = (f) => `${f.name}|${f.country}|${f.zone}|${f.until ?? ""}`;
  const have = new Set(state.friends.map(key));
  const fresh = clean(list).filter((f) => !have.has(key(f)) && !isOver(f));
  state.friends.push(...fresh);
  save();
  render();
  return fresh.length;
}

// ---------- time maths ----------

const dayNumber = (wall) => Math.floor(wall.getTime() / DAY);

function describeDiff(theirs, mine) {
  const minutes = Math.round((theirs - mine) / 60000);
  const days = dayNumber(theirs) - dayNumber(mine);
  const dayText = days > 0 ? " · their tomorrow" : days < 0 ? " · their yesterday" : "";
  if (minutes === 0) return "Same time as you";
  return `${span(minutes)} ${minutes > 0 ? "ahead" : "behind"}${dayText}`;
}

function vibe(hour) {
  if (hour >= 23 || hour < 7) return ["🌙", "Probably asleep"];
  if (hour < 9) return ["🌅", "Just waking up"];
  if (hour < 18) return ["☀️", "Daytime, might be busy"];
  return ["🌆", "Evening, good time to chat"];
}

// Today's holidays, or else the next one.
function holidayInfo(culture, wall) {
  const today = dayNumber(wall);
  const year = wall.getUTCFullYear();
  const upcoming = [year, year + 1]
    .flatMap((y) => culture.holidays.map((h) => {
      const md = h.on(y);
      return md && { name: h.name, day: Date.UTC(y, md[0] - 1, md[1]) / DAY };
    }))
    .filter((h) => h && h.day >= today)
    .sort((a, b) => a.day - b.day);
  const now = upcoming.filter((h) => h.day === today);
  if (now.length) return { isToday: true, text: `Today: ${now.map((h) => h.name).join(" + ")}` };
  const next = upcoming[0];
  if (!next) return { isToday: false, text: "No upcoming holiday listed" };
  const wait = next.day - today;
  return { isToday: false, text: `Next: ${next.name} ${wait === 1 ? "tomorrow" : `in ${wait} days`}` };
}

// ---------- trips ----------

// Days until the trip's last day, on the clock's own calendar. Negative once it is over.
const daysLeft = (friend, date) => Date.parse(friend.until) / DAY - dayNumber(wallClock(date, friend.zone));

const isOver = (friend) => Boolean(friend.until) && daysLeft(friend, new Date()) < 0;

function tripText(friend, date) {
  const left = daysLeft(friend, date);
  if (left < 0) return "✈️ Trip will be over by then";
  const day = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric" }).format(Date.parse(friend.until));
  return `✈️ Here until ${day} · ${left === 0 ? "last day" : `${left} day${left === 1 ? "" : "s"} left`}`;
}

// Doesn't save, because a tab left open could overwrite newer changes from another tab.
// Finished trips still in storage are dropped the next time the page opens.
function removeFinishedTrips() {
  const over = state.friends.filter(isOver);
  if (!over.length) return false;
  state.friends = state.friends.filter((f) => !over.includes(f));
  say(`Trip over, clock removed: ${over.map((f) => f.name).join(", ")}.`);
  return true;
}

// ---------- rendering ----------

// A fixed shuffle, so sayings, greetings and phrases take turns.
const shuffled = new WeakMap();
function mixed(items) {
  if (!shuffled.has(items)) {
    const hash = (text) => [...text].reduce((h, c) => (Math.imul(h, 31) + c.codePointAt(0)) | 0, 7);
    shuffled.set(items, [...items].sort((a, b) => hash(a.original) - hash(b.original)));
  }
  return shuffled.get(items);
}

function showSource(link, url) {
  const safe = typeof url === "string" && url.startsWith("https://");
  link.hidden = !safe;
  if (safe && link.getAttribute("href") !== url) link.href = url;
}

// Some countries mix languages, so name the entry's own one when it isn't the main one.
const languageNames = new Intl.DisplayNames("en", { type: "language" });
// Languages that browsers don't know, or list under a less familiar name.
const LANGUAGES = {
  arz: "Egyptian Arabic", pcm: "Nigerian Pidgin", ilo: "Ilocano", bn: "Bengali", st: "Sesotho", tn: "Setswana",
};
function languageName(saying, culture) {
  const base = (tag) => tag.split("-")[0];
  if (!saying.lang || base(saying.lang) === base(culture.lang)) return culture.language;
  return LANGUAGES[base(saying.lang)] ?? languageNames.of(base(saying.lang));
}

const viewedDate = () => new Date(Date.now() + shiftHours * 3600000);

const timeText = (date, zone) =>
  new Intl.DateTimeFormat("en-US", { timeZone: zone, hour: "numeric", minute: "2-digit", hour12: state.hour12 }).format(date);

// Friends whose clocks always agree, daylight saving included, share a stack.
function stacks(friends) {
  const groups = zoneChoices([...new Set(friends.map((f) => f.zone))]);
  return groups.map((zones) => friends.filter((f) => zones.includes(f.zone)));
}

// Cards overlap with only their name strips showing, and one card at a time is open.
// The strips never move, so the pointer can't end up over a different friend.
function stackCards(cards, openId) {
  const stack = document.createElement("div");
  stack.className = "stack";
  stack.style.setProperty("--count", cards.length);
  let timer;
  let kept = false;
  const open = (card) => {
    for (const other of cards) {
      other.classList.toggle("open", other === card);
      other.querySelector(".strip").setAttribute("aria-expanded", other === card);
    }
  };
  cards.forEach((card, index) => {
    card.style.setProperty("--index", index);
    const strip = document.createElement("button");
    strip.className = "strip";
    const title = card.querySelector("h2");
    strip.append(...title.childNodes);
    title.append(strip);
    // The short wait lets the pointer cross other strips on its way down to the open card.
    card.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse" && !kept) timer = setTimeout(open, 150, card);
    });
    card.addEventListener("pointerleave", () => clearTimeout(timer));
    // A click keeps the card open until the pointer leaves the stack.
    card.addEventListener("click", () => {
      clearTimeout(timer);
      kept = true;
      open(card);
    });
  });
  stack.addEventListener("pointerleave", () => (kept = false));
  open(cards.find((card) => card.dataset.id === openId) ?? cards.at(-1));
  stack.append(...cards);
  return stack;
}

function buildCard(friend) {
  const card = $("card-template").content.firstElementChild.cloneNode(true);
  card.dataset.id = friend.id;
  card.querySelector(".edit").addEventListener("click", () => openDialog(friend));
  const remove = card.querySelector(".remove");
  remove.addEventListener("click", () => {
    if (remove.dataset.armed) {
      state.friends = state.friends.filter((f) => f.id !== friend.id);
      save();
      render();
      return;
    }
    remove.dataset.armed = "1";
    remove.textContent = "Click again to remove";
    setTimeout(() => {
      delete remove.dataset.armed;
      remove.textContent = "Remove";
    }, 3000);
  });
  return card;
}

function render() {
  const main = $("clocks");
  const openIds = [...main.querySelectorAll(".stack .open")].map((card) => card.dataset.id);
  main.replaceChildren();
  if (!state.friends.length) {
    const p = document.createElement("p");
    p.className = "empty";
    p.textContent = "No friends on the map yet. Add one to start a clock.";
    main.append(p);
  }
  const now = new Date();
  const sorted = [...state.friends].sort((a, b) => wallClock(now, a.zone) - wallClock(now, b.zone) || a.name.localeCompare(b.name));
  for (const group of stacks(sorted)) {
    const cards = group.map(buildCard);
    const openId = group.find((f) => openIds.includes(f.id))?.id;
    main.append(cards.length > 1 ? stackCards(cards, openId) : cards[0]);
  }
  tick();
}

function tick() {
  if (removeFinishedTrips()) return render();
  const date = viewedDate();
  const mine = wallClock(date, localZone);
  $("local-time").textContent = timeText(date, localZone);
  $("local-zone").textContent = `(${localZone.replaceAll("_", " ")})`;

  for (const card of document.querySelectorAll(".card")) {
    const friend = state.friends.find((f) => f.id === card.dataset.id);
    const culture = CULTURES[friend.country];
    const wall = wallClock(date, friend.zone);
    const [icon, mood] = vibe(wall.getUTCHours());
    const holiday = holidayInfo(culture, wall);
    // Saying and fact change at their midnight.
    const pick = (list) => list[dayNumber(wall) % list.length];
    const extra = CONTENT[friend.country];
    const items = extra?.items?.length ? mixed(extra.items) : culture.sayings;
    const saying = pick(items);
    const facts = extra?.facts?.length ? extra.facts.map((f) => f.text) : culture.facts;
    const set = (selector, text) => {
      const el = card.querySelector(selector);
      if (el.textContent !== text) el.textContent = text;
    };

    set(".flag", culture.flag);
    set(".name", friend.name);
    set(".sky", icon);
    set(".who", friend.name);
    set(".place", `${culture.country} · ${friend.zone.replaceAll("_", " ")}`);
    set(".time", timeText(date, friend.zone));
    card.querySelector(".trip").hidden = !friend.until;
    if (friend.until) set(".trip", tripText(friend, date));
    set(".date", new Intl.DateTimeFormat("en-US", { timeZone: friend.zone, weekday: "long", month: "long", day: "numeric" }).format(date));
    set(".diff", describeDiff(wall, mine));
    set(".vibe", mood);
    set(".clock-change", changeText(date.getTime(), friend.zone, localZone));
    set(".holiday", holiday.text);
    const kind = { saying: "Saying", greeting: "Greeting", phrase: "Phrase" }[saying.type];
    set(".saying h3", `${kind ? `${kind} of the day` : culture.basic ? "Say hello" : "Saying of the day"} · ${languageName(saying, culture)}`);
    set(".roman", saying.roman || "");
    showSource(card.querySelector(".saying .source"), saying.source);
    set(".original", saying.original);
    set(".meaning", saying.meaning);
    card.querySelector(".trivia").hidden = !facts.length;
    if (facts.length) {
      // Facts change on Mondays.
      const index = Math.floor((dayNumber(wall) + 3) / 7) % facts.length;
      set(".fact", facts[index]);
      showSource(card.querySelector(".trivia .source"), extra?.facts?.[index]?.source);
    }
    card.querySelector(".original").lang = saying.lang || culture.lang;
    card.querySelector(".original").dir = "auto";
    card.querySelector(".holiday").classList.toggle("today", holiday.isToday);
    card.classList.toggle("night", wall.getUTCHours() < 7 || wall.getUTCHours() >= 19);
  }
}

// ---------- add / edit ----------

// Extra words people might type for a country.
const ALIASES = {
  US: "us usa america", GB: "uk britain england wales", NL: "holland", CZ: "czech republic",
  KR: "korea", KP: "korea", CI: "ivory coast", TR: "turkey", MM: "burma", SZ: "swaziland", AE: "uae dubai",
};

const plain = (text) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

function listCountries(query, selected) {
  const words = plain(query).split(/\s+/).filter(Boolean);
  // "usa" is the United States before it's Hausa, then names that start with the search.
  const rank = ([code, c]) => {
    if (ALIASES[code]?.split(" ").includes(plain(query).trim())) return 0;
    return plain(c.country).startsWith(plain(query)) ? 1 : 2;
  };
  const matches = Object.entries(CULTURES)
    .filter(([code, c]) => {
      const haystack = plain(`${c.country} ${c.language} ${code} ${ALIASES[code] ?? ""}`);
      return words.every((word) => haystack.includes(word));
    })
    .sort((a, b) => rank(a) - rank(b) || a[1].country.localeCompare(b[1].country));
  const select = $("f-country");
  select.replaceChildren(...matches.map(([code, c]) => new Option(`${c.flag} ${c.country}`, code)));
  select.value = matches.some(([code]) => code === selected) && !query ? selected : matches[0]?.[0] ?? "";
}

// The zone follows from the country. Only countries whose clocks differ by region ask which part.
function showZones(country, saved) {
  const groups = country ? zoneChoices(CULTURES[country].zones) : [];
  const options = groups.map((group) => {
    const value = group.includes(saved) ? saved : group[0];
    return new Option(zoneLabel(group), value, false, value === saved);
  });
  $("f-zone").replaceChildren(...options);
  $("f-zone-pick").hidden = options.length < 2;
  $("f-zone-auto").hidden = options.length !== 1;
  $("f-zone-auto").textContent = options.length === 1 ? `Time zone: ${options[0].text}` : "";
}

// Disabled while hidden, so an empty date can't block saving.
function showTrip(on) {
  $("f-trip").checked = on;
  $("f-until").disabled = !on;
  $("f-until-pick").hidden = !on;
}

function openDialog(friend) {
  editingId = friend?.id ?? null;
  $("dialog-title").textContent = friend ? "Edit friend" : "Add friend";
  $("f-name").value = friend?.name ?? "";
  $("f-search").value = "";
  listCountries("", friend?.country ?? "JP");
  showZones($("f-country").value, friend?.zone);
  $("f-until").value = friend?.until ?? "";
  showTrip(Boolean(friend?.until));
  $("f-error").textContent = "";
  $("friend-dialog").showModal();
  $("f-country").selectedOptions[0]?.scrollIntoView({ block: "nearest" });
}

// Shows the picked country in the search box and moves on to what's left to do.
function confirmCountry() {
  const country = $("f-country").value;
  if (!country) return;
  $("f-search").value = CULTURES[country].country;
  const next = $("f-zone-pick").hidden ? document.querySelector("#friend-form [type=submit]") : $("f-zone");
  next.focus();
}

function setup() {
  $("f-search").addEventListener("input", (e) => {
    listCountries(e.target.value, $("f-country").value);
    showZones($("f-country").value);
  });
  // Up and down move the highlight without leaving the search box.
  $("f-search").addEventListener("keydown", (e) => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[e.key];
    if (!step || e.isComposing) return;
    e.preventDefault();
    const select = $("f-country");
    const option = select.options[select.selectedIndex + step];
    if (!option) return;
    option.selected = true;
    option.scrollIntoView({ block: "nearest" });
    showZones(select.value);
  });
  // Enter picks the highlighted country instead of saving the form.
  for (const id of ["f-search", "f-country"]) {
    $(id).addEventListener("keydown", (e) => {
      if (e.key !== "Enter" || e.isComposing) return;
      e.preventDefault();
      if (!e.repeat) confirmCountry();
    });
  }
  // Holding Enter to pick a country shouldn't run on into Save.
  $("friend-form").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.repeat) e.preventDefault();
  });
  $("f-country").addEventListener("change", (e) => showZones(e.target.value));

  $("f-trip").addEventListener("change", (e) => showTrip(e.target.checked));

  $("add-btn").addEventListener("click", () => openDialog());
  $("cancel-btn").addEventListener("click", () => $("friend-dialog").close());
  $("friend-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const zone = $("f-zone").value;
    const [friend] = clean([{ name: $("f-name").value, country: $("f-country").value, zone, until: $("f-trip").checked ? $("f-until").value : undefined }]);
    if (!friend) {
      $("f-error").textContent = "Enter a name and pick a country.";
      return;
    }
    if (isOver(friend)) {
      $("f-error").textContent = "That day is already over there. Pick a later one.";
      return;
    }
    const index = state.friends.findIndex((f) => f.id === editingId);
    if (index >= 0) state.friends[index] = { ...friend, id: editingId };
    else state.friends.push(friend);
    save();
    $("friend-dialog").close();
    render();
  });

  $("shift").addEventListener("input", (e) => setShift(Number(e.target.value)));
  $("shift-reset").addEventListener("click", () => setShift(0));
  $("format-btn").addEventListener("click", () => {
    state.hour12 = !state.hour12;
    save();
    tick();
  });

  $("share-btn").addEventListener("click", async () => {
    if (!state.friends.length) return say("Add a friend first.");
    const url = `${location.href.split("#")[0]}#friends=${encodeURIComponent(JSON.stringify(portable()))}`;
    try {
      await navigator.clipboard.writeText(url);
      say("Link copied. It contains your friends' names and trip dates, so send it only to people you trust.");
    } catch {
      location.hash = url.split("#")[1];
      say("Couldn't copy automatically. Copy the link from the address bar.");
    }
  });
  $("export-btn").addEventListener("click", () => {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([JSON.stringify(portable(), null, 2)], { type: "application/json" }));
    link.download = "friend-clocks.json";
    link.click();
    URL.revokeObjectURL(link.href);
  });
  $("import-btn").addEventListener("click", () => $("import-file").click());
  $("import-file").addEventListener("change", async (e) => {
    try {
      say(`Added ${merge(JSON.parse(await e.target.files[0].text()))} friend(s).`);
    } catch {
      say("That file isn't a friend clocks export.");
    }
    e.target.value = "";
  });

  $("incoming-yes").addEventListener("click", () => {
    say(`Added ${merge(incoming)} friend(s).`);
    closeIncoming();
  });
  $("incoming-no").addEventListener("click", closeIncoming);
  window.addEventListener("hashchange", readLink);

  if (removeFinishedTrips()) save();
  readLink();
  render();
  setInterval(tick, 1000);
}

function setShift(hours) {
  shiftHours = hours;
  $("shift").value = hours;
  $("shift-label").textContent = hours ? `${hours} hour${hours === 1 ? "" : "s"} from now` : "right now";
  tick();
}

function readLink() {
  if (!location.hash.startsWith("#friends=")) return;
  try {
    incoming = clean(JSON.parse(decodeURIComponent(location.hash.slice(9)))).filter((f) => !isOver(f));
  } catch {
    incoming = [];
  }
  if (!incoming.length) return say("That share link has no friends to add, or their trips are over.");
  $("incoming-text").textContent = `This link shares: ${incoming.map((f) => f.name).join(", ")}.`;
  $("incoming").hidden = false;
}

function closeIncoming() {
  $("incoming").hidden = true;
  history.replaceState(null, "", location.pathname + location.search);
}

function say(message) {
  $("status").textContent = message;
}

setup();
