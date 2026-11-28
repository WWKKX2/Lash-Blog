// Node.js version gate used by the launcher .bat files.
// Usage: node check-node.mjs <minVersion> [requiredMajor]
//   minVersion     lowest acceptable version, e.g. 22.23.0
//   requiredMajor  if given, the installed major version must equal it, e.g. 24
// Exit codes: 0 = ok, 1 = version too old / wrong major, 2 = bad arguments.

const minRaw = process.argv[2];
const majorRaw = process.argv[3];

if (!minRaw) {
  console.error("usage: node check-node.mjs <minVersion> [requiredMajor]");
  process.exit(2);
}

const cur = process.versions.node.split(".").map((n) => Number.parseInt(n, 10));
const min = minRaw.split(".").map((n) => Number.parseInt(n, 10) || 0);

if (majorRaw) {
  const want = Number.parseInt(majorRaw, 10);
  if (cur[0] !== want) {
    console.error(
      `Node.js ${process.versions.node} is not usable here: this template needs the Node.js ${want}.x line`
    );
    process.exit(1);
  }
}

for (let i = 0; i < 3; i += 1) {
  const have = cur[i] ?? 0;
  const need = min[i] ?? 0;
  if (have > need) {
    console.log(`Node.js ${process.versions.node} OK (needs >= ${minRaw})`);
    process.exit(0);
  }
  if (have < need) {
    console.error(
      `Node.js ${process.versions.node} is too old: this template needs >= ${minRaw}`
    );
    process.exit(1);
  }
}

console.log(`Node.js ${process.versions.node} OK (needs >= ${minRaw})`);
process.exit(0);
