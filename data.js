// Culture data. To add a country, copy a block and edit it.
//
// Holiday rules:
//   fixed(month, day, name)                  same date every year
//   nth(month, weekday, n, name)             n-th weekday of a month (0 = Sunday)
//   easter(offsetDays, name)                 relative to Western Easter Sunday
//   listed(name, ["YYYY-MM-DD", ...])        lunar and other moving dates (needs topping up after 2028)
//
// Holidays were checked in December 2026. The README lists sources and what is still unconfirmed.

const fixed = (month, day, name) => ({ name, on: () => [month, day] });
const nth = (month, weekday, n, name) => ({
  name,
  on: (year) => {
    const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
    return [month, 1 + ((weekday - first + 7) % 7) + (n - 1) * 7];
  },
});
const easter = (offset, name) => ({
  name,
  on: (year) => {
    // Anonymous Gregorian computus
    const a = year % 19, b = Math.floor(year / 100), c = year % 100;
    const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    const date = new Date(Date.UTC(year, month - 1, day + offset));
    return [date.getUTCMonth() + 1, date.getUTCDate()];
  },
});
const listed = (name, dates) => ({
  name,
  on: (year) => {
    const hit = dates.find((d) => d.startsWith(year + "-"));
    return hit ? hit.split("-").slice(1).map(Number) : null;
  },
});

// The Friday that falls between June 19 and 25.
const midsummerEve = (name) => ({
  name,
  on: (year) => [6, 19 + ((5 - new Date(Date.UTC(year, 5, 19)).getUTCDay() + 7) % 7)],
});

// Ireland's public holiday: the first Monday of February, or February 1 when that is a Friday.
const stBrigid = {
  name: "St Brigid's Day",
  on: (year) => {
    const weekday = new Date(Date.UTC(year, 1, 1)).getUTCDay();
    return [2, weekday === 5 ? 1 : 1 + ((1 - weekday + 7) % 7)];
  },
};

const newYear = fixed(1, 1, "New Year's Day 🎆");
const christmasEve = fixed(12, 24, "Christmas Eve 🎄");
const christmas = fixed(12, 25, "Christmas Day 🎁");
const nye = fixed(12, 31, "New Year's Eve 🥂");
// Eid dates differ by country, so each country lists its own.
const eidFitr = (...dates) => listed("Eid al-Fitr 🌙 (may vary by a day)", dates);
const eidAdha = (...dates) => listed("Eid al-Adha 🐑 (may vary by a day)", dates);

const s = (original, meaning) => ({ original, meaning });

const CULTURES = {
  US: {
    country: "United States", flag: "🇺🇸", language: "English", lang: "en",
    zones: ["America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles", "America/Anchorage", "Pacific/Honolulu"],
    holidays: [newYear, fixed(7, 4, "Independence Day 🎇"), fixed(10, 31, "Halloween 🎃"), nth(11, 4, 4, "Thanksgiving 🦃"), christmasEve, christmas, nye],
    sayings: [s("Don't count your chickens before they hatch.", "Wait until it actually happens."), s("The early bird gets the worm.", "Starting early pays off."), s("Actions speak louder than words.", "Show it, don't just say it.")],
    facts: ["The US has no official national dish, though apple pie often gets the title informally.", "Alaska has a longer coastline than all the other states combined.", "The Library of Congress is one of the largest libraries in the world."],
  },
  CA: {
    country: "Canada", flag: "🇨🇦", language: "Canadian French", lang: "fr-CA",
    zones: ["America/Toronto", "America/Vancouver", "America/Edmonton", "America/Winnipeg", "America/Halifax", "America/St_Johns"],
    holidays: [newYear, fixed(7, 1, "Canada Day 🍁"), nth(10, 1, 2, "Thanksgiving 🦃"), christmas, fixed(12, 26, "Boxing Day 📦")],
    sayings: [s("Lâche pas la patate !", "Literally 'don't drop the potato': hang in there."), s("C'est pas grave.", "No big deal."), s("Attache ta tuque !", "Literally 'tie on your toque': hold on, here we go.")],
    facts: ["Canada has the longest coastline of any country.", "Quebec produces most of the world's maple syrup.", "Newfoundland time is offset by a half hour from its neighbours."],
  },
  MX: {
    country: "Mexico", flag: "🇲🇽", language: "Spanish", lang: "es-MX",
    zones: ["America/Mexico_City", "America/Tijuana", "America/Cancun", "America/Monterrey"],
    holidays: [newYear, fixed(1, 6, "Día de Reyes 👑"), fixed(9, 16, "Independence Day 🇲🇽"), fixed(11, 2, "Día de Muertos 💀"), christmasEve, christmas],
    sayings: [s("Al mal tiempo, buena cara.", "Put on a good face in bad times."), s("Camarón que se duerme, se lo lleva la corriente.", "The shrimp that sleeps gets carried off by the current."), s("Más vale tarde que nunca.", "Better late than never.")],
    facts: ["Chocolate has its roots in Mesoamerica, where cacao was enjoyed as a drink.", "Mexico City is built over the old Aztec capital, Tenochtitlan.", "Mexico recognizes dozens of Indigenous languages alongside Spanish."],
  },
  CO: {
    country: "Colombia", flag: "🇨🇴", language: "Spanish", lang: "es-CO",
    zones: ["America/Bogota"],
    holidays: [newYear, fixed(7, 20, "Independence Day 🇨🇴"), fixed(12, 7, "Día de las Velitas 🕯️"), christmasEve, christmas, nye],
    sayings: [s("No hay mal que por bien no venga.", "Every cloud has a silver lining."), s("Al que madruga, Dios le ayuda.", "God helps those who rise early."), s("Paso a paso se va lejos.", "Step by step you go far.")],
    facts: ["Colombia has coasts on both the Pacific Ocean and the Caribbean Sea.", "It has more bird species than almost any other country.", "Tejo, a sport with metal discs and small gunpowder targets, is a national sport."],
  },
  BR: {
    country: "Brazil", flag: "🇧🇷", language: "Portuguese", lang: "pt-BR",
    zones: ["America/Sao_Paulo", "America/Manaus", "America/Recife"],
    holidays: [newYear, easter(-47, "Carnival 🎭"), fixed(6, 24, "Festa Junina (São João) 🔥"), fixed(9, 7, "Independence Day 🇧🇷"), christmasEve, christmas, nye],
    sayings: [s("De grão em grão, a galinha enche o papo.", "Grain by grain, the hen fills her belly."), s("Quem não tem cão, caça com gato.", "No dog? Hunt with a cat: make do."), s("Água mole em pedra dura, tanto bate até que fura.", "Soft water on hard rock eventually wears a hole.")],
    facts: ["Brazil is home to the largest share of the Amazon rainforest.", "It is the largest Portuguese-speaking country in the world.", "Brazil has won the men's football World Cup five times."],
  },
  AR: {
    country: "Argentina", flag: "🇦🇷", language: "Spanish", lang: "es-AR",
    zones: ["America/Argentina/Buenos_Aires", "America/Buenos_Aires"],
    holidays: [newYear, fixed(5, 25, "May Revolution Day 🇦🇷"), fixed(7, 9, "Independence Day"), fixed(7, 20, "Friend's Day 🧉"), christmasEve, christmas],
    sayings: [s("No hay dos sin tres.", "Things come in threes."), s("A caballo regalado no se le miran los dientes.", "Don't look a gift horse in the mouth."), s("Más sabe el diablo por viejo que por diablo.", "Experience beats cleverness.")],
    facts: ["Sharing mate from one gourd is a classic sign of friendship.", "Tango grew up around Buenos Aires and Montevideo.", "Aconcagua, the highest peak in the Americas, is in Argentina."],
  },
  GB: {
    country: "United Kingdom", flag: "🇬🇧", language: "English", lang: "en-GB",
    zones: ["Europe/London"],
    holidays: [newYear, fixed(11, 5, "Bonfire Night 🎆"), christmas, fixed(12, 26, "Boxing Day 📦"), nye],
    sayings: [s("It's not my cup of tea.", "I'm not keen on it."), s("Every cloud has a silver lining.", "There's some good in bad news."), s("Bob's your uncle.", "And there you have it.")],
    facts: ["Big Ben is strictly the name of the great bell, not the tower.", "The London Underground is the world's oldest underground railway.", "Wales has a village whose full name is 58 letters long."],
  },
  IE: {
    country: "Ireland", flag: "🇮🇪", language: "Irish", lang: "ga",
    zones: ["Europe/Dublin"],
    holidays: [newYear, stBrigid, fixed(3, 17, "St Patrick's Day ☘️"), fixed(10, 31, "Halloween 🎃"), christmas, fixed(12, 26, "St Stephen's Day")],
    sayings: [s("Ar scáth a chéile a mhaireann na daoine.", "People live in each other's shelter."), s("Níl aon tinteán mar do thinteán féin.", "There's no hearth like your own."), s("Is fearr Gaeilge briste ná Béarla cliste.", "Broken Irish is better than clever English.")],
    facts: ["Halloween traces back to the Gaelic festival of Samhain.", "The harp is Ireland's national emblem.", "Irish is the first official language of the country."],
  },
  FR: {
    country: "France", flag: "🇫🇷", language: "French", lang: "fr",
    zones: ["Europe/Paris"],
    holidays: [newYear, fixed(2, 2, "La Chandeleur (crêpe day) 🥞"), fixed(5, 1, "Labour Day, with lily of the valley"), fixed(7, 14, "Bastille Day 🎆"), christmasEve, christmas],
    sayings: [s("Petit à petit, l'oiseau fait son nid.", "Little by little, the bird builds its nest."), s("Qui vivra verra.", "Time will tell."), s("Il n'y a pas le feu au lac.", "The lake isn't on fire: no rush.")],
    facts: ["A French law protects what may be sold as a 'traditional' baguette.", "Counting 80 is 'quatre-vingts', literally four twenties.", "France uses more time zones than any other country, thanks to overseas territories."],
  },
  DE: {
    country: "Germany", flag: "🇩🇪", language: "German", lang: "de",
    zones: ["Europe/Berlin"],
    holidays: [newYear, fixed(10, 3, "German Unity Day 🇩🇪"), fixed(12, 6, "St Nicholas Day 👢"), christmasEve, christmas, fixed(12, 31, "Silvester 🎆")],
    sayings: [s("Übung macht den Meister.", "Practice makes perfect."), s("Ich verstehe nur Bahnhof.", "'I only understand train station': it's all Greek to me."), s("Aller Anfang ist schwer.", "Every beginning is hard.")],
    facts: ["On New Year's Eve many people watch the English sketch 'Dinner for One'.", "Germany borders nine countries.", "Wishing someone happy birthday early is considered bad luck."],
  },
  ES: {
    country: "Spain", flag: "🇪🇸", language: "Spanish", lang: "es",
    zones: ["Europe/Madrid", "Atlantic/Canary"],
    holidays: [newYear, fixed(1, 6, "Día de Reyes 👑"), fixed(10, 12, "National Day 🇪🇸"), christmasEve, christmas, fixed(12, 31, "Nochevieja: 12 grapes at midnight 🍇")],
    sayings: [s("No por mucho madrugar amanece más temprano.", "Getting up early won't make the sun rise sooner."), s("En boca cerrada no entran moscas.", "Flies don't enter a closed mouth."), s("Poco a poco se va lejos.", "Little by little you go far.")],
    facts: ["Dinner often starts at 9 pm or later.", "Spain's national anthem has no official lyrics.", "A restaurant in Madrid, Botín, is often cited as the world's oldest still operating."],
  },
  IT: {
    country: "Italy", flag: "🇮🇹", language: "Italian", lang: "it",
    zones: ["Europe/Rome"],
    holidays: [newYear, fixed(1, 6, "Epiphany: La Befana 🧹"), fixed(6, 2, "Republic Day 🇮🇹"), fixed(8, 15, "Ferragosto ☀️"), christmasEve, christmas],
    sayings: [s("Chi va piano va sano e va lontano.", "Go slowly, go safely, go far."), s("In bocca al lupo!", "'Into the wolf's mouth': good luck!"), s("Meglio tardi che mai.", "Better late than never.")],
    facts: ["Italy has more UNESCO World Heritage Sites than any other country.", "Cappuccino is traditionally a morning drink.", "The country surrounds two independent states: San Marino and Vatican City."],
  },
  NL: {
    country: "Netherlands", flag: "🇳🇱", language: "Dutch", lang: "nl",
    zones: ["Europe/Amsterdam"],
    holidays: [newYear, { name: "King's Day 🧡", on: (y) => [4, new Date(Date.UTC(y, 3, 27)).getUTCDay() === 0 ? 26 : 27] }, fixed(5, 5, "Liberation Day"), fixed(12, 5, "Sinterklaas evening 🎁"), christmas],
    sayings: [s("Doe maar gewoon, dan doe je al gek genoeg.", "Just act normal, that's crazy enough."), s("Nu komt de aap uit de mouw.", "'Now the monkey comes out of the sleeve': the truth is out."), s("Wie het kleine niet eert, is het grote niet weerd.", "Appreciate small things or you don't deserve big ones.")],
    facts: ["There are more bicycles than people in the Netherlands.", "About a quarter of the country lies below sea level.", "Carrot-orange is the national colour, after the House of Orange."],
  },
  SE: {
    country: "Sweden", flag: "🇸🇪", language: "Swedish", lang: "sv",
    zones: ["Europe/Stockholm"],
    holidays: [newYear, fixed(6, 6, "National Day 🇸🇪"), midsummerEve("Midsummer Eve 🌼"), fixed(12, 13, "Lucia 🕯️"), christmasEve, christmas],
    sayings: [s("Borta bra men hemma bäst.", "Away is good, home is best."), s("Det är ingen ko på isen.", "'There's no cow on the ice': no need to worry."), s("Lagom är bäst.", "Just the right amount is best.")],
    facts: ["'Fika' is a cherished coffee-and-something-sweet break.", "Many Swedes watch Donald Duck cartoons on Christmas Eve.", "Sweden switched from driving on the left to the right in 1967."],
  },
  FI: {
    country: "Finland", flag: "🇫🇮", language: "Finnish", lang: "fi",
    zones: ["Europe/Helsinki"],
    holidays: [newYear, fixed(5, 1, "Vappu (May Day) 🎈"), midsummerEve("Juhannus (Midsummer Eve) 🔥"), fixed(12, 6, "Independence Day 🇫🇮"), christmasEve, christmas],
    sayings: [s("Oma maa mansikka, muu maa mustikka.", "'Own land strawberry, other land blueberry': there's no place like home."), s("Ei kukaan ole seppä syntyessään.", "No one is born a blacksmith: skills are learned."), s("Hyvin suunniteltu on puoliksi tehty.", "Well planned is half done.")],
    facts: ["Finland has about three million saunas for under six million people.", "It is often called the land of a thousand lakes, but has well over 100,000.", "The Finnish word 'hän' means both 'he' and 'she'.", "Finland hosts the Wife Carrying World Championships."],
  },
  "GB-SCT": {
    country: "Scotland", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", language: "Scots and Gaelic", lang: "sco",
    zones: ["Europe/London"],
    holidays: [newYear, fixed(1, 2, "2nd January holiday"), fixed(1, 25, "Burns Night 🥃"), fixed(11, 30, "St Andrew's Day 🏴"), christmas, fixed(12, 31, "Hogmanay 🎆")],
    sayings: [s("Lang may yer lum reek.", "Long may your chimney smoke: live long and well.")],
    facts: ["The unicorn is Scotland's national animal."],
  },
  LT: {
    country: "Lithuania", flag: "🇱🇹", language: "Lithuanian", lang: "lt",
    zones: ["Europe/Vilnius"],
    holidays: [newYear, fixed(2, 16, "Restoration of the State Day 🇱🇹"), fixed(3, 11, "Restoration of Independence Day"), fixed(6, 24, "Joninės (Midsummer) 🌿"), fixed(7, 6, "Statehood Day 👑"), fixed(12, 24, "Kūčios (Christmas Eve) 🎄"), christmas],
    sayings: [s("Labas!", "Hello!")],
    facts: ["Basketball is hugely popular in Lithuania."],
  },
  IR: {
    country: "Iran", flag: "🇮🇷", language: "Persian", lang: "fa",
    zones: ["Asia/Tehran"],
    holidays: [fixed(2, 11, "Revolution Victory Day"), listed("Nowruz (Persian New Year) 🌱", ["2026-03-21", "2027-03-21", "2028-03-20"]), listed("Sizdah Bedar 🌳", ["2026-04-02", "2027-04-02", "2028-04-01"]), listed("Yalda Night 🍉", ["2026-12-21", "2027-12-21", "2028-12-20"]), eidFitr("2026-03-21", "2027-03-10", "2028-02-27")],
    sayings: [s("سلام", "Hello!")],
    facts: ["Nowruz, the Persian new year, begins at the spring equinox."],
  },
  PL: {
    country: "Poland", flag: "🇵🇱", language: "Polish", lang: "pl",
    zones: ["Europe/Warsaw"],
    holidays: [newYear, fixed(5, 3, "Constitution Day 🇵🇱"), fixed(11, 11, "Independence Day"), christmasEve, christmas],
    sayings: [s("Nie mój cyrk, nie moje małpy.", "Not my circus, not my monkeys."), s("Co ma wisieć, nie utonie.", "What's meant to hang won't drown: fate is fate."), s("Gość w dom, Bóg w dom.", "A guest at home is God at home.")],
    facts: ["Christmas Eve supper traditionally has twelve dishes.", "An extra place is often set at Christmas Eve for an unexpected guest.", "Marie Skłodowska-Curie was born in Warsaw."],
  },
  TR: {
    country: "Turkey", flag: "🇹🇷", language: "Turkish", lang: "tr",
    zones: ["Europe/Istanbul"],
    holidays: [newYear, fixed(4, 23, "Children's Day 🎈"),
      // Turkey sets Eid by calculation, not by sighting.
      fixed(10, 29, "Republic Day 🇹🇷"), listed("Eid al-Fitr (Ramazan Bayramı) 🌙", ["2026-03-20", "2027-03-09", "2028-02-26"]), listed("Eid al-Adha (Kurban Bayramı) 🐑", ["2026-05-27", "2027-05-16", "2028-05-05"])],
    sayings: [s("Damlaya damlaya göl olur.", "Drop by drop, a lake forms."), s("Acele işe şeytan karışır.", "The devil meddles in hasty work."), s("Bir fincan kahvenin kırk yıl hatırı vardır.", "A cup of coffee is remembered for forty years.")],
    facts: ["Istanbul spans two continents.", "Tea is served in small tulip-shaped glasses.", "Tulips were cultivated in the Ottoman Empire before they became famous in the Netherlands."],
  },
  EG: {
    country: "Egypt", flag: "🇪🇬", language: "Arabic", lang: "ar",
    zones: ["Africa/Cairo"],
    holidays: [fixed(1, 7, "Coptic Christmas"), eidFitr("2026-03-20", "2027-03-09", "2028-02-26"), eidAdha("2026-05-27", "2027-05-16", "2028-05-05"), fixed(7, 23, "Revolution Day 🇪🇬")],
    sayings: [s("الصبر مفتاح الفرج", "Patience is the key to relief."), s("الجار قبل الدار", "Choose the neighbour before the house."), s("في التأني السلامة", "There is safety in taking your time.")],
    facts: ["The Great Pyramid was the tallest human-made structure for thousands of years.", "Sham el-Nessim, a spring festival, has ancient roots.", "Koshari, a mix of rice, lentils and pasta, is a beloved national dish."],
  },
  NG: {
    country: "Nigeria", flag: "🇳🇬", language: "Yoruba", lang: "yo",
    zones: ["Africa/Lagos"],
    holidays: [newYear, fixed(10, 1, "Independence Day 🇳🇬"), eidFitr("2026-03-20", "2027-03-10", "2028-02-27"), eidAdha("2026-05-27", "2027-05-17", "2028-05-05"), christmas],
    sayings: [s("Sùúrù ni baba ìwà.", "Patience is the father of good character."), s("Díẹ̀díẹ̀ ni imú ẹlẹ́dẹ̀ ń wọgbà.", "Little by little the pig's nose gets into the yard.")],
    facts: ["Nigeria is Africa's most populous country.", "Nollywood is one of the world's most prolific film industries.", "Hundreds of languages are spoken in Nigeria."],
  },
  ZA: {
    country: "South Africa", flag: "🇿🇦", language: "Zulu", lang: "zu",
    zones: ["Africa/Johannesburg"],
    holidays: [newYear, fixed(4, 27, "Freedom Day 🇿🇦"), fixed(9, 24, "Heritage (Braai) Day 🔥"), fixed(12, 16, "Day of Reconciliation"), christmas],
    sayings: [s("Umuntu ngumuntu ngabantu.", "A person is a person through other people."), s("Izandla ziyagezana.", "Hands wash each other: help goes both ways.")],
    facts: ["South Africa has a dozen official languages, including sign language.", "It has three capital cities.", "A barbecue is called a 'braai'."],
  },
  IN: {
    country: "India", flag: "🇮🇳", language: "Hindi", lang: "hi",
    zones: ["Asia/Kolkata", "Asia/Calcutta"],
    holidays: [fixed(1, 26, "Republic Day 🇮🇳"), listed("Holi 🎨", ["2026-03-04", "2027-03-23", "2028-03-11"]), fixed(8, 15, "Independence Day"), fixed(10, 2, "Gandhi Jayanti"), listed("Diwali 🪔", ["2026-11-08", "2027-10-29", "2028-10-17"]), christmas],
    sayings: [s("बूँद-बूँद से घड़ा भरता है।", "Drop by drop, the pot fills."), s("जहाँ चाह, वहाँ राह।", "Where there's a will, there's a way."), s("अतिथि देवो भव", "The guest is like a god (a Sanskrit saying).")],
    facts: ["India Standard Time is offset from UTC by five and a half hours.", "Chess descends from an ancient Indian game, chaturanga.", "India has 22 languages listed in its constitution."],
  },
  CN: {
    country: "China", flag: "🇨🇳", language: "Mandarin Chinese", lang: "zh-CN",
    zones: ["Asia/Shanghai"],
    holidays: [newYear, listed("Lunar New Year 🧧", ["2026-02-17", "2027-02-06", "2028-01-26"]), listed("Mid-Autumn Festival 🥮", ["2026-09-25", "2027-09-15", "2028-10-03"]), fixed(10, 1, "National Day 🇨🇳")],
    sayings: [s("千里之行，始于足下。", "A journey of a thousand miles begins with one step."), s("好好学习，天天向上。", "Study well and improve every day."), s("有朋自远方来，不亦乐乎？", "Isn't it a joy to have friends visit from afar?")],
    facts: ["All of mainland China officially uses a single time zone.", "Red envelopes of money are given at Lunar New Year.", "Giant pandas spend many hours a day eating bamboo."],
  },
  JP: {
    country: "Japan", flag: "🇯🇵", language: "Japanese", lang: "ja",
    zones: ["Asia/Tokyo"],
    holidays: [fixed(1, 1, "Shōgatsu (New Year) 🎍"), nth(1, 1, 2, "Coming of Age Day"), fixed(3, 3, "Hinamatsuri 🎎"), fixed(5, 5, "Children's Day 🎏"), fixed(7, 7, "Tanabata 🎋"), christmasEve, fixed(12, 31, "Ōmisoka: year-crossing soba 🍜")],
    sayings: [s("七転び八起き", "Fall seven times, stand up eight."), s("猿も木から落ちる", "Even monkeys fall from trees."), s("一期一会", "Each meeting happens only once; treasure it.")],
    facts: ["Fried chicken is a popular Christmas Eve meal.", "Vending machines are found almost everywhere, many selling hot drinks.", "Slurping noodles is perfectly polite."],
  },
  KR: {
    country: "South Korea", flag: "🇰🇷", language: "Korean", lang: "ko",
    zones: ["Asia/Seoul"],
    holidays: [newYear, listed("Seollal (Lunar New Year) 🧧", ["2026-02-17", "2027-02-07", "2028-01-27"]), listed("Chuseok 🌕", ["2026-09-25", "2027-09-15", "2028-10-03"]), fixed(10, 9, "Hangeul Day 🔤"), christmas],
    sayings: [s("시작이 반이다.", "Starting is half the job."), s("티끌 모아 태산.", "Specks of dust gathered make a great mountain."), s("가는 말이 고와야 오는 말이 곱다.", "Kind words going out bring kind words back.")],
    facts: ["The Korean alphabet, Hangeul, was created in the 15th century under King Sejong.", "Seaweed soup is a traditional birthday dish.", "Asking 'Have you eaten?' is a common friendly greeting."],
  },
  PH: {
    country: "Philippines", flag: "🇵🇭", language: "Filipino", lang: "fil",
    zones: ["Asia/Manila"],
    holidays: [newYear, fixed(6, 12, "Independence Day 🇵🇭"), fixed(11, 1, "Undas (All Saints' Day) 🕯️"), christmasEve, christmas, fixed(12, 30, "Rizal Day"), nye],
    sayings: [s("Kapag may tiyaga, may nilaga.", "With patience, there's stew: effort pays off."), s("Ang hindi marunong lumingon sa pinanggalingan ay hindi makararating sa paroroonan.", "Remember where you came from, or you won't reach where you're going.")],
    facts: ["The Christmas season famously begins as early as September.", "The country has more than 7,000 islands.", "Jeepneys grew out of military jeeps left after the Second World War."],
  },
  VN: {
    country: "Vietnam", flag: "🇻🇳", language: "Vietnamese", lang: "vi",
    zones: ["Asia/Ho_Chi_Minh", "Asia/Saigon"],
    holidays: [newYear, listed("Tết (Lunar New Year) 🧧", ["2026-02-17", "2027-02-06", "2028-01-26"]), fixed(4, 30, "Reunification Day"), fixed(9, 2, "National Day 🇻🇳")],
    sayings: [s("Có công mài sắt, có ngày nên kim.", "Grind iron long enough and you'll get a needle."), s("Ăn quả nhớ kẻ trồng cây.", "Eating fruit, remember who planted the tree.")],
    facts: ["Vietnam is one of the world's largest coffee producers.", "Egg coffee was invented in Hanoi.", "Vietnamese has six tones in the northern dialect."],
  },
  AU: {
    country: "Australia", flag: "🇦🇺", language: "Australian English", lang: "en-AU",
    zones: ["Australia/Sydney", "Australia/Melbourne", "Australia/Brisbane", "Australia/Adelaide", "Australia/Perth", "Australia/Darwin"],
    holidays: [newYear, fixed(1, 26, "Australia Day"), fixed(4, 25, "Anzac Day 🌺"), christmas, fixed(12, 26, "Boxing Day 🏏"), nye],
    sayings: [s("No worries, mate.", "It's all good."), s("She'll be right.", "It'll work out."), s("Fair dinkum.", "Genuine, the real deal.")],
    facts: ["Christmas falls in summer, so beach barbecues are common.", "Wombats produce cube-shaped droppings.", "Australia has more kangaroos than people."],
  },
  NZ: {
    country: "New Zealand", flag: "🇳🇿", language: "Māori", lang: "mi",
    zones: ["Pacific/Auckland"],
    holidays: [newYear, fixed(2, 6, "Waitangi Day"), fixed(4, 25, "Anzac Day 🌺"), listed("Matariki ✨", ["2026-07-10", "2027-06-25", "2028-07-14"]), christmas],
    sayings: [s("He aha te mea nui o te ao? He tangata.", "What is the most important thing in the world? People."), s("Nāu te rourou, nāku te rourou, ka ora ai te iwi.", "With your food basket and mine, the people will thrive.")],
    facts: ["In 1893 New Zealand became the first self-governing country to give women the vote.", "Its only native land mammals are bats.", "Māori is an official language, along with New Zealand Sign Language."],
  },
};
