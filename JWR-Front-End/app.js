const app = document.querySelector('#app');
const visits = CONTENT.visits;
const avatars = [
  ['Imani','Female'],
  ['Sofia','Female'],
  ['Marcus','Male'],
  ['Eli','Male']
];
const key = 'jwr.practice.v1';
const read = () => {try{return JSON.parse(localStorage.getItem(key)) || {};}catch{return {};}};
const originalVisitIds = ['shower-choice','kitchen-safety','private-handoff','running-late','outside-plan'];
function migrateRoster(records){
  for(const employee of Object.values(records)){
    employee.scores ||= {};
    for(const [index,visitId] of originalVisitIds.entries()){
      if(employee.scores[index] && !employee.scores[visitId]) employee.scores[visitId]=employee.scores[index];
      delete employee.scores[index];
    }
  }
  return records;
}
let roster = migrateRoster(read());
let id = null;
try { id = sessionStorage.getItem(key); } catch {}
function saveSession(value){
  try {
    if(value === null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key,value);
  } catch {}
}
let page = 'hub', loginTarget = 'orientation', avatarReturnChapter, filter = 'View all', run, result, clue, hint, message, storageError;
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const btn = (label, action, value='', css='') => `<button type="button" class="${css}" data-go="${action}" data-value="${esc(value)}">${esc(label)}</button>`;
const profile = () => Object.hasOwn(roster,id) ? roster[id] : null;
// Merge changes for independent fictional learners in different tabs.
// A shared production database still needs per-record concurrency controls.
let persisted=new Map(Object.entries(roster).map(([key,value])=>[key,JSON.stringify(value)]));
function save(){
  try {
    const updated=migrateRoster(read());
    for(const [number,person] of Object.entries(roster)){
      if(!updated[number] || persisted.get(number)!==JSON.stringify(person)) updated[number]=person;
    }
    localStorage.setItem(key,JSON.stringify(updated));
    for(const [number,person] of Object.entries(updated)){
      if(!roster[number] || persisted.get(number)===JSON.stringify(roster[number])) roster[number]=person;
      persisted.set(number,JSON.stringify(person));
    }
    storageError=null;
  } catch {
    storageError='Saving is unavailable in this browser. Your practice is temporary. Export results before leaving.';
  }
}
const visitScore = (employee, index) => employee?.scores[visits[index]?.id];
function storeScore(employee, index, latest, date = new Date().toISOString(), source = 'Practice', answers = null){
  const visit = visits[index];
  const old = visitScore(employee,index);
  const attempts = old?.attempts?.slice() ?? (old ? [{date:old.date,score:old.latest,source:'Legacy summary',version:'Unknown'}] : []);
  attempts.push({date,score:latest,source,version:visit.version || '1',answers});
  const best = Math.max(latest, old?.best ?? 0);
  const newest = !old || new Date(date) >= new Date(old.date);
  employee.scores[visit.id] = {latest:newest?latest:old.latest,best,date:newest?date:old.date,passed:best>=4,badge:best===5,attempts};
}
function unlocked(index){
  if(!profile() || !visits[index]) return false;
  return visits[index].pendingReview || index===0 || !!visitScore(profile(),index-1)?.passed || !!visitScore(profile(),index)?.passed;
}
// The standalone build embeds the same photos as data URLs.
const PHOTO_FILES = {};
const photoDescriptions = {
  welcome: 'Imani and Alex share a laugh at the kitchen table.',
  'alex-door': 'Alex greets the caregiver at the front door.',
  'alex-listening': 'Alex listens from an armchair in the living room.',
  'alex-concerned': 'Alex draws back, looking down with hands clasped.',
  'alex-breakfast': 'Alex sits at the kitchen table with toast and a mug.',
  supervisor: 'Taylor Reed, the supervisor, talks with you across the desk.',
  'office-call': 'Taylor listens to a call at the office.',
  training: 'Taylor and Morgan discuss a visit at the office.',
  handoff: 'Morgan listens with a pen and clipboard ready for the handoff.',
  visitor: 'Jamie asks a question at the front door.',
  'gloria-kitchen': 'Gloria is seated at the kitchen table with breakfast and a newspaper.',
  'leon-living': 'Leon listens from the sofa in his living room.',
  'rosa-kitchen': 'Rosa rests a hand on her forehead. A phone and a card are on the table.',
  jordan: 'Jordan sits in a wheelchair at the table with a crossword puzzle.',
  mae: 'Mae speaks beside folded towels near the laundry area.',
  kitchen: 'Water is pooled in front of the sink. Used gloves lie near dishes on the counter.',
  road: 'A road closure is visible through the windshield. A phone rests on the console of the parked car.'
};
function photo(name,css='',alt=''){
  const src=PHOTO_FILES[name] || 'photos/'+name+'.jpg';
  return `<img class="${css}" src="${src}" alt="${esc(alt)}" decoding="async">`;
}
function portrait(index){
  return photo(avatars[index][0].toLowerCase(),'caregiver-photo');
}
function coachName(){
  return `<div class="coach-name">${photo('taylor','face')}<strong>Taylor Reed</strong></div>`;
}
function playerLine(){
  const index=profile()?.avatar;
  if(!avatars[index]) return '';
  return `<span class="player-line">${portrait(index)}<span>Playing as <strong>${esc(avatars[index][0])}</strong></span></span>`;
}
const chapterPhotos = {
  'a-family-company': 'alex-door',
  'family-trust-care': 'alex-breakfast',
  'jwr-care-standards': 'training',
  'prepare-for-the-visit': 'supervisor',
  'communicate-a-delay': 'road',
  'coverage-when-plans-change': 'office-call',
  'permission-and-independence': 'alex-listening',
  'client-asks-to-wait': 'alex-concerned',
  'privacy-at-shift-change': 'visitor',
  'services-and-daily-living': 'alex-breakfast',
  'read-the-service-plan': 'training',
  'respond-outside-the-plan': 'alex-listening',
  'notice-a-kitchen-hazard': 'kitchen',
  'document-the-visit': 'supervisor',
  'close-the-loop': 'handoff'
};
function chapterImage(chapter,scene,active){
  const reply=scene.choices[active.choice];
  if(active.coach) return 'supervisor';
  if(scene.speaker==='Next caregiver') return 'handoff';
  if(scene.speaker==='Taylor Reed'){
    if(chapter.id==='coverage-when-plans-change') return 'office-call';
    if(chapter.id==='a-family-company' && reply?.recommended) return 'alex-door';
    return 'supervisor';
  }
  if(reply && !reply.recommended && ['jwr-care-standards','permission-and-independence'].includes(chapter.id)) return 'alex-concerned';
  if(chapter.id==='a-family-company') return 'alex-door';
  if(['family-trust-care','read-the-service-plan'].includes(chapter.id)) return 'alex-breakfast';
  return 'alex-listening';
}
const visitPhotos = {
  'shower-choice': ['alex-door','alex-listening','alex-breakfast','handoff'],
  'kitchen-safety': ['kitchen','kitchen','kitchen','alex-listening'],
  'private-handoff': ['visitor','visitor','handoff','handoff'],
  'running-late': ['road','road','alex-door','office-call'],
  'outside-plan': ['alex-listening','alex-listening','office-call','alex-breakfast','handoff'],
  'morning-care': ['gloria-kitchen','gloria-kitchen','gloria-kitchen','handoff'],
  'dementia-care': ['leon-living','leon-living','leon-living','office-call'],
  'diabetes-awareness': ['rosa-kitchen','rosa-kitchen','rosa-kitchen','office-call'],
  'mobility-assistance': ['jordan','jordan','jordan','handoff'],
  'bloodborne-pathogens': ['mae','mae','office-call','handoff']
};
const speakerFaces = {
  'Taylor Reed':'taylor', 'Morgan':'morgan', 'Incoming caregiver Morgan':'morgan',
  'Next caregiver':'morgan', 'Relative Jamie':'jamie', Gloria:'gloria', Leon:'leon', Rosa:'rosa'
};
function visitSpeaker(speaker){
  const face=speakerFaces[speaker];
  return `<div class="speaker-name">${face?photo(face,'face'):''}<strong>${esc(speaker)}</strong></div>`;
}
function visitPhotoName(visit){
  if(visit.id==='shower-choice'){
    if(run.step<2 && (run.choice?.good===false || run.state.trust<0)) return 'alex-concerned';
    if(run.step===0 && run.choice?.good) return 'alex-breakfast';
  }
  if(visit.id==='running-late' && run.step<2 && run.choice){
    return run.choice.good?'office-call':'alex-concerned';
  }
  if(visit.id==='kitchen-safety' && run.step===2 && run.choice?.good) return 'alex-breakfast';
  return visitPhotos[visit.id]?.[run.step] || 'alex-listening';
}
// Coordinates are measured on the uncropped 3:2 scene. Text clue buttons stay available below.
const photoClues = {
  'alex-door': [[0,88,66],[2,17,76]],
  'alex-listening': [[0,16,44],[4,90,61]],
  'alex-concerned': [[0,15,53],[4,88,61]],
  'alex-breakfast': [[0,37,79],[1,70,84]],
  'gloria-kitchen': [[0,87,87],[1,51,79]],
  'leon-living': [[0,16,52],[1,84,68]],
  'rosa-kitchen': [[4,38,86],[1,58,86]],
  'visitor': [[2,84,69],[0,15,42]],
  'office-call': [[4,65,45],[3,45,86]],
  handoff: [[3,55,85],[2,15,64]],
  jordan: [[1,16,69],[0,81,60]],
  mae: [[1,21,79],[0,83,72]],
  kitchen: [[1,53,80],[1,19,52]],
  road: [[4,69,84],[3,40,34]]
};
function visitImage(visit,clues){
  const name=visitPhotoName(visit);
  const buttons=(photoClues[name]||[]).map(([index,left,top],i)=>{
    const label=name==='kitchen'?['Spill on the floor','Used gloves by the dishes'][i]:clues[index][0];
    return `<button type="button" class="hot" style="left:${left}%;top:${top}%" data-go="clue" data-value="${index}" aria-label="Inspect ${esc(label)}" title="${esc(label)}">${i+1}</button>`;
  });
  return `<div class="scene photo-scene">${photo(name,'visit-photo',photoDescriptions[name])}${buttons.join('')}</div>`;
}
function saveVisit(){
  const employee=profile();
  const visit=visits[run?.index];
  if(!employee || !visit) return;
  const snapshot={visitId:visit.id,version:visit.version,run,page,result,clue,hint};
  if(run.chapterId) saveOrientationVisit(snapshot);
  else employee.activeVisit=snapshot;
  save();
}
function savedVisit(){
  const saved=profile()?.activeVisit;
  if(!saved?.visitId) return null;
  const index=visits.findIndex(visit=>visit.id===saved?.visitId && visit.version===saved?.version);
  if(index<0 || !['visit','review','quiz'].includes(saved.page)) return null;
  return {...saved,index};
}
function start(index,chapterId){
  if(!chapterId && !unlocked(index)) return;
  run={index,chapterId,step:0,log:[],state:visits[index].id==='shower-choice'?{shower:'pending; no shower given'}:{},choice:null,coach:false};
  page='visit';
  clue=hint=message=null;
  saveVisit();
}
function resumeVisit(){
  const saved=savedVisit();
  if(!saved) return;
  ({page,result,clue,hint}=saved);
  run={...saved.run,index:saved.index};
}
function sceneLine(){
  const s=run.state;
  const step=visits[run.index].steps[run.step];
  const variant=step.branches?.find(branch=>s[branch.key]===branch.value);
  if(variant) return variant.line;
  if(visits[run.index].id==='shower-choice' && run.step===1 && s.trust<0) return 'I still feel rushed. Please tell me what you’re doing before you touch my arm.';
  if(visits[run.index].id==='shower-choice' && run.step===3) return s.record ? 'The record says complete, but Alex says there was no shower. What actually happened?' : 'Alex’s shower is pending. What should I pass along?';
  if(visits[run.index].id==='running-late' && run.step===1 && !s.called) return 'Alex still hasn’t heard from the office. The detour pushes your estimate to 9:30.';
  if(visits[run.index].id==='running-late' && run.step===3 && !s.arrival) return 'The record is missing your actual 9:32 arrival. What will you do before you leave?';
  return visits[run.index].steps[run.step].line;
}
function choose(index){
  const step=visits[run.index].steps[run.step];
  const choice=step.choices[index];
  const line=sceneLine();
  run.before={...run.state};
  Object.assign(run.state,choice.effect);
  const critical=choice.critical || (!choice.good && criticalVisitSteps[visits[run.index].id]?.[run.step]) || null;
  run.log.push({speaker:step.speaker,line,care:step.care,...choice,step:run.step,choice:index,critical});
  if(run.chapterId) registerFlag(run.chapterId,critical);
  run.choice=choice;
  run.coach=false;
  hint=null;
  saveVisit();
}
function next(){
  run.step++;
  run.choice=null;
  run.coach=false;
  clue=hint=message=null;
  if(run.step===visits[run.index].steps.length) page='review';
  saveVisit();
}
function loginForm(){
  return `<div class="profile-entry"><section class="panel"><h2>Open a learner profile</h2><p>Use a made-up name and number, or try the demo learner. Enter the same details to resume in this browser. Anyone on this device can open practice records.</p><form id="login" class="stack"><label>Fictional employee name <input name="name" maxlength="60" required autocomplete="off"></label><label>Fictional employee number <input name="id" inputmode="numeric" maxlength="12" placeholder="1–12 digits, for example 1044" required autocomplete="off"></label><div><button class="primary">Open learner profile</button></div></form><div class="actions">${btn('Try with a demo learner','demo')}</div></section>${photo('training','entry-photo',photoDescriptions.training)}</div>`;
}
function avatarPage(){
  return `<span class="eyebrow">JWR Practice · ${esc(profile().name)}</span><h2>Choose your caregiver</h2><p>Choose who will represent you in the simulation. Taylor Reed will coach you through each visit.</p><div class="row">${['View all','Female','Male'].map(x=>btn(x,'filter',x,x===filter?'primary':'')).join('')}</div><div class="grid section avatar-grid">${avatars.map(([name,gender],i)=> filter==='View all'||filter===gender ? `<button class="avatar" data-go="avatar-set" data-value="${i}">${portrait(i)}<strong>${name}</strong>${gender}</button>`:'').join('')}</div>`;
}
function mapPage(){
  const employee=profile();
  const active=savedVisit();
  const core=visits.filter(visit=>!visit.pendingReview);
  const count=core.filter(visit=>employee.scores[visit.id]?.passed).length;
  const card=(visit,i)=>{
    const score=visitScore(employee,i);
    const ready=unlocked(i);
    return `<article class="card practice-card">${photo(visitPhotos[visit.id]?.[0]||"alex-listening","visit-thumb")}<span class="eyebrow">${visit.pendingReview?'Practice preview':esc(visit.tag)}</span><h3>${esc(visit.title)}</h3><p>${esc(visit.desc)}</p><p class="pill">${score?.passed?'Passed':score?'Needs a retry':ready?'Ready to practice':'Locked'}</p>${score?`<p>Latest ${score.latest*20}% · Best ${score.best*20}%${score.badge?' · Perfect Score ★':''}</p>`:''}<div class="row">${active?.index===i?btn('Resume visit','resume','','primary'):''}${ready?btn(active?.index===i?'Restart visit':score?'Replay visit':'Start visit','start',i,active?.index===i?'':'primary'):'<button disabled>Pass the previous visit</button>'}</div></article>`;
  };
  return `<span class="eyebrow">JWR Practice</span><h2>Practice visits</h2><p>${esc(employee.name)} · ${playerLine()} · ${count} of ${core.length} core visits passed</p><progress value="${count}" max="${core.length}" aria-label="Core visits passed"></progress><div class="grid section">${visits.map((visit,i)=>visit.pendingReview?'':card(visit,i)).join('')}</div>
    <section class="section"><h2>Additional practice previews</h2><p>Pending JWR Review. These optional visits use fictional plans and do not count toward core orientation.</p><div class="grid">${visits.map((visit,i)=>visit.pendingReview?card(visit,i):'').join('')}</div></section>`;
}
function phone(){
  const index=run.step;
  const label=['Call the office with 9:20 estimate','Call the office with 9:30 estimate','Clock in at 9:32 AM','Clock out at 11:00 AM'][index];
  return `<form id="phone" class="stack"><p>This phone is simulated. It makes no real calls.</p>${index<2?'<label><input type="checkbox" name="parked" required> I am safely parked.</label>':`<label>Practice employee number <input name="code" inputmode="numeric" required pattern="[0-9]{1,12}"></label><p>Enter your fictional employee number (${esc(id)}).</p>`}<div><button class="primary">${label}</button></div></form>`;
}
function visitPage(){
  const visit=visits[run.index], step=visit.steps[run.step], choice=run.choice;
  const late=visit.id==='running-late';
  const clues=visit.clues || CONTENT.clues;
  return `${run.chapterId?btn('Back to orientation','orientation-map'):''}<span class="eyebrow">${run.chapterId?'Orientation chapter':`Visit ${run.index+1}`} · Decision ${run.step+1} of ${visit.steps.length}</span><h2>${esc(visit.title)}</h2>${visitIntro(visit)}<div class="layout"><div>${visitImage(visit,clues)}<div class="panel"><span class="eyebrow">${esc(step.room)} · Readable clues</span><div class="row">${clues.map(([name],j)=>btn(name,'clue',j)).join('')}</div>${clue!=null?`<div class="message" id="clue-text" tabindex="-1"><h3>${esc(clues[clue][0])}</h3><p>${clue===0 && visit.servicePlan?.length?visit.servicePlan.map(item=>esc(item)).join(' '):esc(clues[clue][1])}</p>${clue===4&&late&&!choice?phone():''}${clue===3?record():''}</div>`:''}</div></div><section class="card visit-dialogue">${visitSpeaker(step.speaker)}<p class="scene-line">${esc(choice?run.log.at(-1).line:sceneLine())}</p>${message?`<p role="alert">${esc(message)}</p>`:''}${choice?`<div id="response" tabindex="-1" class="message ${choice.good?'success':'warning'}"><strong>What happened</strong><p>${esc(choice.reaction)}</p>${choice.why?`<p>${esc(choice.why)}</p>`:''}${careTags(step.care || visit.care)}${run.log.at(-1).critical?'<p><strong>Safety concern</strong> · '+esc(run.log.at(-1).critical)+(run.chapterId?' Review this with Taylor.':'')+'</p>':''}</div>${!choice.good?`${run.coach?`<div id="coach-text" tabindex="-1" class="message">${coachName()}<p>That’s okay. You’re still training. ${esc(choice.coach || step.hint)}</p></div>${btn('Retry this choice','retry')}`:btn('Ask Taylor for coaching','coach')}`:''} ${btn('Continue','next','','primary')}`:`${playerLine()}<div class="stack">${step.choices.map((c,i)=>btn(c.text,'choose',i)).join('')}</div><div class="actions">${btn('Ask Taylor for a hint','hint')}</div>${hint?`<div id="hint-text" tabindex="-1" class="message">${coachName()}<p>${esc(step.hint)}</p></div>`:''}`}<details><summary>Conversation so far</summary>${history()}</details></section></div>`;
}
function record(){
  return Object.keys(run.state).length?`<ul>${Object.entries(run.state).map(([k,v])=>`<li>${esc(k)}: ${esc(v)}</li>`).join('')}</ul>`:'<p>No outcomes recorded yet.</p>';
}
function history(){
  return run.log.length?`<ol>${run.log.map(entry=>`<li><strong>${esc(entry.speaker)}:</strong> ${esc(entry.line)}<br><strong>You:</strong> ${esc(entry.text)}<br><strong>Result:</strong> ${esc(entry.reaction)}</li>`).join('')}</ol>`:'<p>The conversation has just started.</p>';
}
function review(){
  return `<span class="eyebrow">Visit review</span><h2>${esc(visits[run.index].title)}</h2><section class="panel"><h3>Your choices and their consequences</h3>${history()}<h3>End of visit record</h3>${record()}${careTags(visits[run.index].care)}${policyLinks(visits[run.index].policyRefs)}</section><div class="row">${btn(run.chapterId?'Take chapter quiz':'Take the five-question assessment','quiz','','primary')}${run.chapterId?btn('Back to orientation','orientation-map'):btn('Replay scene','start',run.index)}</div>`;
}
function quiz(){
  return `<span class="eyebrow">JWR Practice</span><h2>${esc(visits[run.index].title)} · ${run.chapterId?'Chapter quiz':'Assessment'}</h2><p>Answer all five questions. ${run.chapterId?'Four correct answers complete this chapter.':visits[run.index].pendingReview?'Four correct answers pass this optional practice assessment.':'Four correct answers unlock the next core visit.'}</p><form id="quiz" class="assessment">${visits[run.index].questions.map((q,i)=>`<fieldset><legend>${i+1}. ${esc(q.text)}</legend>${q.options.map((_,j)=>{const n=(j+i+run.index+1)%q.options.length;return `<label><input required type="radio" name="q${i}" value="${n}"${run.quizDraft?.[i]===n?" checked":""}> ${esc(q.options[n])}</label>`;}).join('')}</fieldset>`).join('')}<button class="primary">${run.chapterId?'Submit chapter quiz':'Submit assessment'}</button></form>`;
}
function scorePage(){
  const index=run.index, stored=visitScore(profile(),index);
  return `<span class="eyebrow">JWR Practice</span><h2>${result.score*20}% · ${result.score>=4?'Passed':'Review and retry'}</h2><p>${result.score}/5 correct · Best ${stored.best*20}%${stored.badge?' · Perfect Score ★':''}</p>${result.missed.length?`<section class="panel"><h3>Review missed answers</h3>${result.missed.map(q=>`<p><strong>${esc(q.text)}</strong><br>Your answer: ${esc(q.given)}<br>Correct answer: ${esc(q.options[q.correct])}<br>${esc(q.explanation)}</p>`).join('')}</section>`:''}<div class="row">${btn('Retake assessment','quiz')}${btn('Replay visit','start',index)}${btn('Practice visits','map','','primary')}</div>`;
}
const status = score => score?.passed?'Passed':score?'Needs a retry':'Not started';
function rows(){
  return Object.values(roster).flatMap(employee=>visits.map((v,i)=>{
    const r=visitScore(employee,i);
    return [employee.name,employee.id,v.title,r?r.latest*20+'%':'',r?r.best*20+'%':'',r?r.date:'',status(r)];
  }));
}
function hr(){
  return `<span class="eyebrow">JWR Practice · Local demo records</span><h2>Staff workspace</h2><p>Review fictional learner records from this browser. Use the production staff system for actual employee data.</p><div class="row actions">${btn('Orientation records and attempts','staff','','primary')}${btn('Quality improvement','cqi')}${btn('Draft content','drafts')}</div><h3 class="section">Practice visit results</h3>${btn('Export results CSV','export','','primary')}<div class="panel table" tabindex="0" aria-label="Scrollable results"><table><thead><tr>${['Name','Number','Scenario','Latest','Best','Date','Status'].map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows().map(row=>`<tr>${row.map((value,i)=>`<td>${i===5&&value?esc(new Date(value).toLocaleDateString()):esc(value)}</td>`).join('')}</tr>`).join('')||'<tr><td colspan="7">No local learners yet.</td></tr>'}</tbody></table></div><section class="panel"><h3>Record a practice score manually</h3><form id="manual" class="stack"><label>Fictional employee name <input name="name" maxlength="60" required></label><label>Fictional employee number <input name="id" required pattern="[0-9]{1,12}" inputmode="numeric"></label><label>Scenario <select name="index">${visits.map((v,i)=>`<option value="${i}">${esc(v.title)}</option>`).join('')}</select></label><label>Correct answers (0–5) <input type="number" name="score" min="0" max="5" required></label><label>Completion date <input type="date" name="date" required></label><div><button class="primary">Save practice result</button></div></form>${message?`<p role="status">${esc(message)}</p>`:''}</section>`;
}
function render(focus='app'){
  const screens={login:loginForm,avatar:avatarPage,map:mapPage,visit:visitPage,review,quiz,score:scorePage,hr,
    ...academyScreens,...orientationScreens,...hubScreens,...learningScreens,...supervisionScreens,...tuesdayScreens};
  if(!Object.hasOwn(screens,page)) page='hub';
  if(staffRoutes.includes(page) && !staffMode) page='staff-entry';
  shell();
  const back=staffMode && !['staff','staff-review'].includes(page)?btn('Staff dashboard','staff'):'';
  app.innerHTML=(storageError?`<p class="message warning" role="alert">${esc(storageError)}</p>`:'')+back+screens[page]();
  const target=document.getElementById(focus)||app;
  target.focus({preventScroll:focus==='app'});
  if(focus==='app') window.scrollTo(0,0);
}
function navigate(target){
  if(!target.startsWith('chapter-')) previewActive=null;
  if(!staffRoutes.includes(target) && staffMode){resetSupervision();staffMode=false;}
  if(staffRoutes.includes(target) && !staffMode) target='staff-entry';
  if(target==='map' && !profile()) loginTarget='map';
  page=target==='map'?(!profile()?'login':profile().avatar==null?'avatar':'map'):target;
  if(target==='map') avatarReturnChapter=null;
  if(target==='orientation' && !profile()) loginTarget='orientation';
  message=null;
}
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-go]');
  if(!button) return;
  const value=button.dataset.value;
  if(!staffMode && ['draft-export','attempt-export','export'].includes(button.dataset.go)) return;
  let focus='app';
  switch(button.dataset.go){
    case 'switch':
      saveSession(null);
      id=null;
      run=result=avatarReturnChapter=null;
      resetOrientationSession();resetTuesday();filter='View all';
      loginTarget='orientation';
      navigate('login');
      break;
    case 'demo':
      resetTuesday();
      id='900001';
      while(roster[id] && roster[id].name!=='Demo Learner') id=String(Number(id)+1);
      roster[id] ||= {id,name:'Demo Learner',scores:{}};
      saveSession(id);
      save();
      if(loginTarget==='orientation') startOrientation();
      else navigate(loginTarget);
      break;
    case 'filter': filter=value;focus='app';break;
    case 'avatar-set':
      profile().avatar=Number(value);
      save();
      if(avatarReturnChapter){
        const chapterId=avatarReturnChapter;
        avatarReturnChapter=null;
        openChapter(chapterId);
      }else navigate('map');
      break;
    case 'start': start(Number(value));break;
    case 'resume': resumeVisit();break;
    case 'clue': clue=Number(value);focus='clue-text';saveVisit();break;
    case 'hint': hint=true;focus='hint-text';saveVisit();break;
    case 'coach': run.coach=true;focus='coach-text';saveVisit();break;
    case 'retry': run.state=run.before;run.choice=null;run.coach=false;saveVisit();break;
    case 'next': next();break;
    case 'choose':
      if(visits[run.index].id==='running-late' && Number(value)===0){clue=4;focus='clue-text';}
      else {choose(Number(value));focus='response';}
      break;
    case 'export':
      downloadCsv('jwr-practice-results.csv',['Name','Number','Scenario','Latest','Best','Date','Status'],rows());
      return;
    default: {
      const action=button.dataset.go;
      const orientationAction=handleOrientationAction(action,value)||handleLearningAction(action,value)||
        handleTuesdayAction(action,value)||(staffMode && handleSupervisionAction(action,value));
      if(typeof orientationAction==='string') focus=orientationAction;
      if(!orientationAction && !handleHubAction(action,value) && !handleAcademyAction(action,value)) navigate(action);
    }
  }
  if(page==='quiz') saveVisit();
  render(focus);
});
document.addEventListener('submit',event=>{
  event.preventDefault();
  const form=event.target, data=new FormData(form);
  // A control named id can shadow HTMLFormElement.id. Read the attribute instead.
  const formId=form.getAttribute('id') || '';
  if(!staffMode && (formId==='manual' || formId==='academy-draft' || formId.startsWith('skill-') || formId.startsWith('staff-'))) return;
  if(formId==='login'||formId==='manual'){
    const employeeId=data.get('id').trim(),name=data.get('name').trim();
    if(!/^[0-9]{1,12}$/.test(employeeId)){
      const input=form.elements.id;
      input.setCustomValidity('Enter 1–12 digits, such as 1044.');
      input.reportValidity();
      input.addEventListener('input',()=>input.setCustomValidity(''),{once:true});
      return;
    }
    const employee=roster[employeeId];
    if(!name || (employee && employee.name.toLowerCase()!==name.toLowerCase())){
      const input=form.elements.name;
      input.setCustomValidity(!name?'Enter a fictional name.':'This number is saved under a different name. Enter that name or use a new number, such as 1044.');
      input.reportValidity();
      input.addEventListener('input',()=>input.setCustomValidity(''),{once:true});
      return;
    }
    roster[employeeId] ||= {id:employeeId,name,scores:{}};
    if(formId==='login'){
      id=employeeId;saveSession(id);resetTuesday();
      if(loginTarget==='orientation') startOrientation();
      else navigate(loginTarget);
    } else {
      storeScore(roster[employeeId],Number(data.get('index')),Number(data.get('score')),data.get('date')+'T12:00:00','Manual entry');
      message='Practice result saved.';
    }
    save();
  } else if(formId==='phone'){
    if(run.step>=2 && data.get('code')!==id){
      const input=form.elements.code;
      input.setCustomValidity('Enter the fictional employee number shown above.');
      input.reportValidity();
      input.addEventListener('input',()=>input.setCustomValidity(''),{once:true});
      return;
    }
    choose(0);render('response');return;
  } else if(formId==='quiz'){
    const questions=visits[run.index].questions;
    if(questions.some((q,i)=>data.get('q'+i)===null||!q.options[Number(data.get('q'+i))])) return;
    delete run.quizDraft;
    const missed=questions.flatMap((q,i)=>{
      const given=Number(data.get('q'+i));
      return given===q.correct?[]:[{...q,given:q.options[given]}];
    });
    result={score:questions.length-missed.length,missed};
    if(run.chapterId){
      completeVisitChapter(result,questions,data);
    }else{
      storeScore(profile(),run.index,result.score,undefined,'Practice',questions.map((q,i)=>Number(data.get('q'+i))));
      if(profile().activeVisit?.visitId===visits[run.index].id) delete profile().activeVisit;
      save();
      page='score';
    }
  } else if(!handleOrientationForm(formId,data) && !handleLearningForm(formId,data)
      && !handleTuesdayForm(formId,data) && !(staffMode && handleSupervisionForm(formId,data))){
    handleAcademyForm(formId,data);
  }
  render();
});
// Save partially answered knowledge checks without recording an attempt.
window.addEventListener('change',event=>{
  const f=event.target, form=f.form?.getAttribute('id');
  if(!f.checked || !/^q[0-9]+$/.test(f.name)) return;
  const i=Number(f.name.slice(1));
  if(form==='quiz' && page==='quiz'){
    (run.quizDraft ||= {})[i]=Number(f.value);
    saveVisit();
  }else if(form==='chapter-quiz' && page==='chapter-quiz' && currentAttempt()){
    (currentAttempt().quizDraft ||= {})[i]=Number(f.value);
    if(!previewActive) save();
  }
});
window.addEventListener('storage',event=>{
  if(event.key!==key || storageError) return;
  roster=migrateRoster(read());
  persisted=new Map(Object.entries(roster).map(([k,v])=>[k,JSON.stringify(v)]));
  if(!profile() && id!==null){id=null;navigate('hub');}
  if(['staff','hr','map','orientation','hub','progress','acknowledge','staff-details'].includes(page)) render();
});
render();
