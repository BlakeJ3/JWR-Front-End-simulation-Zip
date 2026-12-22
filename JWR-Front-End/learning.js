// Shared Academy shell. All simulations use fictional data.
const glyphs={
  hub:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  play:'M9 7l8 5-8 5z M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
  folder:'M3 20h18V7H11L9 4H3zM3 10h18',
  people:'M16 20v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2 M9 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M16 3c5 0 5 7 0 7 M17 13q5 1 5 7',
  person:'M4 21v-1a7 7 0 0 1 7-7h2a7 7 0 0 1 7 7v1M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  right:'M4 12h16m-7-7 7 7-7 7',
  up:'M6 18 18 6M6 6h12v12',
  progress:'M4 20v-7m5 7V9m6 11v-5m5 5V4',
  lock:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3M12 15v2',
  check:'M4 12l5 5L20 6',
  hat:'M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7',
  star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
  heart:'M12 21 3 12C-3 4 7 0 12 6 17 0 27 4 21 12z',
  calendar:'M3 5h18v16H3zM3 10h18M8 3v4m8-4v4M8 15h2m4 0h2',
  page:'M6 2h8l5 5v15H5V2zM14 2v6h5M9 12h6M9 16h5',
  clock:'M12 6v6l4 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
  search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
  switch:'M3 8h17l-5-5M21 16H4l5 5'
};
function icon(name){
  return `<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${glyphs[name]}"/></svg>`;
}
function command(text,go,symbol,css='',value=''){
  return `<button class="cmd ${css}" type="button" data-go="${go}" data-value="${esc(value)}">${symbol?icon(symbol):''}<span>${esc(text)}</span></button>`;
}
const staffRoutes=['staff','staff-review','hr','staff-details','cqi','drafts'];
let staffMode=false, resourceQuery='';
function shell(){
  const current=staffRoutes.includes(page)||page==='staff-entry'?'staff-entry':
    page==='hub'?'hub':page==='progress'?'progress':
    previewActive||['map','tuesday','score'].includes(page)||(!run?.chapterId && ['visit','quiz','review'].includes(page))?'simulations':
    ['resources','policies','hub-resources','care-guide'].includes(page)?'resources':'orientation-map';
  const links=[['Employee hub','hub','hub'],['Orientation','orientation-map','book'],['Simulations','simulations','play'],['Resources','resources','folder']];
  document.getElementById('navigation').innerHTML=links.map(([name,go,symbol])=>command(name,go,symbol,current===go?'active':'').replace('type="button"',current===go?'type="button" aria-current="page"':'type="button"')).join('');
  const learner=profile();
  document.getElementById('account').innerHTML=command(staffMode?'Exit staff view':'Staff preview',staffMode?'hub':'staff-entry','people','staff-link')+
    (learner?`<details class="profile-menu"><summary><span>${esc(learner.name.trim().slice(0,1).toUpperCase())}</span><b>${esc(learner.name.split(' ')[0])}</b></summary><div>${command('My progress','progress','progress')}${command('Switch learner','switch','switch')}</div></details>`:command('Learner profile','login-hub','person','account-link'));
}
function reflectionList(){
  return ACADEMY.care.map(i=>`<p><strong>${esc(i.title)}</strong> · ${esc(i.reflection)}</p>`).join('');
}
function culturePanel(){
  return `<h3>Johnson with Riley · A family company</h3>
    <p>We are two families coming together as one. Our purpose is to provide consistent, person-centered care with patience, kindness, respect and attention to detail.</p>
    <p><strong>Family</strong> · Treat clients and coworkers with dignity, kindness and compassion.</p>
    <p><strong>Trust</strong> · Be honest, dependable, prepared and accountable.</p>
    <p><strong>Care</strong> · Understand individual client needs and provide thoughtful, person-centered assistance.</p>`;
}
function carePage(){
  return `<div class="page-intro"><span class="eyebrow">JWR Health Services</span><h2>The JWR CARE standard</h2><p>Family, Trust and Care guide who we are. CARE describes how we put those values into practice.</p></div>
    ${careCards()}<section class="panel">${culturePanel()}</section><section class="promise"><h3>The JWR Promise</h3>${esc(ACADEMY.careReview)}</section>
    <div class="row section">${btn('Orientation','orientation-map') + btn('Return to hub','hub')}</div>`;
}
function hubTitle(title,description,category='JWR CARE Academy'){
  return `<div class="page-intro"><span class="eyebrow">${esc(category)}</span><h1>${esc(title)}</h1><p>${esc(description)}</p></div>`;
}
const learningAreas=[
  {title:'Employee orientation',image:'training',go:'orientation-map',status:'Required',symbol:'book',desc:'Get to know JWR, practice your first shift and review your work with Taylor.'},
  {title:'Care simulations',image:'alex-door',go:'simulations',status:'Interactive',symbol:'play',desc:'Explore a client’s home, make choices and see the visit from their perspective.'},
  {title:'Essential caregiver training',image:'mae',go:'hub-open',value:'standard-training',status:'After orientation',symbol:'lock',desc:'Find standard training topics, external courses and the proof HR needs.'},
  {title:'Continuing education',go:'hub-open',value:'development',symbol:'hat',desc:'Revisit a practice scenario or explore proposed refresher topics.'},
  {title:'Professional development',go:'rewards',symbol:'star',desc:'Review learning milestones and preview proposed recognition levels.'},
  {title:'Resource center',go:'resources',symbol:'folder',desc:'Search policy references, forms, learning guides and helpful videos.'}
];
const quickLinks=[['New compliance','page','compliance'],['In-service training','calendar','in-service'],['Policies and forms','folder','forms'],['Helpful videos','play','videos']];
function quickResources(){
  return `<div class="quick-links">${quickLinks.map(([name,symbol,id])=>command(name,'hub-open',symbol,'',id)).join('')}</div>`;
}
function areaCard({title,desc,image,status,symbol,go,value}){
  if(value==='standard-training' && orientationComplete()){symbol='book';status='Resources open';}
  return `<button class="area-card ${image?'feature':'minor'}" type="button" data-go="${go}" data-value="${value||''}">
    ${image?`<span class="area-photo">${photo(image,'area-image')}<span class="badge">${icon(symbol)}${esc(status)}</span></span>`:`<span class="square-icon">${icon(symbol)}</span>`}
    <span class="area-copy"><strong>${esc(title)}${icon('right')}</strong><span>${esc(desc)}</span></span></button>`;
}
function dashboard(){
  const person=profile(),r=orientationRecord();
  const {passed,total}=orientationCounts();
  const complete=orientationComplete(), next=nextRequired();
  const message=complete?'Orientation approved. Your training resources are open.':next?`Next up · ${next.title}`:
    r?.acknowledgedOn?'Your review is waiting for Taylor Reed.':r?.reviews?.at(-1)?.decision==='coaching'?'Review Taylor’s feedback and acknowledge again.':'Complete your acknowledgment and supervisor review.';
  const resume=next && chapterInProgress(next);
  const action=complete?command('Essential training','hub-open','right','gold forward','standard-training'):
    person&&!next?command('View review','acknowledge','right','gold forward'):
    person?command(resume?'Resume chapter':passed?'Continue orientation':'Start orientation','chapter-open','right','gold forward',next.id):
    command('Start orientation','orientation','right','gold forward');
  return `<section class="cover">${photo('welcome','cover-photo',photoDescriptions.welcome)}
    <div class="cover-text"><span class="kicker">${person?'JWR CARE Academy':'Employee learning center'}</span>
    <h1>${person?`Welcome, ${esc(person.name.split(' ')[0])}`:'JWR <em>CARE</em> Academy'}</h1>
    <p>${person?esc(message):'Building better caregivers. Delivering better care.'}</p>
    ${person?`<div class="course-meter"><progress max="${total}" value="${passed}" aria-label="Orientation assessments"></progress><span>${passed} / ${total} passed</span></div>`:''}
    <div class="row">${action}${person?command('My progress','progress','progress','outline'):command('Try a simulation','tuesday-open','play','outline')}</div></div></section>
    ${person&&!complete&&(r?.acknowledgedOn || unreviewedFlags().length)?`<section class="message dashboard-prompt"><span>${r?.acknowledgedOn?'Acknowledgment recorded. ':''}${unreviewedFlags().length?`${unreviewedFlags().length} safety decision(s) need review. `:''}Try the simulated supervisor workflow with Taylor.</span>${btn('Staff preview','staff-entry')}</section>`:''}
    <div class="section-title"><h2>Learning center</h2>${person?command(person.tuesday?.active?'Continue Tuesday visit':'Try Tuesday’s visit','tuesday-open','play','plain'):command('My progress','progress','progress','plain')}</div>
    <div class="areas">${learningAreas.map(areaCard).join('')}</div>
    <div class="section-title"><h2>Updates and resources</h2>${command('CARE guide','care-guide','heart','plain')}</div>${quickResources()}
    <section class="promise"><h3>The JWR Promise</h3>${esc(ACADEMY.careReview)}</section>`;
}
function simulationCenter(){
  const saved=profile()?.tuesday;
  return `${hubTitle('Care simulations','Explore a fictional visit at your own pace. Practice runs are separate from your required orientation.')}
    <div class="sim-grid">
      <section class="card big-visit">${photo('alex-listening','visit-thumb',photoDescriptions['alex-listening'])}<span class="eyebrow">Featured · The Tuesday visit</span>
        <h2>Tuesday with Alex</h2><p>Find eight clues in Alex’s home. Respond to a declined shower, see how your words felt and build a visit note from what happened. Take that experience to Jordan’s visit on Thursday.</p>
        <p class="sub">9 stages · 12-question check</p>${command(saved?.active?'Return to Tuesday':'Start Tuesday visit','tuesday-open','play','primary')}
      </section>
      <section class="card big-visit">${photo('office-call','visit-thumb',photoDescriptions['office-call'])}<span class="eyebrow">Orientation · Module 12 preview</span>
        <h2>Your first shift</h2><p>Take Taylor’s assignment, handle a change of plans and work through a late handoff. Each decision affects what happens next.</p>
        <p class="sub">9 decisions · 5-question check · Unsaved practice</p>${command('Preview first shift','shift-preview','play','primary')}
      </section>
    </div>
    <section class="panel panel-flex"><div><h3>Practice visits</h3><p>Return to the five original JWR scenarios or try five additional previews with a fictional profile.</p></div>
      ${command('Browse 10 visits','map','right','forward')}</section>`;
}
function progressPage(){
  const p=profile();
  if(!p) return loginForm();
  const {passed,total}=orientationCounts(),r=orientationRecord();
  const flags=unreviewedFlags();
  const breakdown=careBreakdown();
  const bestFinal=chapterScore(findChapter('orientation-final')).best;
  const next=nextRequired();
  const recommendation=breakdown.filter(i=>i.total>i.good).sort((a,b)=>a.good/a.total-b.good/b.total)[0];
  const target=recommendation && chapters.find(ch=>chapterScore(ch).latest?.decisions?.some(d=>!d.good && d.care?.includes(recommendation.letter)));
  const rows=chapters.map(ch=>{
    const g=chapterScore(ch);
    const tries=r?.chapters[ch.id]||[];
    return `<tr><td>${ch.moduleId.slice(1)}</td><th scope="row">${esc(ch.title)}</th><td>${g.passed?'Passed':g.latest?'Try again':chapterInProgress(ch)?'In progress':'Pending'}</td><td>${tries.length}</td><td>${g.latest?Math.round(100*g.latest.score/g.latest.total)+'%':'—'}</td><td>${g.passed||g.latest?Math.round(100*g.best)+'%':'—'}</td><td>${isChapterOpen(ch)?btn(chapterInProgress(ch)?'Resume':g.passed?'Replay':'Begin','chapter-open',ch.id):''}</td></tr>`;
  }).join('');
  return `${hubTitle('My progress',p.name+' · Fictional learner '+p.id)}
    <section class="panel panel-flex"><div><span class="eyebrow">Required course</span><h2>JWR Employee Orientation</h2>
    <p>${orientationComplete()?'Approved':r?.acknowledgedOn?'Pending review':next?'Next up · '+esc(next.title):'Acknowledgment needed'} · ${passed} / ${total} passed</p>
    <progress max="${total}" value="${passed}" aria-label="Assessments passed"></progress>
    <p class="sub">Best final score · ${bestFinal===null?'Pending':Math.round(bestFinal*100)+'%'} &nbsp; / &nbsp; No deadline assigned</p></div>
    ${next?btn('Continue orientation','chapter-open',next.id,'primary'):btn('View review','acknowledge','','primary')}</section>
    ${r?.reviews?.at(-1)?.comment?`<div class="message">${coachName()}<p>${esc(r.reviews.at(-1).comment)}</p></div>`:''}
    ${flags.length?`<div class="message warning"><strong>Discuss with Taylor</strong>${bulletList(flags.map(f=>f.description))}</div>`:''}
    <h3 class="section">Your CARE decisions</h3><p class="sub">Recommended responses on your latest submitted chapter attempts. Retries count. Each response can reflect more than one standard.</p>
    <div class="care-grid">${breakdown.map(i=>`<section class="card"><h3>${esc(i.name)}</h3><progress max="${i.total||1}" value="${i.good}" aria-label="${i.name}"></progress><p>${i.total?i.good+' of '+i.total+' recommended':'No decisions yet'}</p></section>`).join('')}</div>
    ${target?`<div class="panel panel-flex"><p><strong>Recommended practice</strong> · ${esc(recommendation.name)}<br>${esc(ACADEMY.care.find(c=>c.letter===recommendation.letter).reflection)}</p>${btn('Revisit '+target.title,'chapter-open',target.id)}</div>`:''}
    <section class="panel"><h3>Assessment history</h3><div class="table" tabindex="0"><table><thead><tr><th>Module</th><th>Chapter</th><th>Status</th><th>Attempts</th><th>Latest</th><th>Best</th><th>Action</th></tr></thead><tbody>${rows}</tbody></table></div></section>
    <section class="panel"><h3>Independent practice</h3><p>${visits.filter((v,i)=>visitScore(p,i)?.passed).length} / ${visits.length} visits passed · ${p.tuesday?.attempts?.length||0} Tuesday assessments</p>
    <div class="row">${btn('Care simulations','simulations') + btn('Milestones and recognition','rewards') + btn('Switch learner','switch')}</div></section>`;
}
function rewardsPage(){
  const {passed}=orientationCounts();
  const perfect=chapters.filter(ch=>chapterScore(ch).best===1).length;
  return `${hubTitle('Professional development','Practice milestones reflect your own work in this preview. JWR will define formal recognition and advancement criteria.')}
    <div class="grid">${[['Chapter passes',passed],['Perfect scores',perfect],['Practice visits passed',visits.filter((v,i)=>visitScore(profile(),i)?.passed).length]].map(([title,count])=>`<article class="card"><span class="eyebrow">${title}</span><h2>${count}</h2></article>`).join('')}</div>
    <section class="panel"><h3>Proposed recognition levels</h3><ol>${['JWR Caregiver','JWR Advanced Caregiver','JWR CARE Excellence','JWR Caregiver Mentor'].map(l=>`<li>${l}</li>`).join('')}</ol>
    <p>These internal designations, incentives and mentorship opportunities await management approval. Certificate tracking is planned. No credentials are issued here.</p>${btn('My progress','progress')}</section>`;
}

function resourceCenter(){
  const q=resourceQuery.toLowerCase();
  const catalog=[
    ...quickLinks.map(([name,symbol,value])=>[name,'hub-open',value,'Resource collection']),
    ['JWR CARE standard and company values','care-guide','','Orientation guide'],
    ['Caregiver Training and Test Record · PDF','hub-open','forms','Downloadable form'],
    ['JWR Employee Orientation','orientation-map','','Course'],
    ...ACADEMY.policies.map(p=>[p.id+' · '+p.title,'policy-open',p.id,p.approvalStatus+' · '+p.category])
  ];
  const found=q?catalog.filter(([name,,,category])=>(name+' '+category).toLowerCase().includes(q)):[];
  return `${hubTitle('JWR Resource Center','Find orientation guides, blank forms and policy references. Check with your supervisor for the approved procedures.')}
    <form id="resource-search" class="row search-form"><input name="search" type="search" aria-label="Search resources" placeholder="Search by name, policy number or topic" maxlength="80" value="${esc(resourceQuery)}"><button class="primary cmd">${icon('search')} Search</button>${q?btn('Clear','resources'):''}</form>
    ${q?`<div class="section"><h3>${found.length} results for “${esc(resourceQuery)}”</h3><div class="stack">${found.map(([name,action,id,category])=>`<button type="button" data-go="${action}" data-value="${esc(id)}">${esc(name)}<br><small class="sub">${esc(category)}</small></button>`).join('')||'<p>Try a shorter search or browse the library below.</p>'}</div></div>`:''}
    <div class="section-title"><h2>Browse resources</h2></div>${quickResources()}
    <section class="panel panel-flex"><div><h3>Policy register</h3><p>Review source status, reference numbers and proposed updates. Drafts are labeled.</p></div>${btn('Browse policy library','policies')}</section>
    <section class="panel panel-flex"><div><h3>JWR CARE guide</h3><p>Our values, reflection questions and promise to every client.</p></div>${btn('Open guide','care-guide')}</section>`;
}
function staffEntry(){
  return `<div class="profile-entry"><section class="panel"><span class="eyebrow">Staff preview</span><h2>Review as Taylor Reed</h2><p>Explore fictional learners, decisions, safety reviews, sign-off and reports in this browser.</p>
    <p class="review-note">This demo is open to anyone on this device. Use fictional details only. Production access requires secure staff sign-in and role permissions.</p>
    <div class="row">${btn('Enter staff preview','staff-enter','','primary')+btn('Employee hub','hub')}</div>
    <hr><h3>Preview a completed course</h3><p>Switch to a separate sample learner with example scores and one safety flag. Review the flag and try signing off. Your current learner’s record stays separate.</p>${btn('Try a sample review','staff-sample')}</section>${photo('supervisor','entry-photo',photoDescriptions.supervisor)}</div>`;
}
const learningScreens={hub:dashboard,home:dashboard,simulations:simulationCenter,progress:progressPage,resources:resourceCenter,rewards:rewardsPage,'care-guide':carePage,'staff-entry':staffEntry};
function handleLearningAction(action,value){
  switch(action){
    case 'staff-sample':
      if(page==='staff-entry') openReviewSample();
      return true;
    case 'staff-enter':
      if(page==='staff-entry'){staffMode=true;navigate('staff');}
      return true;
    case 'login-hub':loginTarget='hub';navigate('login');return true;
    case 'progress':
      if(!profile()){loginTarget='progress';navigate('login');}
      else navigate('progress');
      return true;
    case 'resources':resourceQuery='';navigate('resources');return true;
    default:return false;
  }
}
function handleLearningForm(formId,data){
  if(formId!=='resource-search') return false;
  resourceQuery=String(data.get('search')||'').trim().slice(0,80);
  navigate('resources');
  return true;
}

// Explicit demo only. Never append sample answers to a learner's own record.
function openReviewSample(){
  let number=990001;
  while(Object.hasOwn(roster,String(number))) number++;
  id=String(number);
  const person=roster[id]={name:'Sample Learner '+id,id,sample:true,scores:{},avatar:0};
  const r=orientationRecord(person,true);
  const date=new Date().toISOString();
  for(const ch of chapters){
    const qs=ch.visitId?visits.find(v=>v.id===ch.visitId).questions:ch.questions;
    const answers=qs.map(q=>q.answer??q.correct);
    const missed=ch.type==='final'?qs.findIndex(q=>q.critical):-1;
    if(missed!==-1){
      answers[missed]=(answers[missed]+1)%qs[missed].choices.length;
      r.flags=[{id:'sample-'+id,chapterId:ch.id,date,description:qs[missed].critical}];
    }
    r.chapters[ch.id]=[{version:ch.version,date,score:qs.length-(missed===-1?0:1),total:qs.length,answers,decisions:[],sample:true}];
  }
  r.courseVersion=ORIENTATION_COURSE.version;
  r.acknowledgedOn=date;
  r.acknowledgments=[{date,version:r.courseVersion,sample:true}];
  run=result=avatarReturnChapter=null;
  resetOrientationSession();
  resetTuesday();
  saveSession(id);save();
  staffMode=true;
  navigate('staff');
  handleSupervisionAction('staff-open-record',id);
}

