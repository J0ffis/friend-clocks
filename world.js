// Every other country and territory, plus time zones for all of them.
//
// One line each:  code|time zones|language|language tag|hello|national day|what it marks
//   National day is MM-DD, or #n.weekday.month (#3.6.6 = third Saturday of June).
//   Countries with a full entry in data.js only need code|time zones.
//
// Sources: time zones from the IANA tz database (zone.tab). National days from
// Wikipedia's "National day" table (checked December 2026), except Myanmar, which
// uses its fixed-date Independence Day. Greetings were written from general knowledge.
const WORLD = `
AD|Europe/Andorra|Catalan|ca|Hola|09-08|Our Lady of Meritxell Day
AE|Asia/Dubai|Arabic|ar|مرحبا|12-02|National Day
AF|Asia/Kabul|Dari|prs|سلام|08-19|Independence Day
AG|America/Antigua|English|en|Hello|11-01|Independence Day
AI|America/Anguilla|English|en|Hello|05-30|Anguilla Day
AL|Europe/Tirane|Albanian|sq|Përshëndetje|11-28|Independence Day
AM|Asia/Yerevan|Armenian|hy|Բարև|09-21|Independence Day
AO|Africa/Luanda|Portuguese|pt|Olá|11-11|Independence Day
AR|America/Argentina/Buenos_Aires,America/Argentina/Cordoba,America/Argentina/Salta,America/Argentina/Jujuy,America/Argentina/Tucuman,America/Argentina/Catamarca,America/Argentina/La_Rioja,America/Argentina/San_Juan,America/Argentina/Mendoza,America/Argentina/San_Luis,America/Argentina/Rio_Gallegos,America/Argentina/Ushuaia
AS|Pacific/Pago_Pago|Samoan|sm|Talofa|04-17|Flag Day
AT|Europe/Vienna|German|de-AT|Grüß Gott|10-26|National Day
AU|Australia/Sydney,Australia/Melbourne,Australia/Brisbane,Australia/Adelaide,Australia/Perth,Australia/Darwin,Australia/Hobart,Australia/Lord_Howe,Australia/Broken_Hill,Australia/Lindeman,Australia/Eucla,Antarctica/Macquarie
AW|America/Aruba|Papiamento|pap|Bon dia|03-18|Flag Day
AX|Europe/Mariehamn|Swedish|sv|Hej|06-09|Autonomy Day
AZ|Asia/Baku|Azerbaijani|az|Salam|05-28|Independence Day
BA|Europe/Sarajevo|Bosnian|bs|Zdravo|03-01|Independence Day
BB|America/Barbados|English|en|Hello|11-30|Independence Day
BD|Asia/Dhaka|Bengali|bn|নমস্কার / আসসালামু আলাইকুম|03-26|Independence Day
BE|Europe/Brussels|Dutch and French|nl-BE|Hallo / Bonjour|07-21|National Day
BF|Africa/Ouagadougou|French|fr|Bonjour|12-11|National Day
BG|Europe/Sofia|Bulgarian|bg|Здравейте|03-03|Liberation Day
BH|Asia/Bahrain|Arabic|ar|مرحبا|12-16|National Day
BI|Africa/Bujumbura|Kirundi|rn|Amahoro|07-01|Independence Day
BJ|Africa/Porto-Novo|French|fr|Bonjour|08-01|Independence Day
BL|America/St_Barthelemy|French|fr|Bonjour
BM|Atlantic/Bermuda|English|en|Hello|#4.5.5|Bermuda Day
BN|Asia/Brunei|Malay|ms|Selamat sejahtera|02-23|National Day
BO|America/La_Paz|Spanish|es|Hola|08-06|Independence Day
BQ|America/Kralendijk|Papiamento|pap|Bon dia
BR|America/Sao_Paulo,America/Manaus,America/Recife,America/Belem,America/Fortaleza,America/Bahia,America/Cuiaba,America/Campo_Grande,America/Porto_Velho,America/Boa_Vista,America/Rio_Branco,America/Eirunepe,America/Santarem,America/Araguaina,America/Maceio,America/Noronha
BS|America/Nassau|English|en|Hello|07-10|Independence Day
BT|Asia/Thimphu|Dzongkha|dz|ཀུ་ཟུ་ཟང་པོ|12-17|National Day
BW|Africa/Gaborone|Setswana|tn|Dumela|09-30|Independence Day
BY|Europe/Minsk|Belarusian|be|Прывітанне|07-03|Independence Day
BZ|America/Belize|English|en|Hello|09-21|Independence Day
CA|America/Toronto,America/Vancouver,America/Edmonton,America/Winnipeg,America/Halifax,America/St_Johns,America/Regina,America/Moncton,America/Glace_Bay,America/Goose_Bay,America/Blanc-Sablon,America/Iqaluit,America/Atikokan,America/Resolute,America/Rankin_Inlet,America/Swift_Current,America/Cambridge_Bay,America/Inuvik,America/Creston,America/Dawson_Creek,America/Fort_Nelson,America/Whitehorse,America/Dawson
CC|Indian/Cocos|Cocos Malay|ms|Selamat pagi
CD|Africa/Kinshasa,Africa/Lubumbashi|French and Lingala|ln|Mbote|06-30|Independence Day
CF|Africa/Bangui|Sango|sg|Bara ala|12-01|National Day
CG|Africa/Brazzaville|French and Lingala|ln|Mbote|08-15|National Day
CH|Europe/Zurich|Swiss German|gsw|Grüezi|08-01|National Day
CI|Africa/Abidjan|French|fr|Bonjour|08-07|Independence Day
CK|Pacific/Rarotonga|Cook Islands Māori|rar|Kia orana|08-04|Constitution Day
CL|America/Santiago,America/Punta_Arenas,America/Coyhaique,Pacific/Easter|Spanish|es-CL|Hola|09-18|Independence Day
CM|Africa/Douala|French and English|fr|Bonjour / Hello|05-20|National Day
CN|Asia/Shanghai,Asia/Urumqi
CO|America/Bogota
CR|America/Costa_Rica|Spanish|es-CR|¡Pura vida!|09-15|Independence Day
CU|America/Havana|Spanish|es-CU|Hola|01-01|Liberation Day
CV|Atlantic/Cape_Verde|Portuguese|pt|Olá|07-05|Independence Day
CW|America/Curacao|Papiamento|pap|Bon dia|07-02|Flag Day
CX|Indian/Christmas|English|en|Hello
CY|Asia/Nicosia,Asia/Famagusta|Greek and Turkish|el|Γεια σας / Merhaba|10-01|Independence Day
CZ|Europe/Prague|Czech|cs|Ahoj|10-28|Independent Czechoslovak State Day
DE|Europe/Berlin,Europe/Busingen
DJ|Africa/Djibouti|French and Arabic|fr|Bonjour|06-27|Independence Day
DK|Europe/Copenhagen|Danish|da|Hej|06-05|Constitution Day
DM|America/Dominica|English|en|Hello|11-03|Independence Day
DO|America/Santo_Domingo|Spanish|es-DO|Hola|02-27|Independence Day
DZ|Africa/Algiers|Arabic|ar|السلام عليكم|07-05|Independence Day
EC|America/Guayaquil,Pacific/Galapagos|Spanish|es-EC|Hola|08-10|Independence Day
EE|Europe/Tallinn|Estonian|et|Tere|02-24|Independence Day
EG|Africa/Cairo
EH|Africa/El_Aaiun|Arabic|ar|السلام عليكم
ER|Africa/Asmara|Tigrinya|ti|ሰላም|05-24|Independence Day
ES|Europe/Madrid,Atlantic/Canary,Africa/Ceuta
ET|Africa/Addis_Ababa|Amharic|am|ሰላም|05-28|Downfall of the Derg Day
FI|Europe/Helsinki
FJ|Pacific/Fiji|Fijian|fj|Bula|10-10|Fiji Day
FK|Atlantic/Stanley|English|en|Hello|06-14|Liberation Day
FM|Pacific/Pohnpei,Pacific/Chuuk,Pacific/Kosrae|English|en|Hello|11-03|Independence Day
FO|Atlantic/Faroe|Faroese|fo|Hey|07-29|Ólavsøka
FR|Europe/Paris
GA|Africa/Libreville|French|fr|Bonjour|08-17|Independence Day
GB|Europe/London
GD|America/Grenada|English|en|Hello|02-07|Independence Day
GE|Asia/Tbilisi|Georgian|ka|გამარჯობა|05-26|Day of the First Republic
GF|America/Cayenne|French|fr|Bonjour|06-10|Territorial Day
GG|Europe/Guernsey|English|en|Hello|05-09|Liberation Day
GH|Africa/Accra|Twi|tw|Maakye (good morning)|03-06|Independence Day
GI|Europe/Gibraltar|English|en|Hello|09-10|National Day
GL|America/Nuuk,America/Danmarkshavn,America/Scoresbysund,America/Thule|Greenlandic|kl|Aluu|06-21|National Day
GM|Africa/Banjul|English|en|Hello|02-18|Independence Day
GN|Africa/Conakry|French|fr|Bonjour|10-02|Independence Day
GP|America/Guadeloupe|French|fr|Bonjour
GQ|Africa/Malabo|Spanish|es|Hola|10-12|Independence Day
GR|Europe/Athens|Greek|el|Γεια σας|03-25|Independence Day
GT|America/Guatemala|Spanish|es-GT|Hola|09-15|Independence Day
GU|Pacific/Guam|Chamorro|ch|Håfa adai|07-21|Liberation Day
GW|Africa/Bissau|Portuguese|pt|Olá|09-24|Independence Day
GY|America/Guyana|English|en|Hello|05-26|Independence Day
HK|Asia/Hong_Kong|Cantonese|yue|你好|07-01|Establishment Day
HN|America/Tegucigalpa|Spanish|es-HN|Hola|09-15|Independence Day
HR|Europe/Zagreb|Croatian|hr|Bok|05-30|National Day
HT|America/Port-au-Prince|Haitian Creole|ht|Bonjou|01-01|Independence Day
HU|Europe/Budapest|Hungarian|hu|Szia|08-20|Saint Stephen's Day
ID|Asia/Jakarta,Asia/Makassar,Asia/Jayapura,Asia/Pontianak|Indonesian|id|Halo|08-17|Independence Day
IE|Europe/Dublin
IL|Asia/Jerusalem|Hebrew|he|שלום|05-14|Independence Day (date follows the Hebrew calendar)
IM|Europe/Isle_of_Man|Manx|gv|Moghrey mie (good morning)|07-05|Tynwald Day
IN|Asia/Kolkata
IQ|Asia/Baghdad|Arabic|ar|مرحبا|10-03|Independence Day
IR|Asia/Tehran|Persian|fa|سلام|02-11|Revolution Victory Day
IS|Atlantic/Reykjavik|Icelandic|is|Halló|06-17|National Day
IT|Europe/Rome
JE|Europe/Jersey|English|en|Hello|05-09|Liberation Day
JM|America/Jamaica|English|en|Hello|08-06|Independence Day
JO|Asia/Amman|Arabic|ar|مرحبا|05-25|Independence Day
JP|Asia/Tokyo
KE|Africa/Nairobi|Swahili|sw|Jambo|12-12|Jamhuri Day
KG|Asia/Bishkek|Kyrgyz|ky|Салам|08-31|Independence Day
KH|Asia/Phnom_Penh|Khmer|km|សួស្តី|11-09|Independence Day
KI|Pacific/Tarawa,Pacific/Kanton,Pacific/Kiritimati|Gilbertese|gil|Mauri|07-12|Independence Day
KM|Indian/Comoro|Comorian|ar|السلام عليكم|07-06|National Day
KN|America/St_Kitts|English|en|Hello|09-19|Independence Day
KP|Asia/Pyongyang|Korean|ko|안녕하십니까|09-09|Day of the Foundation of the Republic
KR|Asia/Seoul
KW|Asia/Kuwait|Arabic|ar|مرحبا|02-25|National Day
KY|America/Cayman|English|en|Hello|#1.1.7|Constitution Day
KZ|Asia/Almaty,Asia/Qyzylorda,Asia/Qostanay,Asia/Aqtobe,Asia/Aqtau,Asia/Atyrau,Asia/Oral|Kazakh|kk|Сәлем|12-16|Independence Day
LA|Asia/Vientiane|Lao|lo|ສະບາຍດີ|12-02|National Day
LB|Asia/Beirut|Arabic|ar|مرحبا|11-22|Independence Day
LC|America/St_Lucia|English|en|Hello|02-22|Independence Day
LI|Europe/Vaduz|German|de-LI|Hoi|08-15|National Day
LK|Asia/Colombo|Sinhala and Tamil|si|ආයුබෝවන් / வணக்கம்|02-04|Independence Day
LR|Africa/Monrovia|English|en|Hello|07-26|Independence Day
LS|Africa/Maseru|Sesotho|st|Lumela|10-04|Independence Day
LT|Europe/Vilnius|Lithuanian|lt|Labas|02-16|Restoration of the State Day
LU|Europe/Luxembourg|Luxembourgish|lb|Moien|06-23|National Day
LV|Europe/Riga|Latvian|lv|Sveiki|11-18|Proclamation Day
LY|Africa/Tripoli|Arabic|ar|السلام عليكم|12-24|Independence Day
MA|Africa/Casablanca|Arabic|ar|السلام عليكم|11-18|Independence Day
MC|Europe/Monaco|French|fr|Bonjour|11-19|National Day
MD|Europe/Chisinau|Romanian|ro|Bună ziua|08-27|Independence Day
ME|Europe/Podgorica|Montenegrin|sr-Latn|Zdravo|05-21|Independence Day
MF|America/Marigot|French|fr|Bonjour
MG|Indian/Antananarivo|Malagasy|mg|Salama|06-26|Independence Day
MH|Pacific/Majuro,Pacific/Kwajalein|Marshallese|mh|Iakwe|05-01|Constitution Day
MK|Europe/Skopje|Macedonian|mk|Здраво|09-08|Independence Day
ML|Africa/Bamako|Bambara|bm|I ni ce|09-22|Independence Day
MM|Asia/Yangon|Burmese|my|မင်္ဂလာပါ|01-04|Independence Day
MN|Asia/Ulaanbaatar,Asia/Hovd|Mongolian|mn|Сайн байна уу|11-26|Republic Day
MO|Asia/Macau|Cantonese|yue|你好|12-20|Establishment Day
MP|Pacific/Saipan|Chamorro|ch|Håfa adai|01-08|Commonwealth Day
MQ|America/Martinique|French|fr|Bonjour|05-22|Abolition Day
MR|Africa/Nouakchott|Arabic|ar|السلام عليكم|11-28|Independence Day
MS|America/Montserrat|English|en|Hello|#3.6.6|King's Official Birthday
MT|Europe/Malta|Maltese|mt|Bonġu (good morning)|09-21|Independence Day
MU|Indian/Mauritius|Mauritian Creole|mfe|Bonzour|03-12|Independence Day
MV|Indian/Maldives|Dhivehi|dv|އައްސަލާމު ޢަލައިކުމް|07-26|Independence Day
MW|Africa/Blantyre|Chichewa|ny|Moni|07-06|Independence Day
MX|America/Mexico_City,America/Tijuana,America/Cancun,America/Monterrey,America/Merida,America/Matamoros,America/Chihuahua,America/Ciudad_Juarez,America/Ojinaga,America/Mazatlan,America/Bahia_Banderas,America/Hermosillo
MY|Asia/Kuala_Lumpur,Asia/Kuching|Malay|ms|Selamat sejahtera|08-31|Merdeka Day
MZ|Africa/Maputo|Portuguese|pt|Olá|06-25|Independence Day
NA|Africa/Windhoek|English|en|Hello|03-21|Independence Day
NC|Pacific/Noumea|French|fr|Bonjour|09-24|Citizenship Day
NE|Africa/Niamey|Hausa|ha|Sannu|12-18|Republic Day
NF|Pacific/Norfolk|English|en|Hello|06-08|Bounty Day
NG|Africa/Lagos
NI|America/Managua|Spanish|es-NI|Hola|09-15|Independence Day
NL|Europe/Amsterdam
NO|Europe/Oslo|Norwegian|nb|Hei|05-17|Constitution Day
NP|Asia/Kathmandu|Nepali|ne|नमस्ते|09-19|Constitution Day
NR|Pacific/Nauru|Nauruan|na|Ekamowir omo|01-31|Independence Day
NU|Pacific/Niue|Niuean|niu|Fakaalofa lahi atu|10-19|Constitution Day
NZ|Pacific/Auckland,Pacific/Chatham
OM|Asia/Muscat|Arabic|ar|مرحبا|11-20|National Day
PA|America/Panama|Spanish|es-PA|Hola|11-03|Separation Day
PE|America/Lima|Spanish|es-PE|Hola|07-28|Independence Day
PF|Pacific/Tahiti,Pacific/Marquesas,Pacific/Gambier|Tahitian|ty|Ia ora na|06-29|Autonomy Day
PG|Pacific/Port_Moresby,Pacific/Bougainville|Tok Pisin|tpi|Gude|09-16|Independence Day
PH|Asia/Manila
PK|Asia/Karachi|Urdu|ur|السلام علیکم|08-14|Independence Day
PL|Europe/Warsaw
PM|America/Miquelon|French|fr|Bonjour
PN|Pacific/Pitcairn|English|en|Hello|#3.6.6|King's Official Birthday
PR|America/Puerto_Rico|Spanish|es-PR|Hola|07-25|Constitution Day
PS|Asia/Hebron,Asia/Gaza|Arabic|ar|مرحبا|11-15|Independence Day
PT|Europe/Lisbon,Atlantic/Madeira,Atlantic/Azores|Portuguese|pt-PT|Olá|06-10|Portugal Day
PW|Pacific/Palau|Palauan|pau|Alii|10-01|Independence Day
PY|America/Asuncion|Guarani|gn|Mba'éichapa|05-14|Independence Day
QA|Asia/Qatar|Arabic|ar|مرحبا|12-18|National Day
RE|Indian/Reunion|French|fr|Bonjour|12-20|Abolition Day
RO|Europe/Bucharest|Romanian|ro|Bună ziua|12-01|Great Union Day
RS|Europe/Belgrade|Serbian|sr|Здраво|02-15|Statehood Day
RU|Europe/Moscow,Europe/Kaliningrad,Europe/Kirov,Europe/Volgograd,Europe/Astrakhan,Europe/Saratov,Europe/Ulyanovsk,Europe/Samara,Asia/Yekaterinburg,Asia/Omsk,Asia/Novosibirsk,Asia/Barnaul,Asia/Tomsk,Asia/Novokuznetsk,Asia/Krasnoyarsk,Asia/Irkutsk,Asia/Chita,Asia/Yakutsk,Asia/Khandyga,Asia/Vladivostok,Asia/Ust-Nera,Asia/Magadan,Asia/Sakhalin,Asia/Srednekolymsk,Asia/Kamchatka,Asia/Anadyr|Russian|ru|Привет|06-12|Russia Day
RW|Africa/Kigali|Kinyarwanda|rw|Muraho|07-01|Independence Day
SA|Asia/Riyadh|Arabic|ar|السلام عليكم|09-23|National Day
SB|Pacific/Guadalcanal|English|en|Hello|07-07|Independence Day
SC|Indian/Mahe|Seychellois Creole|crs|Bonzour|06-29|National Day
SD|Africa/Khartoum|Arabic|ar|السلام عليكم|01-01|Independence Day
SE|Europe/Stockholm
SG|Asia/Singapore|English, Malay, Mandarin and Tamil|en-SG|Hello / Selamat pagi / 你好 / வணக்கம்|08-09|National Day
SH|Atlantic/St_Helena|English|en|Hello|#3.6.6|King's Official Birthday
SI|Europe/Ljubljana|Slovene|sl|Živjo|06-25|Statehood Day
SJ|Arctic/Longyearbyen|Norwegian|nb|Hei
SK|Europe/Bratislava|Slovak|sk|Ahoj|08-29|National Uprising Day
SL|Africa/Freetown|Krio|kri|Kushɛ|04-27|Independence Day
SM|Europe/San_Marino|Italian|it|Ciao|09-03|Foundation Day
SN|Africa/Dakar|Wolof|wo|Salaam aleekum|04-04|Independence Day
SO|Africa/Mogadishu|Somali|so|Salaan|07-01|Independence Day
SR|America/Paramaribo|Dutch|nl|Hallo|11-25|Independence Day
SS|Africa/Juba|English|en|Hello|07-09|Independence Day
ST|Africa/Sao_Tome|Portuguese|pt|Olá|07-12|Independence Day
SV|America/El_Salvador|Spanish|es-SV|Hola|09-15|Independence Day
SX|America/Lower_Princes|English|en|Hello|11-11|Sint Maarten Day
SY|Asia/Damascus|Arabic|ar|مرحبا|04-17|Evacuation Day
SZ|Africa/Mbabane|siSwati|ss|Sawubona|09-06|Independence Day
TC|America/Grand_Turk|English|en|Hello|08-30|Constitution Day
TD|Africa/Ndjamena|French and Arabic|fr|Bonjour|08-11|Independence Day
TG|Africa/Lome|French|fr|Bonjour|04-27|Independence Day
TH|Asia/Bangkok|Thai|th|สวัสดี|12-05|National Day
TJ|Asia/Dushanbe|Tajik|tg|Салом|09-09|Independence Day
TK|Pacific/Fakaofo|Tokelauan|tkl|Mālō ni
TL|Asia/Dili|Tetum|tet|Bondia (good morning)|05-20|Independence Day
TM|Asia/Ashgabat|Turkmen|tk|Salam|09-27|Independence Day
TN|Africa/Tunis|Arabic|ar|السلام عليكم|03-20|Independence Day
TO|Pacific/Tongatapu|Tongan|to|Mālō e lelei|06-04|National Day
TR|Europe/Istanbul
TT|America/Port_of_Spain|English|en|Hello|08-31|Independence Day
TV|Pacific/Funafuti|Tuvaluan|tvl|Talofa|10-01|Independence Day
TW|Asia/Taipei|Mandarin Chinese|zh-TW|你好|10-10|National Day
TZ|Africa/Dar_es_Salaam|Swahili|sw|Jambo|12-09|Independence Day
UA|Europe/Kyiv,Europe/Simferopol|Ukrainian|uk|Привіт|08-24|Independence Day
UG|Africa/Kampala|Luganda|lg|Oli otya|10-09|Independence Day
US|America/New_York,America/Chicago,America/Denver,America/Los_Angeles,America/Phoenix,America/Anchorage,Pacific/Honolulu,America/Detroit,America/Kentucky/Louisville,America/Kentucky/Monticello,America/Indiana/Indianapolis,America/Indiana/Vincennes,America/Indiana/Winamac,America/Indiana/Marengo,America/Indiana/Petersburg,America/Indiana/Vevay,America/Indiana/Tell_City,America/Indiana/Knox,America/Menominee,America/North_Dakota/Center,America/North_Dakota/New_Salem,America/North_Dakota/Beulah,America/Boise,America/Juneau,America/Sitka,America/Metlakatla,America/Yakutat,America/Nome,America/Adak
UY|America/Montevideo|Spanish|es-UY|Hola|08-25|Independence Day
UZ|Asia/Tashkent,Asia/Samarkand|Uzbek|uz|Salom|09-01|Independence Day
VA|Europe/Vatican|Italian|it|Buongiorno|02-11|Lateran Treaty Day
VC|America/St_Vincent|English|en|Hello|10-27|Independence Day
VE|America/Caracas|Spanish|es-VE|Hola|07-05|Independence Day
VG|America/Tortola|English|en|Hello|07-01|Virgin Islands Day
VI|America/St_Thomas|English|en|Hello|03-31|Transfer Day
VN|Asia/Ho_Chi_Minh
VU|Pacific/Efate|Bislama|bi|Halo|07-30|Independence Day
WF|Pacific/Wallis|French|fr|Bonjour
WS|Pacific/Apia|Samoan|sm|Talofa|06-01|Independence Day
XK|Europe/Belgrade|Albanian|sq|Përshëndetje|02-17|Independence Day
YE|Asia/Aden|Arabic|ar|السلام عليكم|05-22|Unity Day
YT|Indian/Mayotte|Shimaore|swb|Jeje|04-27|Abolition Day
ZA|Africa/Johannesburg
ZM|Africa/Lusaka|English|en|Hello|10-24|Independence Day
ZW|Africa/Harare|Shona|sn|Mhoro|04-18|Independence Day
`;

// These places don't mark January 1 as their new year holiday.
const NO_JAN_1 = ["AF", "ET", "IL", "IR", "NP", "SA"];

const countryNames = new Intl.DisplayNames(["en"], { type: "region" });
const flagFor = (code) => String.fromCodePoint(...[...code].map((c) => 0x1f1a5 + c.charCodeAt(0)));

function nationalDay(rule, label) {
  const name = `${label} ${"🎉"}`;
  if (rule.startsWith("#")) {
    const [n, weekday, month] = rule.slice(1).split(".").map(Number);
    return nth(month, weekday, n, name);
  }
  const [month, day] = rule.split("-").map(Number);
  return fixed(month, day, name);
}

for (const line of WORLD.trim().split("\n")) {
  const [code, zones, language, lang, hello, rule, label] = line.split("|");
  if (CULTURES[code]) {
    CULTURES[code].zones = zones.split(",");
    continue;
  }
  CULTURES[code] = {
    country: countryNames.of(code), flag: flagFor(code), language, lang,
    zones: zones.split(","),
    holidays: [...(NO_JAN_1.includes(code) ? [] : [newYear]), ...(rule ? [nationalDay(rule, label)] : [])],
    sayings: [s(hello, "Hello!")],
    facts: [],
    basic: true,
  };
}
