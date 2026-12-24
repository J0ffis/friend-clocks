// Checks the content and scripts before publishing. Run with: node check-content.js
// Needs only Node and sh. It changes nothing, and the app itself doesn't use it.

const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { spawnSync } = require("child_process");

const ROOT = __dirname;
const CONTENT_DIR = path.join(ROOT, "content");
const ITEM_FIELDS = ["type", "original", "meaning", "lang", "roman", "source"];
const FACT_FIELDS = ["text", "source"];
const TYPES = ["saying", "greeting", "phrase"];

const problems = [];
const problem = (where, message) => problems.push(`${where}: ${message}`);
const read = (...parts) => fs.readFileSync(path.join(ROOT, ...parts), "utf8");
const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

function succeeds(action) {
  try {
    action();
    return true;
  } catch {
    return false;
  }
}

// ---------- JavaScript syntax ----------

// Parsed as classic scripts, which is how index.html loads them.
function checkSyntax() {
  for (const file of fs.readdirSync(ROOT).filter((name) => name.endsWith(".js"))) {
    try {
      new vm.Script(read(file), { filename: file });
    } catch (error) {
      problem(error.stack.split("\n")[0], error.message);
    }
  }
}

// ---------- countries and time zones ----------

// Returns the known country codes, or null if the data files don't load.
function checkZones() {
  const context = vm.createContext({});
  let codes = null;
  // world.js replaces the zones set in data.js, so look after each file.
  for (const file of ["data.js", "world.js"]) {
    let zonesByCountry;
    try {
      vm.runInContext(read(file), context, { filename: file });
      zonesByCountry = vm.runInContext("Object.entries(CULTURES).map(([code, c]) => [code, c.zones])", context);
    } catch (error) {
      problem(file, `does not load: ${error.message}`);
      return null;
    }
    for (const [code, zones] of zonesByCountry) {
      if (!Array.isArray(zones) || !zones.length) {
        problem(`${file} ${code}`, "has no time zones");
        continue;
      }
      for (const zone of zones) {
        const valid = typeof zone === "string" && succeeds(() => new Intl.DateTimeFormat("en", { timeZone: zone }));
        if (!valid) problem(`${file} ${code}`, `unknown time zone ${JSON.stringify(zone)}`);
      }
    }
    codes = new Set(zonesByCountry.map(([code]) => code));
  }
  return codes;
}

// ---------- content/*.json, following content/FORMAT.md ----------

// Reports missing, empty, mistyped and unknown fields. Only `roman` may be empty.
function checkFields(where, entry, fields) {
  if (!isObject(entry)) {
    problem(where, "must be an object");
    return false;
  }
  for (const field of fields) {
    if (typeof entry[field] !== "string") problem(where, `"${field}" must be text`);
    else if (field !== "roman" && !entry[field].trim()) problem(where, `"${field}" is empty`);
  }
  for (const key of Object.keys(entry)) {
    if (!fields.includes(key)) problem(where, `unknown field "${key}"`);
  }
  // The app only links to https pages.
  if (typeof entry.source === "string" && entry.source.trim()) {
    const valid = /^https:\/\/\S+$/.test(entry.source) && succeeds(() => new URL(entry.source));
    if (!valid) problem(where, `"source" must be a full https:// address, not ${JSON.stringify(entry.source)}`);
  }
  return true;
}

function checkItem(where, item) {
  if (!checkFields(where, item, ITEM_FIELDS)) return;
  if (typeof item.type === "string" && item.type.trim() && !TYPES.includes(item.type)) {
    problem(where, `"type" must be ${TYPES.join(", ")}, not ${JSON.stringify(item.type)}`);
  }
  if (typeof item.lang === "string" && item.lang.trim() && !succeeds(() => Intl.getCanonicalLocales(item.lang))) {
    problem(where, `"lang" is not a language tag: ${JSON.stringify(item.lang)}`);
  }
  const latinOnly = !/[^\p{Script=Latin}\p{Script=Common}\p{Script=Inherited}]/u.test(item.original);
  if (typeof item.original === "string" && item.roman && latinOnly) {
    problem(where, '"roman" is only for non-Latin scripts');
  }
}

function checkContent(codes) {
  const files = fs.readdirSync(CONTENT_DIR).filter((name) => name.endsWith(".json"));
  if (!files.length) problem("content", "has no JSON files");
  for (const file of files) {
    const where = `content/${file}`;
    if (codes && !codes.has(path.basename(file, ".json"))) {
      problem(where, "file name is not a country code from data.js or world.js");
    }
    let data;
    try {
      // The build drops a leading byte order mark too.
      data = JSON.parse(read("content", file).replace(/^\uFEFF/, ""));
    } catch (error) {
      problem(where, `not valid JSON: ${error.message}`);
      continue;
    }
    if (!isObject(data)) {
      problem(where, "must be an object with items and facts");
      continue;
    }
    for (const key of Object.keys(data)) {
      if (key !== "items" && key !== "facts") problem(where, `unknown field "${key}"`);
    }
    for (const [key, check] of [["items", checkItem], ["facts", (at, fact) => checkFields(at, fact, FACT_FIELDS)]]) {
      if (!Array.isArray(data[key])) problem(where, `"${key}" must be a list`);
      else data[key].forEach((entry, index) => check(`${where} ${key}[${index}]`, entry));
    }
  }
  return files.length;
}

// ---------- content.js ----------

// Runs the real build script on a copy, so the working files stay untouched.
function checkBuild() {
  const copy = fs.mkdtempSync(path.join(os.tmpdir(), "friend-clocks-"));
  try {
    fs.copyFileSync(path.join(ROOT, "build-content.sh"), path.join(copy, "build-content.sh"));
    fs.cpSync(CONTENT_DIR, path.join(copy, "content"), { recursive: true });
    const build = spawnSync("sh", ["build-content.sh"], { cwd: copy, encoding: "utf8" });
    if (build.error || build.status !== 0) {
      problem("build-content.sh", `did not run: ${build.error?.message ?? build.stderr.trim()}`);
      return;
    }
    // Git on Windows may check files out with different line endings.
    const lines = (text) => text.replaceAll("\r\n", "\n");
    const fresh = fs.readFileSync(path.join(copy, "content.js"), "utf8");
    const current = fs.existsSync(path.join(ROOT, "content.js")) ? read("content.js") : "";
    if (lines(fresh) !== lines(current)) {
      problem("content.js", "out of date with content/. Run: sh build-content.sh");
    }
  } finally {
    fs.rmSync(copy, { recursive: true, force: true });
  }
}

checkSyntax();
const count = checkContent(checkZones());
checkBuild();

if (problems.length) {
  console.error(`${problems.length} problem(s) found:\n`);
  for (const line of problems) console.error(`- ${line}`);
  process.exitCode = 1;
} else {
  console.log(`All good: ${count} content files, content.js, scripts and time zones.`);
}
