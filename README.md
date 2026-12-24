# 🌍 Friend Clocks

A little clock board for friends in other time zones.

- A clock per friend, with how far ahead or behind you they are
- "Probably asleep" and "good time to chat" hints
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

- **Copy share link** puts the whole list in a link you can send to the group. Anyone with the link can read the names.
- **Export / Import** saves or loads the list as a file.

## Adding countries or content

Full cards live in [data.js](data.js): copy a country block, change the code, sayings, facts and holidays. Basic cards and time zones live in [world.js](world.js).

Dates for lunar and other moving festivals (Lunar New Year, Chuseok, Diwali, Holi, Eid, Matariki) are listed through **2028** and will need adding after that. Eid dates can differ by a day depending on the moon sighting.

The sayings and facts were written from general knowledge, so let friends from each place correct anything that sounds off.

## Where the information comes from

Nothing is fetched live. Everything is stored in the code, so it only changes when someone edits it.

| What | Source |
| --- | --- |
| Time differences, daylight saving and upcoming clock changes | Your browser's copy of the IANA time zone database, so keep the browser updated. Nothing is hard-coded |
| Time zones per country | [IANA tz database, zone.tab](https://github.com/eggert/tz/blob/main/zone.tab) |
| National days for countries in `world.js` | [Wikipedia, National day](https://en.wikipedia.org/wiki/National_day), checked December 2026. Myanmar uses its Independence Day |
| Sayings, greetings, phrases and fun facts in `content/` | Gathered by AI research agents from the page linked on each card. See the limits below |
| Holidays in `data.js`, and the fallback text there | Written by an AI assistant (Claude) from general knowledge. **Not checked against references** |
| Greetings in `world.js` | Same: general knowledge, not checked |

Countries in `data.js` get several holidays, sayings and fun facts. All others in `world.js` get a greeting, New Year's Day where it applies, and a national day. To give a country a full card, add it to `data.js`.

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
