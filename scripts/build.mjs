// data/ の中の JSON から、README.md と docs/ の中のページを作る。追加の部品は使わない。
// README.md には一覧、最近の更新、これからの予定を置き、記録の表は項目・分類・題材ごとのファイルに分ける
// （GitHub の画面では、README の 500 KiB を超えた分が表示されないため）。
// 使い方: node scripts/build.mjs
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { CATEGORIES, KINDS, checkEvent, sortKey } from "./validate.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const SECTIONS = [
  ["major", "主要 AI"],
  ["tools", "使っている道具"],
];
const BILLING = {
  subscription: "月額・年額",
  usage: "従量",
  both: "月額と従量",
  one_time: "買い切り",
  free: "無料",
};

function readJsonDir(dir) {
  return readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => {
      try {
        return JSON.parse(readFileSync(join(dir, f), "utf8"));
      } catch (e) {
        throw new Error(`${f} を読めません: ${e.message}`);
      }
    });
}

function need(obj, keys, where) {
  for (const k of keys) {
    if (obj[k] === undefined || obj[k] === "") {
      throw new Error(`${where} に ${k} がありません`);
    }
  }
}

const cell = (s) => String(s ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");

const services = readJsonDir(join(root, "data", "services"));
const events = readJsonDir(join(root, "data", "events")).flat();

const ids = new Set();
for (const s of services) {
  need(s, ["id", "name", "section", "products", "billing", "tracking", "checked"], `サービス ${s.id ?? "?"}`);
  if (ids.has(s.id)) throw new Error(`id が重なっています: ${s.id}`);
  ids.add(s.id);
  if (!SECTIONS.some(([key]) => key === s.section)) throw new Error(`${s.id}: section が違います: ${s.section}`);
  if (!BILLING[s.billing.model]) throw new Error(`${s.id}: billing.model が違います: ${s.billing.model}`);
  need(s.checked, ["date", "scope"], `${s.id} の checked`);
  for (const p of s.products) need(p, ["id", "name", "category", "summary", "url"], `${s.id} の製品`);
}
// 仕組み・考え方の題材（data/topics/）。フォルダがなければ、題材なしとして扱う。
const ADOPTION = { adopted: "採用", not_adopted: "未採用", unknown: "未確認" };
const topicsDir = join(root, "data", "topics");
const topics = existsSync(topicsDir) ? readJsonDir(topicsDir) : [];
const topicIds = new Set();
for (const t of topics) {
  need(t, ["id", "name", "category", "summary", "status", "links", "checked"], `題材 ${t.id ?? "?"}`);
  if (topicIds.has(t.id) || ids.has(t.id)) throw new Error(`id が重なっています: ${t.id}`);
  topicIds.add(t.id);
  if (!CATEGORIES[t.category]) throw new Error(`${t.id}: category が違います: ${t.category}`);
  need(t.checked, ["date", "scope"], `${t.id} の checked`);
  for (const l of t.links) need(l, ["name", "url"], `${t.id} の links`);
  for (const a of t.adoption ?? []) {
    need(a, ["service", "state"], `${t.id} の adoption`);
    if (!ids.has(a.service)) throw new Error(`${t.id}: adoption のサービスがありません: ${a.service}`);
    if (!ADOPTION[a.state]) throw new Error(`${t.id}: adoption の state が違います: ${a.state}`);
  }
}
topics.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
const topicOf = (e) => (e.topic ? topics.find((t) => t.id === e.topic) : undefined);
// 一覧の「項目」の欄に出す名前。サービス、題材、分類の順に探す。
const nameOf = (e) => (e.service ? services.find((s) => s.id === e.service).name : e.topic ? topicOf(e).name : CATEGORIES[e.category].name);
// 仕組み・考え方の動きとしての分類。category がなければ、題材の分類を使う。
const categoryOf = (e) => e.category ?? topicOf(e)?.category;

const eventErrors = events.flatMap((e) => checkEvent(e, ids, topicIds));
if (eventErrors.length) throw new Error(eventErrors.join("\n"));

// 新しい順に並べる。
events.sort((a, b) => sortKey(b.date).localeCompare(sortKey(a.date)));

const eventRow = (e, withService) => {
  const src = e.source_type === "official" ? "公式" : "報道";
  const eff = e.effective_date ? `（適用は ${e.effective_date}）` : "";
  const note = e.note ? ` ※${e.note}` : "";
  const svc = withService ? `${cell(nameOf(e))} | ` : "";
  return `| ${e.date} | ${svc}${cell(e.product)} | ${KINDS[e.kind]} | ${cell(e.summary + eff + note)} | [${src}](${e.source_url}) |`;
};

const lastChecked = [...services, ...topics].map((s) => s.checked.date).sort().at(-1);
const out = [];
out.push("# AI サービスの一覧と更新履歴", "");
out.push("主要な AI サービスと、運営者が使っている道具について、概要、課金の型、更新の履歴をまとめています。サービスをまたぐ仕組みや考え方の動きも、別の枠で追っています。", "");
out.push(`- 最後に確かめた日: ${lastChecked}`);
out.push("- 金額は載せていません。最新の金額は、各サービスの公式の料金ページを見てください。");
out.push("- このページは data/ の中のデータから自動で作っています。決まりは [SCHEMA.md](SCHEMA.md) にあります。", "");

out.push("## 一覧", "");
out.push("項目、分類、題材の名前を押すと、詳しい内容と記録のページが開きます。", "");
for (const [key, title] of SECTIONS) {
  const list = services.filter((s) => s.section === key).sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  if (!list.length) continue;
  out.push(`### ${title}`, "");
  out.push("| 項目 | 製品 | 分類 | 無料枠 | 課金の型 | 確かめた日 |", "|---|---|---|---|---|---|");
  for (const s of list) {
    const free = s.billing.free_tier === true ? "あり" : s.billing.free_tier === false ? "なし" : "未確認";
    out.push(
      `| [${cell(s.name)}](docs/services/${s.id}.md) | ${s.products.map((p) => cell(p.name)).join("、")} | ${[...new Set(s.products.map((p) => p.category))].join("、")} | ${free} | ${BILLING[s.billing.model]} | ${s.checked.date} |`,
    );
  }
  out.push("");
}

out.push("### 仕組み・考え方の動き", "");
out.push("1 つのサービスに収まらない、業界の仕組みや考え方の動きです。6 つの分類で記録しています。", "");
out.push("| 分類 | 入るもの | 題材 | 記録 |", "|---|---|---|---|");
for (const [key, c] of Object.entries(CATEGORIES)) {
  const own = topics.filter((t) => t.category === key).map((t) => `[${cell(t.name.replace(/（.*）$/, ""))}](docs/topics/${t.id}.md)`);
  const count = events.filter((e) => categoryOf(e) === key).length;
  out.push(`| [${c.name}](docs/movements/${key}.md) | ${c.scope} | ${own.length ? own.join("、") : "—"} | ${count ? `${count} 件` : "まだありません"} |`);
}
out.push("");

if (topics.length) {
  out.push("### 仕組み・考え方の題材", "");
  out.push("動きが続くものは、題材として 1 つのページにまとめています。", "");
  out.push("| 題材 | 分類 | 採り入れている主要 AI | 確かめた日 |", "|---|---|---|---|");
  for (const t of topics) {
    const adopted = (t.adoption ?? []).filter((a) => a.state === "adopted").map((a) => services.find((s) => s.id === a.service).name.replace(/（.*）$/, ""));
    out.push(`| [${cell(t.name)}](docs/topics/${t.id}.md) | ${CATEGORIES[t.category].name} | ${adopted.length ? adopted.join("、") : "—"} | ${t.checked.date} |`);
  }
  out.push("");
}

out.push("## 最近の更新", "");
out.push("| 日付 | 項目 | 製品・だれの動きか | 種類 | 内容 | 出どころ |", "|---|---|---|---|---|---|");
for (const e of events.slice(0, 20)) out.push(eventRow(e, true));
out.push("");

// これからの予定。適用の日（effective_date）が、一覧を作った日より後の記録を、近い順に並べる。
const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" }).format(new Date());
const upcoming = events
  .filter((e) => e.effective_date && sortKey(e.effective_date) >= today)
  .sort((a, b) => sortKey(a.effective_date).localeCompare(sortKey(b.effective_date)));
if (upcoming.length) {
  out.push("## これからの予定", "");
  out.push(`予告された終了、切り替え、施行のうち、${today} 以降のものです。`, "");
  out.push("| 予定の日 | 項目 | 製品・だれの動きか | 内容 | 出どころ |", "|---|---|---|---|---|");
  for (const e of upcoming) {
    const src = e.source_type === "official" ? "公式" : "報道";
    out.push(`| ${e.effective_date} | ${cell(nameOf(e))} | ${cell(e.product)} | ${cell(e.summary)}（発表は ${e.date}） | [${src}](${e.source_url}) |`);
  }
  out.push("");
}

// snapshots/ にある日付付きの全体一覧（YYYY-MM-DD.md）を、新しい順に並べる。
const snapDir = join(root, "snapshots");
const snaps = existsSync(snapDir)
  ? readdirSync(snapDir).filter((f) => /^\d{4}-\d{2}-\d{2}\.md$/.test(f)).sort().reverse()
  : [];
if (snaps.length) {
  out.push("## 全体一覧（日付付き）", "");
  out.push("上の一覧に載せていないサービスも含めて、分類ごとに見渡す資料です。その日の時点の内容で、あとから更新はしません。", "");
  for (const f of snaps) out.push(`- [${f.replace(".md", "")} 時点の全体一覧](snapshots/${f})`);
  out.push("");
}

// ここから下は、項目・分類・題材ごとのページ。相対パス → 行の配列。
const pages = new Map();
const BACK = "[← 一覧に戻る](../../README.md)";
const bySection = SECTIONS.flatMap(([key]) => services.filter((x) => x.section === key).sort((a, b) => (a.order ?? 99) - (b.order ?? 99)));

for (const s of bySection) {
  const p = [`# ${s.name}`, "", BACK, ""];
  for (const pr of s.products) p.push(`- **[${pr.name}](${pr.url})**（${pr.category}）: ${pr.summary}`);
  p.push("");
  const pricing = s.billing.pricing_url ? `[公式の料金ページ](${s.billing.pricing_url})` : "料金ページなし";
  p.push(`- 課金の型: ${s.billing.note} ${pricing}`);
  p.push(`- 追う範囲: ${s.tracking}`);
  p.push(`- 確かめた日と範囲: ${s.checked.date}、${s.checked.scope}`);
  if (s.checked.note) p.push(`- 注意: ${s.checked.note}`);
  p.push("", "## 更新の記録", "");
  const own = events.filter((e) => e.service === s.id);
  if (own.length) {
    p.push("| 日付 | 製品 | 種類 | 内容 | 出どころ |", "|---|---|---|---|---|");
    for (const e of own) p.push(eventRow(e, false));
  } else {
    p.push("更新の記録は、まだありません。");
  }
  p.push("");
  pages.set(`docs/services/${s.id}.md`, p);
}

for (const [key, c] of Object.entries(CATEGORIES)) {
  const p = [`# ${c.name}`, "", BACK, ""];
  p.push(`仕組み・考え方の動きの分類の 1 つです。${c.scope}。`, "");
  p.push("題材に付く記録は、題材のページにも出ます。サービスの更新のうち、仕組みや考え方にも当たるものは、ここにも出ます。", "");
  p.push("## 記録", "");
  const own = events.filter((e) => categoryOf(e) === key);
  if (own.length) {
    p.push("| 日付 | だれの動きか | 題材 | 種類 | 内容 | 出どころ |", "|---|---|---|---|---|---|");
    for (const e of own) {
      const t = topicOf(e);
      const about = t ? `[${cell(t.name.replace(/（.*）$/, ""))}](../topics/${t.id}.md)` : e.service ? cell(services.find((s) => s.id === e.service).name.replace(/（.*）$/, "")) : "—";
      p.push(eventRow(e, false).replace(` | ${KINDS[e.kind]} | `, () => ` | ${about} | ${KINDS[e.kind]} | `));
    }
  } else {
    p.push("記録は、まだありません。");
  }
  p.push("");
  pages.set(`docs/movements/${key}.md`, p);
}

for (const t of topics) {
  const p = [`# ${t.name}`, "", BACK, ""];
  p.push(t.summary, "");
  p.push(`- 分類: [${CATEGORIES[t.category].name}](../movements/${t.category}.md)`);
  p.push(`- 今の状況: ${t.status}`);
  p.push(`- 公式の資料: ${t.links.map((l) => `[${l.name}](${l.url})`).join("、")}`);
  p.push(`- 確かめた日と範囲: ${t.checked.date}、${t.checked.scope}`);
  if (t.checked.note) p.push(`- 注意: ${t.checked.note}`);
  p.push("");
  if (t.adoption?.length) {
    p.push("## 主要 AI の採用の状況", "");
    p.push("| 主要 AI | 状況 | 補足 |", "|---|---|---|");
    for (const a of t.adoption) {
      const src = a.source_url ? ` [出どころ](${a.source_url})` : "";
      p.push(`| ${cell(services.find((s) => s.id === a.service).name)} | ${ADOPTION[a.state]} | ${cell(a.note ?? "")}${src} |`);
    }
    p.push("");
  }
  p.push("## 出来事の記録", "");
  const own = events.filter((e) => e.topic === t.id);
  if (own.length) {
    p.push("| 日付 | だれの動きか | 種類 | 内容 | 出どころ |", "|---|---|---|---|---|");
    for (const e of own) p.push(eventRow(e, false));
  } else {
    p.push("出来事の記録は、まだありません。");
  }
  p.push("");
  pages.set(`docs/topics/${t.id}.md`, p);
}

// 作る対象でなくなったページ（消した項目や題材のもの）を片づけてから書く。
for (const d of ["docs/services", "docs/movements", "docs/topics"]) {
  const dir = join(root, d);
  mkdirSync(dir, { recursive: true });
  for (const f of readdirSync(dir)) {
    if (f.endsWith(".md") && !pages.has(`${d}/${f}`)) rmSync(join(dir, f));
  }
}

// GitHub の画面では README の 500 KiB を超えた分が表示されないので、350 KiB を超えたファイルを知らせる。
const WARN_BYTES = 350 * 1024;
const write = (rel, lines) => {
  const text = lines.join("\n");
  writeFileSync(join(root, rel), text, "utf8");
  const size = Buffer.byteLength(text);
  if (size > WARN_BYTES) console.warn(`注意: ${rel} が ${Math.round(size / 1024)} KiB です。500 KiB を超える前に、年ごとなどに分けてください。`);
  return size;
};
const readmeSize = write("README.md", out);
let largest = ["README.md", readmeSize];
for (const [rel, lines] of pages) {
  const size = write(rel, lines);
  if (size > largest[1]) largest = [rel, size];
}
console.log(`README.md と docs/ の ${pages.size} ページを作りました: サービス ${services.length} 項目、題材 ${topics.length} 個、更新 ${events.length} 件`);
console.log(`大きさ: README.md ${Math.round(readmeSize / 1024)} KiB、いちばん大きいファイルは ${largest[0]}（${Math.round(largest[1] / 1024)} KiB）`);
