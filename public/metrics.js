export function evaluate(qrels, rankings, k) {
  if (!qrels || typeof qrels !== "object" || Array.isArray(qrels)) throw new Error("Qrels must be a JSON object.");
  if (!rankings || typeof rankings !== "object" || Array.isArray(rankings)) throw new Error("Rankings must be a JSON object.");
  if (!Number.isInteger(k) || k < 1 || k > 100) throw new Error("k must be an integer from 1 to 100.");
  const queryIds = Object.keys(rankings);
  if (!queryIds.length) throw new Error("Add at least one ranked query.");
  const rows = queryIds.map(query => {
    const judgments = qrels[query] || {};
    const ranked = rankings[query];
    if (!Array.isArray(ranked)) throw new Error(`Ranking for ${query} must be an array.`);
    const grades = Object.entries(judgments).map(([id, grade]) => {
      const n = Number(grade);
      if (!Number.isFinite(n) || n < 0) throw new Error(`Invalid relevance grade for ${query}/${id}.`);
      return [id, n];
    });
    const relevant = new Set(grades.filter(([, grade]) => grade > 0).map(([id]) => id));
    const top = ranked.slice(0, k);
    const hits = top.filter(id => relevant.has(id)).length;
    const first = ranked.findIndex(id => relevant.has(id));
    const dcg = top.reduce((sum, id, index) => {
      const grade = Number(judgments[id] || 0);
      return sum + (Math.pow(2, grade) - 1) / Math.log2(index + 2);
    }, 0);
    const ideal = grades.map(([, grade]) => grade).sort((a,b)=>b-a).slice(0,k);
    const idcg = ideal.reduce((sum, grade, index)=>sum+(Math.pow(2,grade)-1)/Math.log2(index+2),0);
    return {
      query, precision: hits / k,
      recall: relevant.size ? hits / relevant.size : 0,
      reciprocalRank: first < 0 ? 0 : 1 / (first + 1),
      ndcg: idcg ? dcg / idcg : 0,
      relevantCount: relevant.size, retrievedCount: top.length
    };
  });
  const mean = key => rows.reduce((sum,row)=>sum+row[key],0)/rows.length;
  return {k, rows, average:{precision:mean("precision"),recall:mean("recall"),reciprocalRank:mean("reciprocalRank"),ndcg:mean("ndcg")}};
}
