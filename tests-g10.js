/* Grade 10 timed tests: for each subject and term, the term's questions are split into multiple-choice tests of about 25 questions (30 minutes).
   Built from the Grade 10 topic questions (content-g10-*.js). */
(function(){
  const SUBJ_SHORT = {math:"Maths", mlit:"Maths Literacy", phys:"Physical Sciences", lifesci:"Life Sciences", eng:"English", afr:"Afrikaans",
    acc:"Accounting", bus:"Business Studies", econ:"Economics", his:"History", geo:"Geography", lo:"Life Orientation"};
  Object.entries(G10_RAW).forEach(([subject, items], si)=>{
    [1,2,3,4].forEach(term=>{
      const pool = items.filter(x=>TOPIC[x.topic] && TOPIC[x.topic].term===term); if(pool.length < 10) return;
      const n = Math.max(1, Math.round(pool.length/25)), topics = [...new Set(pool.map(x=>TOPIC[x.topic].title))];
      for(let t=0;t<n;t++){
        const mine = pool.filter((_,i)=>i%n===t);
        defineTest(`g10-${subject}-t${term}-${t+1}`, {grade:10, subject, kind:"mc", minutes:30,
          title:`${SUBJ_SHORT[subject]||subject} Term ${term} Test ${t+1} · Multiple choice`,
          intro:MC_INTRO(`Grade 10 ${SUBJ_SHORT[subject]||subject} Term ${term}: ${topics.join(", ")}`), mc:placeMC(mine, si*3 + term*5 + t*7)});
      }
    });
  });
})();
