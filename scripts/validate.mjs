// 更新の記録の点検。build.mjs と add-events.mjs の両方で使う。
export const KINDS = {
  model: "モデル",
  feature: "機能",
  spec: "仕様",
  pricing: "料金",
  end: "提供の終了",
  rename: "改名・統合",
  adoption: "採用",
  other: "その他",
};

const SOURCE_TYPES = ["official", "secondary"];
const DATE = /^\d{4}-\d{2}(-\d{2})?$/;

// 記録は、サービス（service）か、仕組み・考え方の題材（topic）のどちらか 1 つに付く。
// 問題があれば、その説明の配列を返す。なければ空の配列。
export function checkEvent(e, serviceIds, topicIds = new Set()) {
  const where = `更新 ${e?.date ?? "?"} ${e?.product ?? ""}`.trim();
  const errs = [];
  for (const k of ["date", "product", "kind", "summary", "source_url", "source_type"]) {
    if (e?.[k] === undefined || e[k] === "") errs.push(`${where}: ${k} がありません`);
  }
  const hasService = e?.service !== undefined && e.service !== "";
  const hasTopic = e?.topic !== undefined && e.topic !== "";
  if (hasService === hasTopic) errs.push(`${where}: service か topic のどちらか 1 つを書きます`);
  if (errs.length) return errs;
  if (!DATE.test(e.date)) errs.push(`${where}: 日付の形が違います（YYYY-MM-DD か YYYY-MM）`);
  if (e.effective_date && !DATE.test(e.effective_date)) errs.push(`${where}: effective_date の形が違います`);
  if (hasService && !serviceIds.has(e.service)) errs.push(`${where}: サービスがありません: ${e.service}`);
  if (hasTopic && !topicIds.has(e.topic)) errs.push(`${where}: 題材がありません: ${e.topic}`);
  if (!KINDS[e.kind]) errs.push(`${where}: kind が違います: ${e.kind}`);
  if (!SOURCE_TYPES.includes(e.source_type)) errs.push(`${where}: source_type が違います: ${e.source_type}`);
  if (!/^https:\/\//.test(e.source_url)) errs.push(`${where}: source_url は https:// で始めます`);
  return errs;
}

// 同じ更新かどうかを見分ける鍵。
export const eventKey = (e) => [e.date, e.service ?? `topic:${e.topic}`, e.product, e.kind].join("|");

// 新しい順に並べるための鍵。日のない記録（YYYY-MM）は、その月の終わりとして扱う。
export const sortKey = (d) => (d.length === 7 ? `${d}-99` : d);
