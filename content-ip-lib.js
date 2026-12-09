/* Grades 4–6 (Intermediate Phase) helpers. Each question is written as [question, right answer, [3 wrong answers], explanation, hint?].
   topicIP() turns them into the app's topic format: notes, practice (pq), test (qs) and chapter-test extras (cq). */
const IP_SPREAD = [2,0,3,1,1,3,0,2,3,1,0,2,0,2,1,3,2,3,1,0];
let ipn = 0;
function ipq(x){ const [q, right, wrong, e, h] = x, pos = IP_SPREAD[(ipn++) % IP_SPREAD.length], o = wrong.slice(); o.splice(pos, 0, right);
  const out = {q, o, a:pos, e}; if(h) out.h = h; return out; }
function topicIP(grade, id, subject, term, strand, title, notes, pq, qs, cq){
  const t = {id, grade, term, subject, strand, title, notes, pq:pq.map(ipq), qs:qs.map(ipq), cq:cq.map(ipq)};
  TOPICS.push(t); TOPIC[id] = t;
  if(typeof G_RAW!=="undefined"){ const g = G_RAW[grade] = G_RAW[grade] || {}; (g[subject] = g[subject] || []).push(...[...qs, ...cq, ...pq].map(([q, right, wrong, e])=>({q, right, wrong, e, topic:id}))); }
}
