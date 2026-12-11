// 承認された更新の候補を、data/events/ の年ごとのファイルに足す。
// 使い方:
//   node scripts/add-events.mjs <候補.json> --check   点検だけ（何も書かない）
//   node scripts/add-events.mjs <候補.json>           記録に足す。そのあと node scripts/build.mjs を動かす
// 候補.json は、更新の記録（SCHEMA.md の形）の配列。
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { checkEvent, eventKey, sortKey } from "./validate.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const checkOnly = args.includes("--check");
const file = args.find((a) => !a.startsWith("--"));
if (!file) {
  console.error("使い方: node scripts/add-events.mjs <候補.json> [--check]");
  process.exit(2);
}

const serviceIds = new Set(
  readdirSync(join(root, "data", "services"))
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(readFileSync(join(root, "data", "services", f), "utf8")).id),
);

const topicsDir = join(root, "data", "topics");
const topicIds = new Set(
  existsSync(topicsDir)
    ? readdirSync(topicsDir)
        .filter((f) => f.endsWith(".json"))
        .map((f) => JSON.parse(readFileSync(join(topicsDir, f), "utf8")).id)
    : [],
);

const eventsDir = join(root, "data", "events");
const existing = readdirSync(eventsDir)
  .filter((f) => f.endsWith(".json"))
  .flatMap((f) => JSON.parse(readFileSync(join(eventsDir, f), "utf8")));
const known = new Map(existing.map((e) => [eventKey(e), e]));

const candidates = JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
if (!Array.isArray(candidates)) {
  console.error("候補のファイルは配列にしてください");
  process.exit(2);
}

const errors = [];
const toAdd = [];
const skipped = [];
const warnings = [];
for (const c of candidates) {
  const errs = checkEvent(c, serviceIds, topicIds);
  if (errs.length) {
    errors.push(...errs);
    continue;
  }
  const key = eventKey(c);
  if (known.has(key) || toAdd.some((e) => eventKey(e) === key)) {
    skipped.push(`${c.date} ${c.product}（${c.kind}）: 同じ記録がもうあります`);
    continue;
  }
  const near = existing.find((e) => e.service === c.service && e.topic === c.topic && e.source_url === c.source_url && e.date === c.date);
  if (near) warnings.push(`${c.date} ${c.product}: 同じ日・同じ出どころの記録があります（${near.product}、${near.kind}）。重なっていないか見てください`);
  toAdd.push(c);
}

console.log(`候補 ${candidates.length} 件: 足す ${toAdd.length}、重なりで飛ばす ${skipped.length}、誤り ${errors.length}`);
for (const s of skipped) console.log(`  飛ばす: ${s}`);
for (const w of warnings) console.log(`  注意: ${w}`);
for (const e of errors) console.log(`  誤り: ${e}`);

if (errors.length) {
  console.error("誤りがあるので、何も書いていません。");
  process.exit(1);
}
if (checkOnly) {
  console.log("点検だけ行いました。何も書いていません。");
  process.exit(0);
}

const byYear = new Map();
for (const e of toAdd) {
  const y = e.date.slice(0, 4);
  if (!byYear.has(y)) byYear.set(y, []);
  byYear.get(y).push(e);
}
for (const [year, list] of byYear) {
  const path = join(eventsDir, `${year}.json`);
  const all = (existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : []).concat(list);
  all.sort((a, b) => sortKey(b.date).localeCompare(sortKey(a.date)));
  writeFileSync(path, JSON.stringify(all, null, 2) + "\n", "utf8");
  console.log(`${year}.json に ${list.length} 件足しました（合計 ${all.length} 件）`);
}
console.log("続けて node scripts/build.mjs を動かしてください。");
