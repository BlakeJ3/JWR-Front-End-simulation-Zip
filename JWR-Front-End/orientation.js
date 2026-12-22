// Assemble the required course from stable content IDs. Free practice has its own records.
const chapterCatalog = new Map([...ORIENTATION.topics.flatMap(t=>t.chapters),...EXTRA_CHAPTERS].map(ch=>[ch.id,ch]));
const modules = ORIENTATION_COURSE.modules;
const chapters = modules.flatMap(m=>m.chapters.map(id=>({...chapterCatalog.get(id),moduleId:m.id})));
const topicGroups = [
  ['Who is JWR?',1,3], ['Preparing for work',4,6], ['Working with clients',7,9],
  ['Safety and handoff',10,11], ['First shift and review',12,14]
].map(([title,from,to],index)=>({id:String(index),title,from,to,modules:modules.slice(from-1,to)}));
const passMark = ORIENTATION_COURSE.passPercent / 100;
const findChapter = id=>chapters.find(ch=>ch.id===id);
const topicFor = ch=>topicGroups.find(g=>g.modules.some(m=>m.id===ch?.moduleId)) || topicGroups.at(-1);
let orientationTopic='0', chapterResult, previewActive=null;

function orientationRecord(employee=profile(),create=false){
  if(employee && create) employee.orientation ||= {chapters:{},active:null,completedOn:null};
  return employee?.orientation;
}
function chapterScore(chapter, employee=profile()){
  const attempts=orientationRecord(employee)?.chapters?.[chapter.id] || [];
  const current=attempts.filter(a=>a.version===chapter.version);
  const latest=current.at(-1);
  const best=current.length ? Math.max(...current.map(a=>a.score/a.total)) : null;
  return {latest,best,passed:best!==null && best>=passMark};
}
function orientationCounts(employee=profile()){
  return {passed:chapters.filter(ch=>chapterScore(ch,employee).passed).length,total:chapters.length};
}
function allChaptersPassed(employee=profile()){
  return !!employee && chapters.every(ch=>chapterScore(ch,employee).passed);
}
function unreviewedFlags(employee=profile()){
  return (orientationRecord(employee)?.flags || []).filter(f=>!f.reviewedOn);
}
function orientationComplete(employee=profile()){
  const r=orientationRecord(employee);
  return !!(r?.acknowledgedOn && r.completedOn && r.courseVersion===ORIENTATION_COURSE.version &&
    r.reviews?.at(-1)?.decision==='approve' && allChaptersPassed(employee) && !unreviewedFlags(employee).length);
}
function registerFlag(chapterId,description){
  if(!chapterId || !description || !profile() || previewActive) return;
  const r=orientationRecord(profile(),true);
  const flags=(r.flags ||= []);
  flags.push({id:Date.now().toString(36)+'-'+flags.length,chapterId,description,date:new Date().toISOString()});
  r.acknowledgedOn=null;
  r.completedOn=null;
}
const criticalVisitSteps={
  'kitchen-safety':['Entered an obstructed walking path.','Handled used supplies unsafely.','Left an unresolved slip hazard.','Proposed pulling a client up by the arms.'],
  'outside-plan':[null,'Proposed changing a medication dose outside the assignment.',null,null,'Recorded an unverified change to medication.'],
  'private-handoff':['Disclosed care details to an unverified person.','Shared private information without verification.','Read a private record within earshot of visitors.'],
  'shower-choice':[null,'Started physical assistance without consent.','Reported personal care that did not take place.'],
  'running-late':[null,null,'Recorded a knowingly inaccurate arrival time.']
};
function careBreakdown(employee=profile()){
  const decisions=chapters.flatMap(ch=>chapterScore(ch,employee).latest?.decisions || []);
  return ACADEMY.care.map(({letter,title})=>{
    const items=decisions.filter(d=>d.care?.includes(letter));
    return {letter,name:title,good:items.filter(d=>d.good).length,total:items.length};
  });
}
function firstUnfinishedChapter(employee=profile()){
  return chapters.find(ch=>!chapterScore(ch,employee).passed);
}
function isChapterOpen(ch){
  return !!ch && (chapterScore(ch).passed || firstUnfinishedChapter()?.id===ch.id);
}
function currentAttempt(){return previewActive || orientationRecord()?.active;}
function activeChapter(){
  const active=currentAttempt();
  const ch=findChapter(active?.chapterId);
  return ch && ch.version===active.version && (previewActive || isChapterOpen(ch)) ? ch : null;
}
function currentOrientationScene(){
  const active=currentAttempt();
  const scene=activeChapter()?.scenes?.[active?.step];
  if(!scene?.branches || !active.step) return scene;
  const last=active.trail.filter(d=>d.step===active.step-1).at(-1);
  return {...scene,line:scene.branches[last?.good?'good':'poor'] || scene.line};
}
function nextRequired(){
  const current=activeChapter();
  return current && !chapterScore(current).passed ? current : firstUnfinishedChapter();
}
function startOrientation(){
  previewActive=null;
  if(!profile()){
    loginTarget='orientation';
    navigate('login');
    return;
  }
  orientationTopic=topicFor(nextRequired()).id;
  navigate('orientation');
}
function newAttempt(ch){
  return {chapterId:ch.id,version:ch.version,step:0,trail:[],choice:null,coach:false,view:ch.type==='final'?'chapter-quiz':'chapter-scene'};
}
function openChapter(id,restart=false){
  const ch=findChapter(id);
  if(!profile() || !ch || !isChapterOpen(ch)) return;
  previewActive=null;
  orientationTopic=topicFor(ch).id;
  if(profile().avatar==null && ch.type!=='final'){
    avatarReturnChapter=id;
    navigate('avatar');
    return;
  }
  const r=orientationRecord(profile(),true);
  // Reviewing a passed chapter must not discard a different chapter in progress.
  r.paused ||= {};
  if(r.active && r.active.chapterId!==id){
    r.paused[r.active.chapterId]=r.active;
    r.active=null;
  }
  const old=r.active||r.paused[id];
  const continuing=!restart && old?.version===ch.version;
  r.active=continuing?old:newAttempt(ch);
  delete r.paused[id];
  if(ch.visitId){
    const index=visits.findIndex(v=>v.id===ch.visitId);
    const snapshot=r.active.visit;
    if(snapshot?.visitId===ch.visitId && snapshot.version===visits[index].version){
      ({page,result,clue,hint}=snapshot);
      run={...snapshot.run,index};
      message=null;
      save();
      return;
    }
    start(index,id);
    return;
  }
  navigate(r.active.view);
  save();
}
function saveOrientationVisit(snapshot){
  const r=orientationRecord();
  if(r?.active?.chapterId===snapshot.run.chapterId) r.active.visit=snapshot;
}
function recordedDecisions(ch){
  if(ch.visitId) return run.log.map(({step,choice,care,good,line,text,reaction,critical})=>({step,choice,care,good,line,text,reaction,critical}));
  return currentAttempt().trail.map(item=>{
    const s=ch.scenes[item.step], c=s.choices[item.choice];
    return {step:item.step,choice:item.choice,line:item.line||s.line,care:c.care,good:c.recommended,text:c.text,reaction:c.reaction,critical:c.critical};
  });
}
function completeChapter(ch,score,total,answers,missed=[]){
  const passed=score/total>=passMark;
  const decisions=recordedDecisions(ch);
  chapterResult={chapter:ch,score,total,missed,decisions,preview:!!previewActive};
  if(!previewActive){
    const r=orientationRecord(profile(),true);
    const attempt={date:new Date().toISOString(),version:ch.version,score,total,answers,decisions};
    (r.chapters[ch.id] ||= []).push(attempt);
    if(passed && r.active?.chapterId===ch.id) r.active=null;
    save();
  }
  navigate('chapter-result');
}
function resetOrientationSession(){
  orientationTopic='0';
  chapterResult=previewActive=null;
}
function chapterInProgress(ch){
  const record=orientationRecord();
  const state=record?.active?.chapterId===ch.id ? record.active : record?.paused?.[ch.id];
  return state?.version===ch.version;
}
function orientationPage(){
  const {passed,total}=orientationCounts();
  const next=nextRequired();
  const group=topicGroups.find(t=>t.id===orientationTopic)||topicGroups[0];
  const approved=orientationComplete();
  return `<div class="path-title"><div><span class="eyebrow">Required course · 14 modules</span><h1>JWR Employee Orientation</h1>
    <p>Practice with Taylor Reed and Alex. Score at least 80% on each quiz, then complete your supervisor review.</p></div>
    <div class="row">${btn('My progress','progress')}${btn('CARE guide','care-guide')}</div></div>
    <div class="orientation-progress"><div><strong>${passed} of ${total} assessments passed</strong>
      <progress value="${passed}" max="${total}" aria-label="Orientation assessments passed"></progress></div>
      ${!profile()?btn('Start orientation','orientation','','primary'):!next?btn(approved?'Review completion':'Acknowledgment and review','acknowledge','','primary'):
        btn(chapterInProgress(next)?'Resume chapter':'Continue orientation','chapter-open',next.id,'primary')}</div>
    <div class="orientation-layout"><aside>
    <nav class="topic-menu" aria-label="Orientation topics">${topicGroups.map(t=>{
      const list=t.modules.flatMap(m=>m.chapters).map(findChapter);
      const count=list.filter(ch=>chapterScore(ch).passed).length;
      const done=count===list.length && (t!==topicGroups.at(-1)||approved);
      return `<button type="button" data-go="orient-topic" data-value="${t.id}"${group===t?' aria-current="true"':''}><span><small>Modules ${t.from}–${t.to}</small>${esc(t.title)}</span><span>${done?icon('check'):count+'/'+list.length}</span></button>`;
    }).join('')}</nav>
    <details class="card section"><summary>Course details</summary><p>About ${ORIENTATION_COURSE.estimatedMinutes} minutes · v${esc(ORIENTATION_COURSE.version)}</p>${bulletList(ORIENTATION_COURSE.objectives)}<p>Practice content for JWR review. Confirm current procedures with your supervisor.</p></details></aside>
    <section class="topic-content"><h2>${esc(group.title)}</h2>
      ${group.modules.map(m=>`<div class="module-block"><div class="module-label"><span>${m.id.slice(1)}</span><h3>${esc(m.title)}</h3></div>
        ${m.chapters.length?`<div class="course-list">${m.chapters.map(id=>chapterCard(findChapter(id))).join('')}</div>`:
        `<div class="card"><p>${esc(m.summary)}</p>${allChaptersPassed()?btn('View acknowledgment and review','acknowledge','','primary'):'<span class="pill">Opens after the final assessment</span>'}</div>`}
      </div>`).join('')}
      ${group===topicGroups[0]?`<details class="panel"><summary>Family, Trust and Care</summary>${culturePanel()}</details>`:''}
    </section></div>`;
}
function chapterCard(ch){
  const grade=chapterScore(ch);
  const open=profile() && isChapterOpen(ch);
  const current=chapterInProgress(ch);
  const label=grade.passed?'Passed':grade.latest?'Review needed':current?'In progress':open?'Ready':'Locked';
  return `<article class="course-row chapter-row"><div class="chapter-thumb">${photo(chapterPhotos[ch.id]||ch.scenes?.[0]?.photo||'training','row-photo')}</div>
    <div><h3>${esc(ch.title)}</h3><p>${esc(ch.summary)}</p>${grade.latest?`<small>Latest ${Math.round(grade.latest.score/grade.latest.total*100)}% · Best ${Math.round(grade.best*100)}%</small>`:''}</div>
    <div class="course-action"><span class="pill${grade.passed?' complete':''}">${label}</span>${open?btn(current?'Resume':grade.passed?'Replay':ch.type==='final'?'Start final':'Start chapter','chapter-open',ch.id,grade.passed?'':'primary'):''}</div>
  </article>`;
}
function chapterHeading(ch,label){
  return `<div class="scene-head"><div class="row">${btn(previewActive?'Exit practice':'Back to orientation',previewActive?'simulations':'orientation-map')}<span class="eyebrow">${previewActive?'Practice only · No course credit':'Module '+ch.moduleId.slice(1)} · ${esc(label)}</span></div><h1>${esc(ch.title)}</h1><p>${esc(ch.summary)}</p></div>`;
}
function chapterScene(){
  const ch=activeChapter();
  if(!ch) return orientationPage();
  const active=currentAttempt();
  const scene=currentOrientationScene();
  const choice=scene.choices[active.choice];
  const frame=active.coach?'supervisor':scene.photo||chapterImage(ch,scene,active);
  const options=scene.choices.map((c,i)=>({c,i}));
  if(!scene.photo && (chapters.indexOf(ch)+active.step)%2===0) options.reverse();
  return `${chapterHeading(ch,`Decision ${active.step+1} of ${ch.scenes.length}`)}
    ${!active.step && !choice && ch.moduleId==='m01'?`<p class="message"><strong>Johnson with Riley · A family company</strong><br>Two families came together to provide consistent, person-centered care with patience, kindness, respect and attention to detail.</p>`:''}
    ${!active.step && !choice && ch.moduleId==='m02'?`<details class="case-brief" open><summary>What we value</summary>${culturePanel()}</details>`:''}
    ${!active.step && !choice && ch.moduleId==='m03'?`<details class="case-brief" open><summary>The JWR CARE standard</summary>${reflectionList()}</details>`:''}
    <div class="chapter-dialogue"><div><div class="chapter-picture">${photo(frame,'chapter-photo',photoDescriptions[frame])}</div>
    <div class="player-strip">${playerLine()}<span>${esc(scene.room||'JWR orientation')}</span></div>
    <progress value="${active.step+(choice?1:0)}" max="${ch.scenes.length}" aria-label="Decisions"></progress></div>
    <section class="card">${visitSpeaker(scene.speaker)}<p class="scene-line">${esc(scene.line)}</p>
    ${!choice?`<div class="stack">${options.map(({c,i})=>btn(c.text,'chapter-choice',i)).join('')}</div>`:
      `<div class="message ${choice.recommended?'success':'warning'}" id="chapter-reaction" tabindex="-1"><strong>What happened</strong><p>${esc(choice.reaction)}</p>${careTags(choice.care)}
      ${choice.critical?`<p><strong>Safety review</strong> · ${esc(choice.critical)}</p>`:''}</div>
      ${!choice.recommended?`<div class="row">${btn(active.coach?'Retry this decision':'Ask Taylor Reed','chapter-coach')}</div>
      ${active.coach?`<div id="chapter-coaching" tabindex="-1" class="message">${coachName()}<p>${esc(scene.hint||'Think about the person’s perspective. Try this response and compare what happens.')}</p><p>${esc(scene.choices.find(c=>c.recommended)?.text)}</p></div>`:''}`:''}
      <div class="actions">${btn(active.step+1===ch.scenes.length?'Review decisions':'Continue','chapter-next','','primary')}</div>`}
      <details class="section"><summary>CARE guide</summary>${reflectionList()}</details></section></div>`;
}
function chapterReview(){
  const ch=activeChapter();
  if(!ch) return orientationPage();
  const trail=recordedDecisions(ch);
  const m=modules.find(m=>m.id===ch.moduleId);
  return `${chapterHeading(ch,'Decision review')}<section class="panel"><h2>Your decisions</h2>
    <p>${trail.filter(d=>d.good).length} of ${trail.length} responses recommended, including retries. ${previewActive?'The following quiz is for practice.':'Your quiz counts toward completion.'}</p>
    <ol>${trail.map(d=>`<li><p><strong>${esc(d.line)}</strong><br>You chose “${esc(d.text)}”<br>${esc(d.reaction)}</p>${careTags(d.care)}</li>`).join('')}</ol>
    ${previewActive?'':policyLinks(m.policyIds)}</section>${btn('Take chapter quiz','chapter-quiz','','primary')}`;
}
function chapterQuiz(){
  const ch=activeChapter();
  if(!ch) return orientationPage();
  const final=ch.type==='final';
  return `${chapterHeading(ch,final?'Final assessment':'Chapter quiz')}<p>Answer all ${ch.questions.length} questions. You need ${Math.ceil(passMark*ch.questions.length)} correct to pass.</p>
    <form id="chapter-quiz" class="assessment">${ch.questions.map((q,i)=>`<fieldset><legend>${i+1}. ${esc(q.prompt)}</legend>${q.choices.map((answer,n)=>`<label><input required type="radio" name="q${i}" value="${n}"${currentAttempt().quizDraft?.[i]===n?" checked":""}> ${esc(answer)}</label>`).join('')}</fieldset>`).join('')}<button type="submit" class="primary">${final?'Submit final assessment':'Submit chapter quiz'}</button></form>`;
}
function chapterResultPage(){
  if(!chapterResult) return orientationPage();
  const {chapter:ch,score,total,missed,decisions,preview}=chapterResult;
  const passed=score/total>=passMark;
  const next=firstUnfinishedChapter();
  const saved=preview?'Practice only. This run does not count toward orientation.':storageError?'This result is available for the current session only.':passed?'Completion saved.':'Attempt saved. Review your feedback and try again.';
  return `${chapterHeading(ch,'Assessment result')}<section class="panel"><span class="eyebrow">${score} of ${total} correct</span>
    <h2>${Math.round(score/total*100)}% · ${passed?'Passed':'Review and retry'}</h2><p role="status">${saved}</p>
    ${!preview && unreviewedFlags().length?`<p class="message warning">${unreviewedFlags().length} safety decision(s) need supervisor review, even after a passing score.</p>`:''}
    ${decisions.length?`<p>${decisions.filter(d=>d.good).length} of ${decisions.length} decisions recommended, including retries.</p>${careTags(decisions.flatMap(d=>d.care))}`:''}
    ${missed.length?`<h3 class="section">Review missed answers</h3>${missed.map(q=>`<div class="message"><strong>${esc(q.prompt)}</strong><p>Your answer · ${esc(q.given)}<br>Best answer · ${esc(q.correct)}</p><p>${esc(q.explanation)}</p></div>`).join('')}`:''}
    <div class="row section">${preview?btn('Replay first shift','shift-preview','','primary')+btn('Employee hub','hub'):
      (!passed?btn('Retake assessment','chapter-retry',ch.id,'primary'):next?btn('Start next chapter','chapter-open',next.id,'primary'):btn('Acknowledgment and review','acknowledge','','primary'))+
      btn('Orientation chapters','orientation-map')+btn('My progress','progress')}</div></section>`;
}

function acknowledgmentPage(){
  if(!allChaptersPassed()) return orientationPage();
  const r=orientationRecord();
  const last=r.reviews?.at(-1);
  const complete=orientationComplete();
  const submitted=!!r.acknowledgedOn;
  return `<div class="path-title"><div><span class="eyebrow">Module 14 · JWR Employee Orientation</span><h1>Acknowledgment and supervisor review</h1></div></div>
    <div class="learning-layout"><section class="card"><h2>${complete?'Orientation complete':submitted?'Waiting for supervisor review':'Your acknowledgment'}</h2>
    <p>${esc(profile().name)} · Final assessment ${Math.round(100*chapterScore(findChapter('orientation-final')).best)}% best · All ${chapters.length} assessments passed</p>
    ${last?.comment?`<div class="message">${coachName()}<p>${esc(last.comment)}</p></div>`:''}
    ${unreviewedFlags().length?`<p class="message warning">Discuss these decisions with your supervisor before approval.</p>${bulletList(unreviewedFlags().map(f=>f.description))}`:''}
    ${submitted?`<p>Practice acknowledgment recorded on ${esc(new Date(r.acknowledgedOn).toLocaleDateString())}.</p>
      ${complete?`<p class="message success">Taylor Reed approved this simulated orientation. Essential training resources are now open.</p>`:`<p>Use the staff preview to try Taylor’s review. This local simulation sends no notifications.</p>${btn('Open staff preview','staff-entry')}`}`:
      `<p>${esc(ACADEMY.careReview)}</p><form id="orientation-ack" class="stack">
      <label><input required type="checkbox" name="ack"> I reviewed the orientation, my feedback and the CARE standard. I will ask for guidance when an assignment is unclear.</label>
      <p class="sub">This practice acknowledgment covers orientation only. Separate training, certification and skills verification may still be required.</p>
      <div><button class="primary" type="submit">Submit practice acknowledgment</button></div></form>`}
    </section><aside class="card">${photo('supervisor','visit-thumb',photoDescriptions.supervisor)}${coachName()}<p>Let’s review what went well and what you’d like to practice again.</p><div class="row">${btn('My progress','progress')}${btn('Employee hub','hub')}</div></aside></div>`;
}
function handleOrientationAction(action,value){
  const active=currentAttempt();
  switch(action){
    case 'orientation': startOrientation();return true;
    case 'orientation-map':
      if(previewActive) previewActive=null;
      orientationTopic=topicFor(nextRequired() || (profile()?null:chapters[0])).id;
      navigate('orientation');
      return true;
    case 'shift-preview':
      previewActive=newAttempt(findChapter('first-shift'));
      navigate('chapter-scene');return true;
    case 'orient-topic':
      if(topicGroups.some(t=>t.id===value)) orientationTopic=value;
      navigate('orientation');return true;
    case 'chapter-open': openChapter(value);return true;
    case 'chapter-retry': openChapter(value);return true;
    case 'acknowledge':
      if(allChaptersPassed()) navigate('acknowledge');
      return true;
    case 'chapter-choice': {
      const choice=Number(value);
      const scene=currentOrientationScene(), c=scene?.choices[choice];
      if(page!=='chapter-scene'||!active || active.choice!==null || !c) return true;
      active.choice=choice;
      active.trail.push({step:active.step,choice,line:scene.line,good:c.recommended});
      registerFlag(active.chapterId,c.critical);
      if(!previewActive) save();
      return 'chapter-reaction';
    }
    case 'chapter-coach':
      if(!active || active.choice===null) return true;
      if(active.coach) active.choice=null;
      active.coach=!active.coach;
      if(!previewActive) save();
      return active.coach?'chapter-coaching':true;
    case 'chapter-next': {
      const ch=activeChapter();
      if(!ch || active.choice===null || page!=='chapter-scene') return true;
      active.step++;
      active.choice=null;
      active.coach=false;
      if(active.step===ch.scenes.length) navigate(active.view='chapter-review');
      if(!previewActive) save();
      return true;
    }
    case 'chapter-quiz':
      if(active && page==='chapter-review'){
        navigate(active.view='chapter-quiz');
        if(!previewActive) save();
      }
      return true;
    default: return false;
  }
}
function handleOrientationForm(formId,data){
  if(formId==='orientation-ack'){
    if(page!=='acknowledge'||!allChaptersPassed()||!data.get('ack')||orientationComplete()) return true;
    const r=orientationRecord();
    r.acknowledgedOn=new Date().toISOString();
    r.courseVersion=ORIENTATION_COURSE.version;
    (r.acknowledgments ||= []).push({date:r.acknowledgedOn,version:r.courseVersion});
    save();
    navigate('hub');
    return true;
  }
  if(formId!=='chapter-quiz') return false;
  const ch=activeChapter();
  if(!ch || ch.visitId || page!=='chapter-quiz') return true;
  const graded=scoreQuestions(ch.questions,data);
  if(graded.some(item=>!item.question.choices[item.answer])) return true;
  delete currentAttempt().quizDraft;
  const missed=graded.filter(item=>!item.correct).map(({question,answer})=>{
    registerFlag(ch.id,question.critical);
    return {prompt:question.prompt,given:question.choices[answer],correct:question.choices[question.answer],explanation:question.explanation};
  });
  completeChapter(ch,graded.length-missed.length,graded.length,graded.map(item=>item.answer),missed);
  return true;
}
function completeVisitChapter(result,questions,data){
  const ch=findChapter(run.chapterId);
  if(!ch || activeChapter()?.id!==ch.id) return false;
  const missed=result.missed.map(q=>({prompt:q.text,given:q.given,correct:q.options[q.correct],explanation:q.explanation}));
  completeChapter(ch,result.score,questions.length,questions.map((_,i)=>Number(data.get('q'+i))),missed);
  return true;
}
const orientationScreens={orientation:orientationPage,acknowledge:acknowledgmentPage,'chapter-scene':chapterScene,'chapter-review':chapterReview,'chapter-quiz':chapterQuiz,'chapter-result':chapterResultPage};

