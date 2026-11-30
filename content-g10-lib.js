/* Grade 10 helpers. Each question is written as [question, right answer, [3 wrong answers], explanation, hint?].
   topic10() turns them into the app's topic format and keeps a copy for the Grade 10 timed tests (tests-g10.js). */
const G10_SPREAD = [1,3,0,2,2,0,3,1,0,2,3,1,3,1,2,0,1,0,2,3];
let g10n = 0;
const G10_RAW = {};
function g10q(x){ const [q, right, wrong, e, h] = x, pos = G10_SPREAD[(g10n++) % G10_SPREAD.length], o = wrong.slice(); o.splice(pos, 0, right);
  const out = {q, o, a:pos, e}; if(h) out.h = h; return out; }
function topic10(id, subject, term, strand, title, notes, pq, qs, cq){
  const t = {id, grade:10, term, subject, strand, title, notes, pq:pq.map(g10q), qs:qs.map(g10q), cq:cq.map(g10q)};
  TOPICS.push(t); TOPIC[id] = t;
  (G10_RAW[subject] = G10_RAW[subject] || []).push(...[...qs, ...cq, ...pq].map(([q, right, wrong, e])=>({q, right, wrong, e, topic:id})));
}
