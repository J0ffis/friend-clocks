# 🌍 Friend Clocks

A little clock board for friends in other time zones.

- A clock per friend, with how far ahead or behind you they are
- Friends in the same time zone share a stack of cards: hover or tap a name to see that friend's saying and fun fact
- "Probably asleep" and "good time to chat" hints
- Temporary clocks for friends who are traveling, which remove themselves when the trip ends
- A "plan a call" slider to preview the next 48 hours
- Local holidays, a daily saying in their language, and a fun fact

No build step and no dependencies. Open `index.html` to run it.

## Put it on GitHub Pages

1. Create a new repository on GitHub, for example `friend-clocks`.
2. Upload `index.html`, `style.css`, `app.js`, `data.js`, `world.js`, `zones.js`, `content.js` and this README (**Add file → Upload files**).
3. Go to **Settings → Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then save.
4. After a minute or two it's live at `https://YOUR-USERNAME.github.io/friend-clocks/`.

## Your friends list

The list is saved in your browser, not in the repository, so publishing the code does not publish your friends.

- **Copy share link** puts the whole list in a link you can send to the group. Anyone with the link can read the names and trip dates.
- **Export / Import** saves or loads the list as a file.

### Friends who are traveling

Choose **Add friend**, pick the country they are visiting, tick **Just visiting** and set their last day there. The clock stays through that day and removes itself at midnight in the place they are visiting. If the page is closed at that moment, the clock is gone the next time you open it. Their usual clock is a separate card and is not affected.

## Adding countries or content

Full cards live in [data.js](data.js): copy a country block, change the code, sayings, facts and holidays. Basic cards and time zones live in [world.js](world.js).

Dates for lunar and other moving festivals (Lunar New Year, Chuseok, Diwali, Holi, Eid, Matariki) are listed through **2028** and will need adding after that. Eid dates are set per country and can move by a day depending on the moon sighting; see [what is still unconfirmed](#holidays-checked-december-2026).

The sayings and facts were written from general knowledge, so let friends from each place correct anything that sounds off.

## Where the information comes from

Nothing is fetched live. Everything is stored in the code, so it only changes when someone edits it.

| What | Source |
| --- | --- |
| Time differences, daylight saving and upcoming clock changes | Your browser's copy of the IANA time zone database, so keep the browser updated. Nothing is hard-coded |
| Time zones per country | [IANA tz database, zone.tab](https://github.com/eggert/tz/blob/main/zone.tab) |
| National days for countries in `world.js` | [Wikipedia, National day](https://en.wikipedia.org/wiki/National_day), checked December 2026. Myanmar uses its Independence Day |
| Sayings, greetings, phrases and fun facts in `content/` | Gathered by AI research agents from the page linked on each card. See the limits below |
| Holidays in `data.js` | Checked by an AI assistant (Claude) on 24 December 2026 against government calendars, laws and other references. Sources and open points are [listed below](#holidays-checked-december-2026) |
| Fallback sayings and facts in `data.js` | Written by an AI assistant (Claude) from general knowledge. **Not checked against references** |
| Greetings in `world.js` | Same: general knowledge, not checked |

Countries in `data.js` get several holidays, sayings and fun facts. All others in `world.js` get a greeting, New Year's Day where it applies, and a national day. To give a country a full card, add it to `data.js`.

## Holidays checked, December 2026

Each country shows a selection of its holidays, not all of them. Cards show the day itself, not a substitute day off when it falls on a weekend.

| Countries | Checked against |
| --- | --- |
| United States | [OPM federal holidays](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/), [History.com on Halloween](https://www.history.com/topics/folklore/history-of-halloween) |
| Canada | [Canada Revenue Agency](https://www.canada.ca/en/revenue-agency/services/tax/public-holidays.html) |
| Mexico | [Federal Labour Law, article 74](https://www.conceptosjuridicos.com/mx/articulos/ley-federal-del-trabajo-articulo-74/), [CNDH on Día de Muertos](https://www.cndh.org.mx/sites/default/files/documentos/2025-11/FRN_NOV_2.pdf) |
| Colombia | [Law 51 of 1983](https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=4954), [Bogotá city on Velitas](https://bogota.gov.co/mi-ciudad/cultura-recreacion-y-deporte/origen-de-la-celebracion-del-dia-de-velitas-bogota-2025) |
| Brazil | [Agência Gov, 2026 calendar](https://agenciagov.ebc.com.br/noticias/202512/confira-o-calendario-oficial-de-feriados-nacionais-e-pontos-facultativos-em-2026), [TVT on São João](https://tvtnews.com.br/24-de-junho-e-dia-de-sao-joao/) |
| Argentina | [Argentina's tourism site, 2027](https://www.argentina.travel/novedades/feriados-en-argentina-2027-calendario-para-planificar-tu-viaje), [La Nación on Friend's Day](https://www.lanacion.com.ar/sociedad/cuando-es-el-dia-del-amigo-2025-nid20062025/) |
| United Kingdom, Scotland | [GOV.UK bank holidays](https://www.gov.uk/bank-holidays), [National Trust for Scotland on Bonfire Night](https://www.nts.org.uk/stories/guy-fawkes-night-in-scotland), [VisitScotland on Burns Night](https://www.visitscotland.com/things-to-do/events/burns-night?vss=W3) |
| Ireland | [Citizens Information](https://www.citizensinformation.ie/en/employment/employment-rights-and-conditions/leave-and-holidays/public-holidays/) |
| France | [Service-Public](https://www.service-public.gouv.fr/particuliers/vosdroits/F2405), [RTBF on La Chandeleur](https://www.rtbf.be/article/la-chandeleur-pourquoi-mange-t-on-des-crepes-le-2-fevrier-10926163) |
| Germany | [deutschland.de](https://www.deutschland.de/de/topic/politik/tag-der-deutschen-einheit-nationalfeiertag-in-deutschland), [Planet Wissen on St Nicholas](https://www.planet-wissen.de/kultur/brauchtum/weihnachtsbraeuche/weihnachten-braeuche-feiertage-nikolaus-100.html), [Joyn on 24 and 31 December](https://newstime.joyn.de/themen/feiertage/heiligabend-silvester-sind-das-gesetzliche-feiertage-35867) |
| Spain | [Garrigues, on the 2027 official calendar](https://www.garrigues.com/es_ES/noticia/publicado-boe-calendario-laboral-espana-2027), [don Quijote on Nochevieja](https://donquijote.org/spanish-culture/holidays/nochevieja) |
| Italy | [Law 260 of 1949](https://www.edizionieuropee.it/LAW/HTML/24/zn49_01_008.html) |
| Netherlands | [Government.nl](https://www.government.nl/topics/working-hours/question-and-answer/public-holidays-in-the-netherlands), [Wikipedia for the King's Day Sunday rule and Sinterklaas](https://en.wikipedia.org/wiki/Public_holidays_in_the_Netherlands) |
| Sweden | [Public holidays act 1989:253](https://lagen.nu/1989:253), [Visit Sweden on Lucia](https://visitsweden.com/what-to-do/culture-history-and-art/swedish-traditions/christmas/lucia/) |
| Finland | [University of Helsinki Almanac Office](https://almanakka.helsinki.fi/en/flag-days-and-holidays) |
| Lithuania | [LRT, public broadcaster](https://www.lrt.lt/en/news-in-english/19/2792277/long-weekend-bonanza-lithuania-will-have-six-in-2026) |
| Poland | [Zielona Linia, government job service](https://zielonalinia.gov.pl/swieta-wolne-od-pracy-w-2026-roku/) |
| Turkey | [Law 2429](https://www.lexpera.com.tr/mevzuat/kanunlar/ulusal-bayram-ve-genel-tatiller-hakkinda-kanun-2429), Diyanet for Eid [2026](https://vakithesaplama.diyanet.gov.tr/dinigunler.php?yil=2026) and [2027](https://vakithesaplama.diyanet.gov.tr/icerik.php?icerik=154), [dini.org.tr for 2028](https://www.dini.org.tr/dini-takvim/2028-dini-gunler/) |
| Iran | [Observances in the Solar Hijri calendar](https://en.wikipedia.org/wiki/List_of_observances_set_by_the_Solar_Hijri_calendar), [equinox times](https://timeanddate.com/calendar/varying-march-equinox-date.html), [Eid 2026](https://www.arabnews.pk/node/2636982), [Eid 2027 and 2028, tentative](https://www.timeanddate.com/holidays/iran/eid-al-fitr) |
| Egypt | [Coptic Christmas](https://www.egypttoday.com/Article/1/144341/Egypt-declares-Wednesday-a-paid-public-holiday-for-Christmas), [Revolution Day](https://english.ahram.org.eg/News/572817.aspx), Eid: [Dar al-Ifta for 2026](https://www.dar-alifta.org/ar/articles/details/11079), [Egypt Independent for Eid al-Adha 2026](https://www.egyptindependent.com/when-is-eid-al-adha-2026-in-egypt/), [astronomy institute for 2027](https://banker.news/155540), [Umm al-Qura calendar for 2028](https://webspace.science.uu.nl/~gent0113/islam/ummalqura_principal.htm) |
| Nigeria | [Public Holidays Act](https://placng.org/lawsofnigeria/view2.php?sn=467), Eid 2026 from the government: [al-Fitr](https://fmino.gov.ng/federal-government-declares-thursday-19th-and-friday-20th-march-2026-as-public-holidays-to-mark-eid-ul-fitr/), [al-Adha](https://interior.gov.ng/federal-government-declares-wednesday-27th-may-and-thursday-28th-may-2026-as-public-holidays-to-mark-eid-ul-adha-celebration/); expected dates for [2027](https://legit.ng/nigeria/1747928-full-list-public-holidays-federal-govt-nigeria-declare-2027) and [2028](https://nigeriaholidays.com.ng/official-holidays-2028.html) |
| South Africa | [South African Government](https://www.gov.za/about-sa/public-holidays) |
| India | Government lists for [2026](https://dfe.gov.in/uploads/documents/list-of-gazetted-holidays-2026.pdf) and [2027](https://www.gconnect.in/gc22/wp-content/uploads/2026/07/Holiday-list-2027.pdf); Drik Panchang for 2028 [Holi](https://www.drikpanchang.com/festivals/holi/festivals-holi-rangwali.html?year=2028) and [Diwali](https://www.drikpanchang.com/hindu-festivals/diwali/diwali.html) |
| China | [State Council notice for 2027](https://www.gov.cn/zhengce/content/202611/content_7085101.htm), Hong Kong Observatory lunar tables for [2027](https://www.hko.gov.hk/en/gts/time/calendar/text/files/T2027e.txt) and [2028](https://www.hko.gov.hk/en/gts/time/calendar/text/files/T2028e.txt) |
| Japan | [Cabinet Office](https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html), [Embassy of Japan on annual events](https://www.bd.emb-japan.go.jp/en/japanInfo/annualEvent.html) |
| South Korea | Korea Astronomy and Space Science Institute, [2026](https://astro.kasi.re.kr/life/post/calendarData?year=2026), [2027](https://astro.kasi.re.kr/life/post/calendarData?year=2027), [2028](https://astro.kasi.re.kr/life/post/calendarData?year=2028) |
| Philippines | [Proclamation 1006 for 2026](https://lawphil.net/executive/proc/proc2025/proc_1006_2025.html), [Inquirer list for 2027](https://newsinfo.inquirer.net/2303491/list-holidays-special-non-working-days-for-2027) |
| Vietnam | [Labour Code holidays](https://thuvienphapluat.vn/news/headlines/30157/all-of-11-public-and-new-year-holidays-for-workers-and-employees-from-2021), [Ministry of Home Affairs Tết 2027, via CafeF](https://cafef.vn/bo-noi-vu-thong-bao-chi-tiet-lich-nghi-tet-am-lich-quoc-khanh-2027-188261010120450778.chn) |
| Australia | [Fair Work Ombudsman](https://www.fairwork.gov.au/employment-conditions/public-holidays/2027-public-holidays) |
| New Zealand | [Employment New Zealand](https://www.employment.govt.nz/leave-and-holidays/public-holidays/public-holidays-and-anniversary-dates), [Matariki dates to 2052](https://www.MBIE.govt.nz/assets/matariki-dates-2022-to-2052-matariki-advisory-group.pdf) |

Still unconfirmed:

- **Eid in Egypt, Nigeria and Iran, 2027 and 2028:** forecasts. Each country confirms the day after looking for the new moon.
- **Eid in Turkey, 2028:** taken from a site that quotes the Diyanet, because the official 2028 page could not be read.
- **Holi and Diwali, 2028:** India has not published its list yet, so these come from a Hindu almanac. [Another almanac](https://dekhopanchang.com/en/festivals/holi/2028) puts Holi a day earlier, on 10 March.
- **Tết, 2028:** no Vietnamese source was found. The date matches the Hong Kong Observatory's lunar table.
- **Customary days:** Christmas Eve, New Year's Eve, Hogmanay and Three Kings' Day in Mexico are fixed by custom. Not every country's entry has its own source.

## Limits of the researched content

- Sayings, greetings and phrases change daily; fun facts change on Mondays. No country has a full year of daily entries, so they repeat.
- Wiki-sourced entries were checked by script for presence on the linked page. That does not check meanings. Entries from blogs and other sites were not checked this way.
- Many English meanings and pronunciations were worded by the AI. No native speaker has reviewed them.
- Facts were summarised from mostly Wikipedia and not cross-checked.

To change content, edit `content/<CODE>.json` (format in `content/FORMAT.md`), then run `sh build-content.sh`.

Entries sourced from Wikimedia projects (Wikiquote, Wikivoyage, Wiktionary, Wikipedia, Wikibooks) are adapted under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); each links to its page.

## Checking before you publish

With [Node](https://nodejs.org) 18 or newer, run `node check-content.js`. There is nothing to install, and it changes no files. It checks that:

- every file in `content/` is valid JSON and follows `content/FORMAT.md`
- `content.js` matches a fresh build of `content/`
- every script parses, and every time zone in `data.js` and `world.js` exists

On Windows, run it from Git Bash, because the build script needs `sh`. GitHub runs the same check on every pull request and every push to `main`.
