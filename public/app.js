import { evaluate } from "./metrics.js";

const $ = id => document.getElementById(id);
const sampleQrels = {"q1":{"d1":3,"d2":2,"d3":1},"q2":{"d4":2,"d5":1}};
const sampleRanks = {"q1":["d2","d9","d1","d3"],"q2":["d5","d4","d8"]};

function cell(value){return (value*100).toFixed(1)+"%";}
function render(result){
  const rows=result.rows.map(row=>`<tr><td>${escapeHtml(row.query)}</td><td>${cell(row.precision)}</td><td>${cell(row.recall)}</td><td>${cell(row.reciprocalRank)}</td><td>${cell(row.ndcg)}</td><td>${row.relevantCount}</td></tr>`).join("");
  const a=result.average;
  $("output").innerHTML=`<div class="table-wrap"><table><thead><tr><th>Query</th><th>P@${result.k}</th><th>R@${result.k}</th><th>RR</th><th>nDCG@${result.k}</th><th>Relevant</th></tr></thead><tbody>${rows}<tr class="average"><td>Macro average</td><td>${cell(a.precision)}</td><td>${cell(a.recall)}</td><td>${cell(a.reciprocalRank)}</td><td>${cell(a.ndcg)}</td><td>—</td></tr></tbody></table></div>`;
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
$("run").addEventListener("click",()=>{
  try{
    const qrels=JSON.parse($("qrels").value), rankings=JSON.parse($("rankings").value);
    const result=evaluate(qrels,rankings,Number($("k").value));
    render(result); $("status").textContent=`${result.rows.length} queries evaluated`;
  }catch(error){$("output").innerHTML=`<p class="error">${escapeHtml(error.message)}</p>`;$("status").textContent="Input error";}
});
$("reset").addEventListener("click",()=>{
  $("qrels").value=JSON.stringify(sampleQrels,null,2);$("rankings").value=JSON.stringify(sampleRanks,null,2);$("k").value=3;
  $("output").innerHTML='<p class="muted">Example restored. Run an evaluation to see scores.</p>';$("status").textContent="Ready";
});
