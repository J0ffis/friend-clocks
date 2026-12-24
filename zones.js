// Time zone maths. All offsets and clock changes come from the browser's copy of
// the IANA time zone database, so daylight saving is never hard-coded here.

const MINUTE = 60000;
const formatters = new Map();

// Wall-clock reading in a zone, expressed as if it were UTC.
function wallClock(date, zone) {
  if (!formatters.has(zone)) {
    formatters.set(zone, new Intl.DateTimeFormat("en-US", {
      timeZone: zone, hourCycle: "h23",
      year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric",
    }));
  }
  const p = Object.fromEntries(formatters.get(zone).formatToParts(date).map(({ type, value }) => [type, Number(value)]));
  return new Date(Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute));
}

// Minutes ahead of UTC at a given moment.
function offsetAt(time, zone) {
  const whole = Math.floor(time / MINUTE) * MINUTE;
  return (wallClock(new Date(whole), zone).getTime() - whole) / MINUTE;
}

function span(minutes) {
  const h = Math.floor(Math.abs(minutes) / 60);
  const m = Math.abs(minutes) % 60;
  return [h && `${h}h`, m && `${m}m`].filter(Boolean).join(" ");
}

const cityName = (zone) => zone.split("/").pop().replaceAll("_", " ");

// A country's zones, merged where the clocks read the same for the next two years.
function zoneChoices(zones, now = Date.now()) {
  const groups = new Map();
  for (const zone of zones) {
    const signature = Array.from({ length: 104 }, (_, week) => offsetAt(now + week * 7 * 86400000, zone)).join();
    if (!groups.has(signature)) groups.set(signature, []);
    groups.get(signature).push(zone);
  }
  return [...groups.values()];
}

function zoneLabel([zone, ...others]) {
  const generic = new Intl.DateTimeFormat("en-US", { timeZone: zone, timeZoneName: "longGeneric" })
    .formatToParts(new Date())
    .find((part) => part.type === "timeZoneName").value;
  const also = others.slice(0, 3).map(cityName).join(", ");
  return `${cityName(zone)}${also ? `, ${also}` : ""}${others.length > 3 ? "…" : ""} (${generic})`;
}

// Daylight saving means: ahead of the zone's own standard offset for this year.
function onDaylightSaving(time, zone) {
  const year = new Date(time).getUTCFullYear();
  const january = offsetAt(Date.UTC(year, 0, 1), zone);
  const july = offsetAt(Date.UTC(year, 6, 1), zone);
  return january !== july && offsetAt(time, zone) === Math.max(january, july);
}

// The next moment either zone moves its clocks, within about a year.
const changeCache = new Map();
function nextChange(time, theirs, mine) {
  const key = `${theirs}|${mine}|${Math.floor(time / 3600000)}`;
  if (changeCache.has(key)) return changeCache.get(key);

  const read = (t) => [offsetAt(t, theirs), offsetAt(t, mine)];
  const start = read(time);
  const moved = (t) => read(t).some((offset, i) => offset !== start[i]);
  let result = null;
  for (let low = time, day = 1; day <= 370; day++) {
    let high = time + day * 86400000;
    if (moved(high)) {
      while (high - low > MINUTE) {
        const middle = (low + high) / 2;
        if (moved(middle)) high = middle;
        else low = middle;
      }
      const after = read(high);
      result = {
        at: high,
        theirShift: after[0] - start[0],
        myShift: after[1] - start[1],
        difference: after[0] - after[1],
      };
      break;
    }
    low = high;
  }
  changeCache.set(key, result);
  return result;
}

function changeText(time, theirs, mine) {
  const change = nextChange(time, theirs, mine);
  const now = onDaylightSaving(time, theirs) ? "They're on daylight saving time. " : "";
  if (!change) return `${now}No clock changes coming for either of you in the next year.`;
  const move = (who, minutes) => minutes && `${who} go ${minutes > 0 ? "forward" : "back"} ${span(minutes)}`;
  const moves = [move("their clocks", change.theirShift), move("yours", change.myShift)].filter(Boolean).join(" and ");
  // Name the date where the change happens.
  const where = change.theirShift ? theirs : mine;
  const date = new Intl.DateTimeFormat("en-US", { timeZone: where, month: "short", day: "numeric", year: "numeric" }).format(change.at);
  const after = change.difference
    ? `they'll be ${span(change.difference)} ${change.difference > 0 ? "ahead" : "behind"}`
    : "you'll be on the same time";
  return `${now}On ${date}, ${moves}: ${after}.`;
}
