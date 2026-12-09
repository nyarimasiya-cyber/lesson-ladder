/* Timed tests for Grades 4–6 and 10–12: for each subject and term, the term's questions are split into multiple-choice tests
   of about 25 questions (30 minutes). Built from the topic questions in the content files. Grades 8–9 have their own 40-question sets. */
(function(){
  const SUBJ_SHORT = {math:"Maths", mlit:"Maths Literacy", phys:"Physical Sciences", lifesci:"Life Sciences", eng:"English", afr:"Afrikaans",
    acc:"Accounting", bus:"Business Studies", econ:"Economics", his:"History", geo:"Geography", lo:"Life Orientation",
    nst:"Natural Sciences and Technology", lifeskills:"Life Skills"};
  Object.entries(G_RAW).forEach(([grade, subs])=>{
    grade = +grade; if(grade===8 || grade===9) return;
    Object.entries(subs).forEach(([subject, items], si)=>{
      const name = SUBJ_SHORT[subject]||subject;
      [1,2,3,4].forEach(term=>{
        const pool = items.filter(x=>TOPIC[x.topic] && TOPIC[x.topic].term===term); if(pool.length < 10) return;
        const n = Math.max(1, Math.round(pool.length/(grade<=3?15:25))), topics = [...new Set(pool.map(x=>TOPIC[x.topic].title))];
        for(let t=0;t<n;t++){
          const mine = pool.filter((_,i)=>i%n===t);
          defineTest(`g${grade}-${subject}-t${term}-${t+1}`, {grade, subject, kind:"mc", minutes:grade<=3?20:30,
            title:`${name} Term ${term} Test ${t+1} · Multiple choice`,
            intro:MC_INTRO(`Grade ${grade} ${name} Term ${term}: ${topics.join(", ")}`), mc:placeMC(mine, si*3 + term*5 + t*7 + grade)});
        }
      });
    });
  });
})();
