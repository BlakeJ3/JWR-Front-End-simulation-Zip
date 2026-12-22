const academyDraftKey = 'jwr.academy.drafts.v1';
let selectedPolicy = '', policyFilter = '', expandedEmployee;
let drafts = {policies:[],courses:[]};
try { drafts = JSON.parse(localStorage.getItem(academyDraftKey)) || drafts; } catch {}

function careCards(){
  return `<div class="care-grid">${ACADEMY.care.map(item=>`<article class="card care-card"><span aria-hidden="true">${esc(item.letter)}</span><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p><p class="sub">${esc(item.example)}</p><strong>${esc(item.reflection)}</strong></article>`).join('')}</div>`;
}
function careTags(letters=[]){
  const tags = ACADEMY.care.filter(item=>letters.includes(item.letter));
  return tags.length ? `<div class="row care-tags" aria-label="CARE standards">${tags.map(item=>`<span class="pill">${esc(item.title)}</span>`).join('')}</div>` : '';
}
function policyLinks(ids=[]){
  return ids.length?`<div class="row policy-links"><span>Policy references · Pending review</span>${ids.map(id=>btn(id,'policy-open',id)).join('')}</div>`:'';
}
function visitIntro(visit){
  const client=visit.profile;
  return `${visit.pendingReview?'<p class="review-note">Pending JWR Review · Optional practice</p>':''}${client?`<details class="case-brief"><summary>Client profile and fictional service plan</summary><p><strong>${esc(client.name)}</strong> · ${esc(client.background)}</p><p>${esc(client.preference)} ${esc(client.home)}</p>${bulletList(visit.servicePlan||[])}${policyLinks(visit.policyRefs)}${sourceLinks(visit.sources)}</details>`:''}`;
}
function sourceLinks(sources=[]){
  return sources.length?`<ul class="source-list">${sources.map(item=>`<li><a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.label)} (new tab)</a></li>`).join('')}</ul>`:'';
}
function bulletList(items){
  return `<ul>${items.map(item=>`<li>${esc(item)}</li>`).join('')}</ul>`;
}
function academyRecord(employee=profile(), create=false){
  if(employee && create) employee.academy ||= {lessons:{},acknowledgments:[],finalAttempts:[],skills:{}};
  return employee?.academy;
}
function scoreQuestions(questions, data){
  return questions.map((question, index)=>{
    const answer=data.get('q'+index);
    const number=answer===null || answer===undefined ? -1 : Number(answer);
    return {question,answer:number,correct:number===question.answer};
  });
}
function policyLibrary(){
  const all=staffMode ? [...ACADEMY.policies,...drafts.policies] : ACADEMY.policies;
  const filtered=all.filter(item=>(!policyFilter||(item.status===policyFilter || item.approvalStatus===policyFilter)) && (!selectedPolicy || item.id===selectedPolicy));
  const backlink=savedVisit() && !activeChapter()?btn('Return to visit','resume'):activeChapter()?btn('Return to chapter','chapter-open',activeChapter().id):btn('Resource center','resources');
  return `${backlink}<div class="page-intro"><span class="eyebrow">Content and approvals</span><h2>Policy library</h2><p>Trace orientation topics to their sources and see what JWR still needs to review.</p></div>
    <div class="row filter-row">${['',...ACADEMY.statuses,'Pending JWR Review'].map(item=>btn(item||'All statuses','policy-filter',item,item===policyFilter?'primary':'')).join('')}</div>
    ${selectedPolicy?`<p>${btn('Show all policy records','policy-filter')}</p>`:''}
    <div class="stack">${filtered.length?filtered.map(policy=>`<article class="card"><div class="row"><h3>${esc(policy.id)} · ${esc(policy.title)}</h3><span class="pill">${esc(policy.status)}</span></div><p class="sub">${esc(policy.category)} · ${esc(policy.source)}${policy.sourcePage?` · ${esc(policy.sourcePage)}`:''}</p>${policy.approvalStatus?`<p class="pill">${esc(policy.approvalStatus)}</p>`:''}<p>${esc(policy.review)}</p><details${selectedPolicy?' open':''}><summary>Version, approval and related lessons</summary>
      <dl class="meta"><div><dt>Version</dt><dd>${esc(policy.version||'Unknown')}</dd></div><div><dt>Effective date</dt><dd>${esc(policy.effectiveDate||'Unconfirmed')}</dd></div><div><dt>Revision date</dt><dd>${esc(policy.revisionDate||'Unconfirmed')}</dd></div><div><dt>Approved by</dt><dd>${esc(policy.approvedBy||'Unconfirmed')}</dd></div><div><dt>Review date</dt><dd>${esc(policy.reviewDate||'Unconfirmed')}</dd></div></dl>
      <p>${policy.moduleIds.length?`Related learning: ${esc(policy.moduleIds.map(id=>ACADEMY.stages.find(stage=>stage.id===id)?.title||id).join(', '))}`:'Related learning to be assigned.'}</p></details></article>`).join(''):'<p>No records match this selection.</p>'}</div>
    <section class="panel"><h3>Source gaps and approval questions</h3>${bulletList(ACADEMY.sourceGaps)}<h3>Modernization priorities</h3>${bulletList(ACADEMY.reviewPriorities)}</section>`;
}
function staffDetails(){
  const people=Object.values(roster);
  return `<div class="page-intro"><span class="eyebrow">Staff workspace · Fictional records</span><h2>Orientation records</h2><p>View progress, attempts and the supervisor checklist for each learner on this device.</p><div class="row">${btn('Visit results','hr')}${btn('Export attempt history CSV','attempt-export')}${btn('Quality improvement','cqi')}${btn('Draft content','drafts')}</div></div>
    ${people.length?people.map(employee=>employeeDetails(employee)).join(''):'<p>Open a fictional learner profile to populate staff records.</p>'}`;
}
function employeeDetails(employee){
  const record=academyRecord(employee);
  const {passed,total}=orientationCounts(employee);
  const history=attemptRows([employee]).map(row=>`<tr>${row.slice(2).map(cell=>`<td>${esc(cell)}</td>`).join('')}</tr>`).join('');
  return `<details class="panel"${expandedEmployee===employee.id?' open':''}><summary>${esc(employee.name)} · ${esc(employee.id)} · ${passed}/${total} chapters</summary>
    <p>${orientationComplete(employee)?'Orientation complete · '+esc(orientationRecord(employee).completedOn?.slice(0,10)||''):'Orientation in progress'}</p>
    <ul>${chapters.map(chapter=>{const grade=chapterScore(chapter,employee);return `<li>${esc(chapter.title)} · ${grade.passed?'Passed':grade.latest?'Needs a retry':'Not started'}${grade.latest?` · Latest ${Math.round(100*grade.latest.score/grade.latest.total)}%`:''}</li>`;}).join('')}</ul>
    <p>Orientation acknowledgments · ${orientationRecord(employee)?.acknowledgments?.length ?? 0}<br>Supervisor checklist entries: ${Object.keys(record?.skills||{}).length}</p>
    <div class="table" tabindex="0" aria-label="Assessment attempts"><table><thead><tr>${['Assessment','Date','Score','Source','Version'].map(label=>`<th scope="col">${label}</th>`).join('')}</tr></thead><tbody>${history||'<tr><td colspan="5">No attempts recorded.</td></tr>'}</tbody></table></div>
    <h3 class="section">Supervisor checklist preview</h3>
    <p>Record a fictional observation against one of the proposed skill checklists. Actual qualification requires JWR approval and demonstrated competency.</p>
    ${ACADEMY.skills.map(skill=>`<details><summary>${esc(skill.title)}</summary>${bulletList(skill.items)}</details>`).join('')}
    <form id="skill-${esc(employee.id)}" class="stack"><label>Checklist <select name="skill">${ACADEMY.skills.map(skill=>`<option value="${esc(skill.id)}">${esc(skill.title)}</option>`).join('')}</select></label>
    <label>Demo outcome <select name="outcome"><option value="Observed in demo">Observed in demo</option><option value="Practice again">Practice again</option></select></label>
    <div><button type="submit">Record observation</button></div></form>
    ${Object.entries(record?.skills||{}).map(([id,item])=>`<p>${esc(ACADEMY.skills.find(skill=>skill.id===id)?.title||id)} · ${esc(item.outcome)} · ${esc(item.date.slice(0,10))}</p>`).join('')}</details>`;
}
function attemptRows(people=Object.values(roster)){
  const rows=[];
  for(const employee of people){
    for(const visit of visits){
      const score=employee.scores[visit.id];
      const attempts=score?.attempts || (score?[{date:score.date,score:score.latest,version:'Unknown',source:'Legacy summary'}]:[]);
      for(const attempt of attempts) rows.push([employee.name,employee.id,visit.title,attempt.date,`${attempt.score}/5`,attempt.source,attempt.version]);
    }
    for(const chapter of chapters){
      for(const attempt of orientationRecord(employee)?.chapters[chapter.id]||[]) rows.push([employee.name,employee.id,chapter.title,attempt.date,`${attempt.score}/${attempt.total}`,'Orientation chapter',attempt.version]);
    }
    for(const attempt of employee.tuesday?.attempts||[]) rows.push([employee.name,employee.id,'Tuesday with Alex',attempt.date,`${attempt.score}/${attempt.total}`,'Independent practice',attempt.version]);
    for(const attempt of academyRecord(employee)?.finalAttempts||[]) rows.push([employee.name,employee.id,'Final orientation practice',attempt.date,`${attempt.score}/${attempt.total}`,'Practice',attempt.version]);
  }
  return rows;
}
function downloadCsv(filename, headings, rows){
  const quote=cell=>'"'+String(cell??'').replace(/^[\s]*[=+@-]/,"'$&").replaceAll('"','""')+'"';
  const csv=[headings,...rows].map(row=>row.map(quote).join(',')).join('\r\n');
  const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
  const link=document.createElement('a');
  link.href=url;
  link.download=filename;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),2000);
}
function cqiPage(){
  const cqi=ACADEMY.cqi;
  return `<div class="page-intro"><span class="eyebrow">Staff workspace</span><h2>Continuous quality improvement</h2><p>${esc(cqi.source)} · ${esc(cqi.status)}</p>${btn('Orientation records','staff-details')}</div>
  <div class="care-grid">${cqi.steps.map(step=>`<article class="card"><h3>${esc(step.title)}</h3><p>${esc(step.text)}</p></article>`).join('')}</div>
  <section class="panel"><h3>Activities named in the policy brief</h3>${bulletList(cqi.activities)}</section>
  <section class="panel"><h3>Proposed targets · Pending JWR Review</h3><dl class="target-list">${cqi.targets.map(item=>`<div><dt>${esc(item.measure)}</dt><dd>${esc(item.target)}</dd></div>`).join('')}</dl></section>`;
}
function draftPage(){
  return `<div class="page-intro"><span class="eyebrow">Staff workspace · Local content drafting</span><h2>Draft content</h2><p>Add a proposed policy or training course to this browser’s review lists. Use fictional examples only.</p>${btn('Orientation records','staff-details')}</div>
    <form id="academy-draft" class="panel stack"><label>Content type <select name="kind"><option value="policy">Proposed new policy</option><option value="course">Proposed training course</option></select></label>
      <label>Title <input name="title" maxlength="100" required></label><label>Source or brief description <textarea name="description" maxlength="900" required></textarea></label>
      <div><button type="submit" class="primary">Add local draft</button></div>${message?`<p role="status">${esc(message)}</p>`:''}</form>
    <h3>Policy drafts</h3>${bulletList(drafts.policies.map(item=>item.title))}
    <h3>Course drafts</h3>${bulletList(drafts.courses.map(item=>item.title))}
    <p>${btn('Export drafts CSV','draft-export')}</p>`;
}
const academyScreens={policies:policyLibrary,'staff-details':staffDetails,cqi:cqiPage,drafts:draftPage};
function handleAcademyAction(action,value){
  switch(action){
    case 'policy-open':
      selectedPolicy=value;
      policyFilter='';
      navigate('policies');
      return true;
    case 'policy-filter':
      selectedPolicy='';
      policyFilter=value;
      navigate('policies');
      return true;
    case 'policies':
      selectedPolicy=policyFilter='';
      navigate('policies');
      return true;
    case 'attempt-export':
      downloadCsv('jwr-assessment-attempts.csv',['Name','Employee number','Assessment','Date','Score','Source','Version'],attemptRows());
      return true;
    case 'draft-export':
      downloadCsv('jwr-content-drafts.csv',['Type','ID','Title','Description','Status'],[
        ...drafts.policies.map(item=>['Policy',item.id,item.title,item.review,item.status]),
        ...drafts.courses.map(item=>['Course',item.id,item.title,item.description,item.status])
      ]);
      return true;
    default: return false;
  }
}
function handleAcademyForm(formId,data){
  if(formId.startsWith('skill-')){
    const employee=roster[formId.slice(6)], skill=data.get('skill'), outcome=data.get('outcome');
    if(employee && ACADEMY.skills.some(item=>item.id===skill) && ['Observed in demo','Practice again'].includes(outcome)){
      expandedEmployee=employee.id;
      academyRecord(employee,true).skills[skill]={outcome,date:new Date().toISOString()};
      save();
    }
  }
  if(formId==='academy-draft'){
    const title=String(data.get('title')||'').trim(), description=String(data.get('description')||'').trim();
    if(!title || !description){message='Enter a title and description.';return;}
    const id='draft-'+Date.now().toString(36);
    if(data.get('kind')==='policy'){
      drafts.policies.push({id,title,category:'Local draft',source:'Local staff workspace',status:'Proposed new policy',approvalStatus:'Pending JWR Review',version:'Draft 1',moduleIds:[],review:description});
    }else{
      drafts.courses.push({id,title,description,status:'Pending JWR Review'});
    }
    try{
      localStorage.setItem(academyDraftKey,JSON.stringify(drafts));
      message='Draft added · Pending JWR Review.';
    }catch{
      message='Draft added for this session. Browser storage is unavailable.';
    }
  }
}
