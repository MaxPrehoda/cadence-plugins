// Adds up the tokens Cadence has already counted from the Claude Code and
// Codex logs on this Mac, and posts the sums to the Trillion Club board.
//
//   count          print the sums
//   post NAME X    send them (X, an X handle, may be empty)
//   remove         take this Mac's entry off the board
//
// What is sent: the name, the X handle, tokens by kind, by tool and by day,
// and a random key that lets only this Mac change its entry. Project names,
// session titles, models, prompts and file paths stay here.

ObjC.import("Foundation");
const API = "https://trillion-club.vercel.app/api/submit";
const TOOLS = ["claude", "codex", "local", "other"];
const app = Application.currentApplication();
app.includeStandardAdditions = true;

const env = (k) => ObjC.unwrap($.NSProcessInfo.processInfo.environment.objectForKey(k)) || "";
const read = (path) => ObjC.unwrap($.NSString.stringWithContentsOfFileEncodingError(path, $.NSUTF8StringEncoding, null));
const quote = (s) => "'" + String(s).replace(/'/g, "'\\''") + "'";
const sh = (cmd) => app.doShellScript(cmd);

function count() {
  const dir = ObjC.unwrap($.NSHomeDirectory()) + "/Library/Application Support/com.cadence.app/";
  let index = null;
  for (const file of ["usage-index.json", "usage-index.bak.json"]) {
    try { index = JSON.parse(read(dir + file)); break; } catch (e) {}
  }
  if (!index) throw new Error("Cadence hasn't counted anything on this Mac yet. Open Settings → Usage once, then try again.");
  if (index.v !== 1) throw new Error("This Cadence counts in a new way. Update the Trillion Club plugin.");
  if (!index.complete) throw new Error("Cadence is still reading your logs. Try again in a minute.");

  const tokens = { input: 0, output: 0, cache_read: 0, cache_write: 0 };
  const tools = {}, days = {};
  // A row is [day, tool, model, project, session, values].
  for (const [day, tool, , , , vals] of index.rows) {
    let n = 0;
    for (const kind in tokens) { const v = vals.tokens[kind] || 0; tokens[kind] += v; n += v; }
    if (!n) continue;
    const name = TOOLS[tool] || "other";
    tools[name] = (tools[name] || 0) + n;
    days[day] = (days[day] || 0) + n;
  }
  return { tokens, tools, days: Object.keys(days).map(Number).sort((a, b) => a - b).map((d) => [d, days[d]]) };
}

/** This Mac's key, made once and kept in the plugin's data folder. */
function key(dir) {
  const path = dir + "/key";
  const saved = (read(path) || "").trim();
  if (/^[a-f0-9]{64}$/.test(saved)) return saved;
  sh(`umask 077; mkdir -p ${quote(dir)}; /usr/bin/openssl rand -hex 32 > ${quote(path)}`);
  return read(path).trim();
}

function send(method, body) {
  const dir = env("CADENCE_PLUGIN_DATA");
  if (!dir) throw new Error("Open this from Cadence.");
  body.key = key(dir);
  // Through a file: a command's words can be seen by other programs.
  const file = dir + "/sending.json";
  sh(`umask 077; : > ${quote(file)}`);
  $(JSON.stringify(body)).writeToFileAtomicallyEncodingError(file, false, $.NSUTF8StringEncoding, null);
  let out;
  try {
    out = sh(`/usr/bin/curl -sS --max-time 30 -X ${method} -H 'Content-Type: application/json' --data-binary @${quote(file)} ${quote(API)}`);
  } catch (e) {
    throw new Error("The board couldn't be reached. Check your connection and try again.");
  } finally {
    sh(`rm -f ${quote(file)}`);
  }
  try { return JSON.parse(out); } catch (e) { throw new Error("The board didn't answer properly. Try again in a minute."); }
}

function run([what, name, x]) {
  try {
    if (what === "count") return JSON.stringify(count());
    if (what === "post") return JSON.stringify(send("POST", Object.assign({ name, x: x || "" }, count())));
    if (what === "remove") return JSON.stringify(send("DELETE", {}));
    return JSON.stringify({ error: "count, post or remove" });
  } catch (e) {
    return JSON.stringify({ error: e.message });
  }
}
