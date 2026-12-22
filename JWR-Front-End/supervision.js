// Local preview only. The staff switch is a role demonstration, never authentication.
const {supervisionScreens, handleSupervisionAction, handleSupervisionForm, resetSupervision} = (() => {
  const supervisor = 'Taylor Reed';
  const filters = {all:'All learners', incomplete:'Incomplete', safety:'Safety review', ready:'Ready for sign-off', complete:'Approved'};
  let selectedId, query = '', filter = 'all', notice = '';

  function resetSupervision(){
    selectedId = null;
    query = notice = '';
    filter = 'all';
  }
  const selected = () => Object.hasOwn(roster, selectedId) ? roster[selectedId] : null;
  const when = date => date ? new Date(date).toLocaleString('en-US',{dateStyle:'medium',timeStyle:'short'}) : '—';
  const percent = ratio => ratio == null ? '—' : Math.round(100 * ratio) + '%';
  const score = attempt => percent(attempt ? attempt.score / attempt.total : null);
  const chapterName = chapterId => findChapter(chapterId)?.title || chapterId;
  const finalGrade = employee => chapterScore(findChapter('orientation-final'), employee);
  const attempts = (employee, chapter) => orientationRecord(employee)?.chapters?.[chapter.id] || [];
  const canDecide = employee => allChaptersPassed(employee) && orientationRecord(employee)?.acknowledgedOn &&
    !orientationComplete(employee) && !unreviewedFlags(employee).length;

  function statusOf(employee){
    const record = orientationRecord(employee);
    if(unreviewedFlags(employee).length) return 'safety';
    if(orientationComplete(employee)) return 'complete';
    if(canDecide(employee)) return 'ready';
    if(record?.reviews?.at(-1)?.decision === 'coaching' && !record.acknowledgedOn) return 'coaching';
    if(allChaptersPassed(employee)) return 'acknowledgment';
    return record?.active || Object.keys(record?.chapters || {}).length ? 'progress' : 'new';
  }
  const labels = {...filters, coaching:'Coaching assigned', acknowledgment:'Awaiting acknowledgment', progress:'In progress', new:'Not started'};
  const statusPill = status => `<span class="pill sv-${status}">${esc(labels[status])}</span>`;
  const matches = (employee, key) => key === 'all' || (key === 'incomplete' ? !orientationComplete(employee) : statusOf(employee) === key);
  function filtered(){
    const order = ['safety','ready','coaching','acknowledgment','progress','new','complete'];
    return Object.values(roster).filter(person => matches(person,filter) &&
      (person.name.toLowerCase().includes(query.toLowerCase()) || person.id.includes(query)))
      .sort((a,b) => order.indexOf(statusOf(a))-order.indexOf(statusOf(b)) || a.name.localeCompare(b.name));
  }

  function learnerRow(employee){
    const {passed,total} = orientationCounts(employee);
    const flags = unreviewedFlags(employee).length;
    const grade = finalGrade(employee);
    return `<tr>
      <th scope="row">${esc(employee.name)}<small>ID ${esc(employee.id)}</small></th>
      <td>${statusPill(statusOf(employee))}</td>
      <td>${passed} / ${total}<progress max="${total}" value="${passed}" aria-label="Chapters passed"></progress></td>
      <td>${percent(grade.best)}</td>
      <td>${flags ? `<strong>${flags} open</strong>` : 'None open'}</td>
      <td><button type="button" data-go="staff-open-record" data-value="${esc(employee.id)}" aria-label="View record for ${esc(employee.name)}">View record</button></td>
    </tr>`;
  }
  function dashboard(){
    const all = Object.values(roster), shown = filtered();
    return `<div class="sv">
      <div class="sv-top"><div><span class="eyebrow">Staff preview · JWR Employee Orientation</span>
        <h1>Supervisor dashboard</h1>
        <p class="sub">Fictional records in this browser only. Use the filters to find a learner who needs review.</p></div>
        ${btn('Employee hub','hub')}</div>
      <div class="sv-filters" role="group" aria-label="Filter learners by progress">${Object.entries(filters).map(([key,label]) =>
        `<button type="button" data-go="staff-filter" data-value="${key}" aria-pressed="${key===filter}"><strong>${all.filter(person => matches(person,key)).length}</strong>${label}</button>`).join('')}</div>
      <section class="card">
        <form class="sv-search" id="staff-search" role="search">
          <label>Find a learner<input type="search" name="query" value="${esc(query)}" placeholder="Name or fictional ID" maxlength="60"></label>
          <button type="submit" class="primary">Search</button>${query || filter!=='all' ? btn('Clear filters','staff-reset') : ''}
        </form>
        <div class="sv-top"><p role="status"><strong>${esc(filters[filter])}</strong> · Showing ${shown.length} of ${all.length}</p>
          ${shown.length?`<div class="row">${btn('Export listed learners CSV','staff-roster-csv')}${btn('Export listed attempts CSV','staff-attempts-csv')}</div>`:''}</div>
        ${shown.length ? `<div class="table" tabindex="0" role="region" aria-label="Learner records"><table>
          <thead><tr>${['Learner','Status','Chapters','Best final','Safety flags','Review'].map(label=>`<th scope="col">${label}</th>`).join('')}</tr></thead>
          <tbody>${shown.map(learnerRow).join('')}</tbody></table></div>` :
          all.length ? '<p>No matches. Change the name or clear the filters.</p>' :
            '<p>Open a fictional learner profile in the employee hub to begin.</p>'}
      </section>
      <h3 class="section">More staff tools</h3>
      <div class="row">${btn('Practice scores','hr')}${btn('Observation checklists','staff-details')}${btn('Quality improvement','cqi')}${btn('Draft content','drafts')}</div>
    </div>`;
  }

  // A changing token prevents a form rendered for one revision from approving another.
  function snapshot(employee){
    const record = orientationRecord(employee);
    const latest = chapters.flatMap(chapter => attempts(employee,chapter).map(item=>item.date)).sort().at(-1);
    return encodeURIComponent(JSON.stringify([employee.id, record?.acknowledgedOn, latest,
      record?.reviews?.length, unreviewedFlags(employee).map(item=>item.id)]));
  }
  const marker = employee => `<input type="hidden" name="snapshot" value="${esc(snapshot(employee))}">`;
  function safetySection(employee){
    const open = unreviewedFlags(employee);
    const resolved = (orientationRecord(employee)?.flags || []).filter(flag=>flag.reviewedOn);
    const describe = flag => `<strong>${esc(chapterName(flag.chapterId))}</strong> · ${esc(when(flag.date))}<p>${esc(flag.description)}</p>`;
    return `<section class="card">
      <h3>Safety review · ${open.length} open</h3>
      ${open.length ? `<p>Discuss each decision and a safer response with the learner. Passing a quiz or retrying a decision leaves the flag open.</p>
        <form class="stack" id="staff-safety">${marker(employee)}
          ${open.map((flag,i)=>`<div class="sv-flag">${describe(flag)}
            <label><input type="checkbox" name="check${i}" required> I reviewed this decision and a safer response.</label></div>`).join('')}
          <div><button type="submit" class="primary">Record safety review</button></div>
        </form>` : '<p>No safety decisions are waiting for review.</p>'}
      ${resolved.length ? `<details><summary>Reviewed safety events (${resolved.length})</summary>
        ${resolved.map(flag=>`<div class="sv-line">${describe(flag)}<small>Reviewed by ${esc(flag.reviewedBy)} · ${esc(when(flag.reviewedOn))}</small></div>`).join('')}</details>` : ''}
    </section>`;
  }
  function decisionSection(employee){
    const record = orientationRecord(employee);
    const approved = orientationComplete(employee);
    const pending = !allChaptersPassed(employee) ? 'Waiting for all chapter quizzes and the final assessment to be passed.' :
      !record?.acknowledgedOn ? 'Waiting for the learner to submit their acknowledgment in module 14.' :
      'Review the open safety flags before signing off.';
    return `<section class="card sv-sign">
      ${coachName()}<h3>Supervisor decision</h3>
      <p>Employee acknowledgment<br><strong>${record?.acknowledgedOn ? esc(when(record.acknowledgedOn)) : 'Pending'}</strong></p>
      ${approved ? `<p class="message success">Orientation approved · ${esc(when(record.completedOn))}</p>` :
        canDecide(employee) ? `<form id="staff-decision" class="stack">${marker(employee)}
          <label>Action<select name="decision" required>
            <option value="">Choose a decision</option>
            <option value="approve">Approve orientation</option>
            <option value="coaching">Return for coaching</option>
          </select></label>
          <label>Feedback for the learner<textarea name="comment" maxlength="400" placeholder="Use fictional examples only."></textarea></label>
          <small>Coaching requires feedback and a new employee acknowledgment.</small>
          <label><input type="checkbox" name="confirmed" required> I reviewed the results and safety history.</label>
          <div><button class="primary" type="submit">Save decision</button></div>
        </form>` : `<p class="message">${pending}</p>`}
      <p class="sub">This simulated sign-off covers orientation only. Separate skills checks and certifications still apply.</p>
      ${record?.reviews?.length ? `<h3>Review history</h3>${[...record.reviews].reverse().map(entry=>`
        <div class="sv-line"><strong>${entry.decision==='approve'?'Approved':'Returned for coaching'}</strong>
        <small>${esc(entry.supervisor)} · ${esc(when(entry.date))}</small>
        ${entry.comment ? `<p>${esc(entry.comment)}</p>` : ''}</div>`).join('')}` : ''}
    </section>`;
  }

  function assessmentDetails(chapter, attempt, index){
    const current = attempt.version===chapter.version;
    const questions = chapter.visitId ? visits.find(visit=>visit.id===chapter.visitId)?.questions : chapter.questions;
    const answers = current && questions && Array.isArray(attempt.answers);
    const errors = answers ? questions.flatMap((q,i)=>{
      const answer = attempt.answers[i], correct = q.answer ?? q.correct, choices = q.choices || q.options;
      return answer===correct ? [] : [`<li><strong>${esc(q.prompt||q.text)}</strong>
        <p>Selected · ${esc(choices[answer]??'No answer')}<br>Expected · ${esc(choices[correct])}</p>
        <p class="sub">${esc(q.explanation)}</p></li>`];
    }) : [];
    const decisions = attempt.decisions || [];
    return `<details class="sv-line">
      <summary>Attempt ${index+1} · ${attempt.score}/${attempt.total} (${score(attempt)}) · ${esc(when(attempt.date))} · v${esc(attempt.version)}</summary>
      ${answers ? errors.length ? `<strong>Missed questions</strong><ol>${errors.join('')}</ol>` : '<p>All answers correct.</p>' :
        '<p>Answer review is unavailable for this earlier attempt.</p>'}
      ${decisions.length ? `<h4>Simulated decisions</h4>
        <ol>${decisions.map(item=>`<li><strong>${item.good?'Recommended':'Review response'}</strong> · ${esc(item.line)}
          <p>Selected · ${esc(item.text)}<br>Outcome · ${esc(item.reaction)}</p>
          ${careTags(item.care)}</li>`).join('')}</ol>` : ''}
      </details>`;
  }
  function learningHistory(employee){
    return `<section class="card"><h3>CARE decisions</h3>
      <p class="sub">Recommended choices on the latest chapter attempts. A choice can demonstrate more than one standard.</p>
      <div class="sv-care">${careBreakdown(employee).map(item=>`
        <div>${esc(item.name)}<strong>${item.total ? item.good+' / '+item.total : '—'}</strong></div>`).join('')}</div>
      </section>
      ${employee.tuesday?.attempts?.length?`<section class="card"><h3>Tuesday with Alex · Independent practice</h3>
        <p class="sub">Separate from orientation sign-off. Discuss any concerns during coaching.</p>
        ${employee.tuesday.attempts.map(item=>`<details><summary>${esc(when(item.date))} · ${score(item)}</summary>
          <p>${item.found} of 8 clues · ${item.noteScore}/${item.noteTotal} note accuracy · ${item.comfort}/100 simulated comfort</p>
          ${item.flags?.length?bulletList(item.flags):'No practice flags.'}</details>`).join('')}</section>`:''}
      <section class="card"><h3>Assessment history</h3>
      <p class="sub">Expand an attempt to see missed answers and available decisions.</p>
      ${chapters.map(chapter=>{
        const history=attempts(employee,chapter);
        const grade=chapterScore(chapter,employee);
        const status=grade.passed?'Passed':grade.latest?'Retry needed':orientationRecord(employee)?.active?.chapterId===chapter.id?'In progress':'Not started';
        return `<div class="sv-line"><strong>${esc(chapter.title)}</strong>
          <small>${status}${grade.latest?` · Latest ${score(grade.latest)} · Best ${percent(grade.best)}`:''}</small>
          ${history.map((attempt,i)=>assessmentDetails(chapter,attempt,i)).reverse().join('')}</div>`;
      }).join('')}</section>`;
  }
  function reviewPage(){
    const employee = selected();
    if(!employee) return dashboard();
    const {passed,total} = orientationCounts(employee);
    const grade = finalGrade(employee);
    return `<div class="sv">
      <div class="sv-top">${btn('Supervisor dashboard','staff')}<div class="row">
        ${btn('Export attempts CSV','staff-person-csv')}${btn('Export review log CSV','staff-log-csv')}${btn('Employee hub','hub')}</div></div>
      ${employee.sample?'<p class="message">Review exercise · This example uses generated scores. After approval, return to the employee hub to see the sample learner’s training resources.</p>':''}
      <div class="sv-top"><div><span class="eyebrow">Fictional record · ID ${esc(employee.id)}</span><h1>${esc(employee.name)}</h1>
        <p>${passed} of ${total} chapters passed · Final assessment · Latest ${score(grade.latest)} · Best ${percent(grade.best)}</p></div>
        ${statusPill(statusOf(employee))}</div>
      ${notice?`<p class="message" role="status">${esc(notice)}</p>`:''}
      <div class="sv-layout"><div class="stack">${safetySection(employee)}${learningHistory(employee)}</div>
        ${decisionSection(employee)}</div>
    </div>`;
  }

  function exportRoster(){
    const headings = ['Fictional learner','ID','Course','Version','Status','Chapters passed','Chapters required','Final latest','Final best',
      'Open safety flags','Reviewed safety flags','Acknowledged on','Approved on','Last reviewer','Last decision','Last review date','Last feedback',
      ...ACADEMY.care.map(item=>item.title+' recommended / attempted')];
    downloadCsv('jwr-orientation-roster-demo.csv',headings,filtered().map(employee=>{
      const record = orientationRecord(employee), review = record?.reviews?.at(-1);
      const {passed,total}=orientationCounts(employee), grade=finalGrade(employee);
      return [employee.name,employee.id,ORIENTATION_COURSE.title,ORIENTATION_COURSE.version,labels[statusOf(employee)],passed,total,score(grade.latest),percent(grade.best),
        unreviewedFlags(employee).length,record?.flags?.filter(flag=>flag.reviewedOn).length||0,record?.acknowledgedOn,
        orientationComplete(employee)?record.completedOn:'',review?.supervisor,review?.decision,review?.date,review?.comment,
        ...careBreakdown(employee).map(item=>item.total ? item.good+' / '+item.total : '')];
    }));
  }
  function exportAttempts(people){
    const headings = ['Fictional learner','ID','Module','Chapter','Chapter version','Attempt','Date','Correct','Total','Score','Recommended decisions','Decisions'];
    const rows = people.flatMap(employee=>chapters.flatMap(chapter=>attempts(employee,chapter).map((attempt,index)=>[
      employee.name,employee.id,ORIENTATION_COURSE.modules.find(module=>module.id===chapter.moduleId)?.title,chapter.title,attempt.version,index+1,
      attempt.date,attempt.score,attempt.total,score(attempt),attempt.decisions?.filter(item=>item.good).length,attempt.decisions?.length
    ])));
    downloadCsv('jwr-orientation-attempts-demo.csv',headings,rows);
  }
  function exportReviewLog(employee){
    const record = orientationRecord(employee);
    const rows = [
      ...(record?.flags||[]).map(flag=>[flag.date,'Safety event',chapterName(flag.chapterId),flag.description,flag.reviewedBy,flag.reviewedOn,'']),
      ...(record?.reviews||[]).map(entry=>[entry.date,entry.decision==='approve'?'Approval':'Coaching','',entry.comment,entry.supervisor,entry.date,entry.acknowledgedOn])
    ].sort((a,b)=>a[0].localeCompare(b[0]));
    downloadCsv('jwr-orientation-reviews-demo.csv',['Fictional learner','ID','Event date','Event','Chapter','Details','Supervisor','Reviewed on','Acknowledged on'],
      rows.map(row=>[employee.name,employee.id,...row]));
  }
  function handleSupervisionAction(action,value){
    if(page!=='staff' && page!=='staff-review') return false;
    notice = '';
    switch(action){
      case 'staff-filter': if(Object.hasOwn(filters,value)) filter=value; return true;
      case 'staff-reset': resetSupervision(); return true;
      case 'staff-open-record':
        if(Object.hasOwn(roster,value)){selectedId=value; navigate('staff-review');}
        return true;
      case 'staff-roster-csv': exportRoster(); return true;
      case 'staff-attempts-csv': exportAttempts(filtered()); return true;
      case 'staff-person-csv': if(selected()) exportAttempts([selected()]); return true;
      case 'staff-log-csv': if(selected()) exportReviewLog(selected()); return true;
      default: return false;
    }
  }
  function handleSupervisionForm(formId,data){
    if(formId==='staff-search' && page==='staff'){
      query=String(data.get('query') || '').trim().slice(0,60);
      return true;
    }
    if(!['staff-safety','staff-decision'].includes(formId)) return false;
    const employee=selected();
    if(page!=='staff-review' || !employee) return true;
    if(data.get('snapshot')!==snapshot(employee)){
      notice='The learner record changed. Review the updated details before saving.';
      return true;
    }
    const record=orientationRecord(employee), date=new Date().toISOString();
    if(formId==='staff-safety'){
      const open=unreviewedFlags(employee);
      if(!open.length || !open.every((flag,i)=>data.get('check'+i))){
        notice='Review and confirm every open safety decision.';
        return true;
      }
      open.forEach(flag=>{flag.reviewedOn=date;flag.reviewedBy=supervisor;});
      notice='Safety review recorded. The events remain in the learner’s history.';
    }else{
      const decision=data.get('decision'), comment=String(data.get('comment')||'').trim().slice(0,400);
      if(!canDecide(employee) || !data.get('confirmed') || !['approve','coaching'].includes(decision)){
        notice='Check the results, resolve safety flags and confirm your decision.';
        return true;
      }
      if(decision==='coaching' && !comment){
        notice='Enter coaching feedback so the learner knows what to practice.';
        return true;
      }
      (record.reviews ||= []).push({date,decision,comment,supervisor,acknowledgedOn:record.acknowledgedOn});
      record.completedOn=decision==='approve'?date:null;
      if(decision==='coaching') record.acknowledgedOn=null;
      notice=decision==='approve'?'Orientation approved for this fictional learner.':'Coaching recorded. The learner must acknowledge again in module 14.';
    }
    save();
    return true;
  }
  return {supervisionScreens:{staff:dashboard,'staff-review':reviewPage}, handleSupervisionAction, handleSupervisionForm, resetSupervision};
})();
