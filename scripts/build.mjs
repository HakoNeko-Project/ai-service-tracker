// data/ の中の JSON から README.md を作る。追加の部品は使わない。
// 使い方: node scripts/build.mjs
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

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
const KINDS = {
  model: "モデル",
  feature: "機能",
  spec: "仕様",
  pricing: "料金",
  end: "提供の終了",
  rename: "改名・統合",
  other: "その他",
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
for (const e of events) {
  need(e, ["date", "service", "product", "kind", "summary", "source_url", "source_type"], `更新 ${e.date ?? "?"}`);
  if (!ids.has(e.service)) throw new Error(`更新 ${e.date}: サービスがありません: ${e.service}`);
  if (!KINDS[e.kind]) throw new Error(`更新 ${e.date}: kind が違います: ${e.kind}`);
  if (!/^\d{4}-\d{2}(-\d{2})?$/.test(e.date)) throw new Error(`更新の日付の形が違います: ${e.date}`);
}

// 新しい順。日のない記録（YYYY-MM）は、その月の終わりとして並べる。
const sortKey = (d) => (d.length === 7 ? `${d}-99` : d);
events.sort((a, b) => sortKey(b.date).localeCompare(sortKey(a.date)));

const eventRow = (e, withService) => {
  const src = e.source_type === "official" ? "公式" : "報道";
  const eff = e.effective_date ? `（適用は ${e.effective_date}）` : "";
  const note = e.note ? ` ※${e.note}` : "";
  const svc = withService ? `${cell(services.find((s) => s.id === e.service).name)} | ` : "";
  return `| ${e.date} | ${svc}${cell(e.product)} | ${KINDS[e.kind]} | ${cell(e.summary + eff + note)} | [${src}](${e.source_url}) |`;
};

const lastChecked = services.map((s) => s.checked.date).sort().at(-1);
const out = [];
out.push("# AI サービスの一覧と更新履歴", "");
out.push("主要な AI サービスと、運営者が使っている道具について、概要、課金の型、更新の履歴をまとめています。", "");
out.push(`- 最後に確かめた日: ${lastChecked}`);
out.push("- 金額は載せていません。最新の金額は、各サービスの公式の料金ページを見てください。");
out.push("- このページは data/ の中のデータから自動で作っています。決まりは [SCHEMA.md](SCHEMA.md) にあります。", "");

out.push("## 一覧", "");
for (const [key, title] of SECTIONS) {
  const list = services.filter((s) => s.section === key).sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  if (!list.length) continue;
  out.push(`### ${title}`, "");
  out.push("| 項目 | 製品 | 分類 | 無料枠 | 課金の型 | 確かめた日 |", "|---|---|---|---|---|---|");
  for (const s of list) {
    const free = s.billing.free_tier === true ? "あり" : s.billing.free_tier === false ? "なし" : "未確認";
    out.push(
      `| [${cell(s.name)}](#${s.id}) | ${s.products.map((p) => cell(p.name)).join("、")} | ${[...new Set(s.products.map((p) => p.category))].join("、")} | ${free} | ${BILLING[s.billing.model]} | ${s.checked.date} |`,
    );
  }
  out.push("");
}

out.push("## 最近の更新", "");
out.push("| 日付 | 項目 | 製品 | 種類 | 内容 | 出どころ |", "|---|---|---|---|---|---|");
for (const e of events.slice(0, 20)) out.push(eventRow(e, true));
out.push("");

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

out.push("## 項目ごとの詳しい内容", "");
for (const [key] of SECTIONS) {
  for (const s of services.filter((x) => x.section === key).sort((a, b) => (a.order ?? 99) - (b.order ?? 99))) {
    out.push(`<a id="${s.id}"></a>`, "", `### ${s.name}`, "");
    for (const p of s.products) out.push(`- **[${p.name}](${p.url})**（${p.category}）: ${p.summary}`);
    out.push("");
    const pricing = s.billing.pricing_url ? `[公式の料金ページ](${s.billing.pricing_url})` : "料金ページなし";
    out.push(`- 課金の型: ${s.billing.note} ${pricing}`);
    out.push(`- 追う範囲: ${s.tracking}`);
    out.push(`- 確かめた日と範囲: ${s.checked.date}、${s.checked.scope}`);
    if (s.checked.note) out.push(`- 注意: ${s.checked.note}`);
    out.push("");
    const own = events.filter((e) => e.service === s.id);
    if (own.length) {
      out.push("| 日付 | 製品 | 種類 | 内容 | 出どころ |", "|---|---|---|---|---|");
      for (const e of own) out.push(eventRow(e, false));
    } else {
      out.push("更新の記録は、まだありません。");
    }
    out.push("");
  }
}

writeFileSync(join(root, "README.md"), out.join("\n"), "utf8");
console.log(`README.md を作りました: サービス ${services.length} 項目、更新 ${events.length} 件`);
