// 更新の記録の点検。build.mjs と add-events.mjs の両方で使う。
export const KINDS = {
  model: "モデル",
  feature: "機能",
  spec: "仕様",
  pricing: "料金",
  end: "提供の終了",
  rename: "改名・統合",
  adoption: "採用",
  rule: "法律・規則",
  ruling: "判断・処分",
  policy: "方針・手引き",
  agreement: "設立・合意",
  research: "研究・技術",
  other: "その他",
};

// 仕組み・考え方の動きの分類。scope は「入るもの」。
export const CATEGORIES = {
  standard: { name: "規格・共通の決まり", scope: "AI どうし、AI と道具をつなぐ決まりと、その採用" },
  regulation: { name: "規制・法律", scope: "法律、当局の手引き、裁判所の判断" },
  safety: { name: "安全", scope: "公的な機関や各社の、安全の枠組みや方針" },
  industry: { name: "業界の取り決め", scope: "団体の設立、標準の寄贈、会社どうしの合意" },
  llm: { name: "LLM の技術と考え方", scope: "モデルの作り方、動き方、性質についての新しい考え方" },
  practice: { name: "使い方の考え方", scope: "LLM をどう使い、どう組み込むかの言葉や進め方" },
};

const SOURCE_TYPES = ["official", "secondary"];
const DATE = /^\d{4}-\d{2}(-\d{2})?$/;
const has = (v) => v !== undefined && v !== "";

// 記録の付け先は、サービス（service）、題材（topic）、分類（category）の 3 つ。
// - サービスの更新: service を書く。仕組み・考え方にも当たるときだけ category を足す。
// - 仕組み・考え方の動き: topic か category を書く。両方書いたときは、category がその記録の分類になる。
// - service と topic は一緒に書かない。
// 問題があれば、その説明の配列を返す。なければ空の配列。
export function checkEvent(e, serviceIds, topicIds = new Set()) {
  const where = `更新 ${e?.date ?? "?"} ${e?.product ?? ""}`.trim();
  const errs = [];
  for (const k of ["date", "product", "kind", "summary", "source_url", "source_type"]) {
    if (!has(e?.[k])) errs.push(`${where}: ${k} がありません`);
  }
  const hasService = has(e?.service);
  const hasTopic = has(e?.topic);
  const hasCategory = has(e?.category);
  if (!hasService && !hasTopic && !hasCategory) errs.push(`${where}: service、topic、category のどれかを書きます`);
  if (hasService && hasTopic) errs.push(`${where}: service と topic は一緒に書きません`);
  if (errs.length) return errs;
  if (!DATE.test(e.date)) errs.push(`${where}: 日付の形が違います（YYYY-MM-DD か YYYY-MM）`);
  if (e.effective_date && !DATE.test(e.effective_date)) errs.push(`${where}: effective_date の形が違います`);
  if (hasService && !serviceIds.has(e.service)) errs.push(`${where}: サービスがありません: ${e.service}`);
  if (hasTopic && !topicIds.has(e.topic)) errs.push(`${where}: 題材がありません: ${e.topic}`);
  if (hasCategory && !CATEGORIES[e.category]) errs.push(`${where}: category が違います: ${e.category}`);
  if (!KINDS[e.kind]) errs.push(`${where}: kind が違います: ${e.kind}`);
  if (!SOURCE_TYPES.includes(e.source_type)) errs.push(`${where}: source_type が違います: ${e.source_type}`);
  if (!/^https:\/\//.test(e.source_url)) errs.push(`${where}: source_url は https:// で始めます`);
  return errs;
}

// 記録の付け先を表す文字。同じ更新かどうかの見分けに使う。
export const anchorOf = (e) => (has(e.service) ? e.service : has(e.topic) ? `topic:${e.topic}` : `category:${e.category}`);

// 同じ更新かどうかを見分ける鍵。
export const eventKey = (e) => [e.date, anchorOf(e), e.product, e.kind].join("|");

// 新しい順に並べるための鍵。日のない記録（YYYY-MM）は、その月の終わりとして扱う。
export const sortKey = (d) => (d.length === 7 ? `${d}-99` : d);
