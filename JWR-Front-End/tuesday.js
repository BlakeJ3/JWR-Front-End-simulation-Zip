// Optional, standalone practice. Guest state lasts until reload or a learner switch.
// Bump version for incompatible scene / quiz edits. Past grades stay exportable.
const {tuesdayScreens, handleTuesdayAction, handleTuesdayForm, resetTuesday} = (() => {
  const course = TUESDAY;
  const version = course.version || '1.0';
  const stages = ['Arrival','Look around','Alex','Their perspective','Phone','Visit note','Jordan','Check','Record'];
  const part = {2:'dialogue',4:'call',6:'followUp'};
  const pass = Math.ceil(course.questions.length * .8);
  const startComfort = 45;
  const percent = (n,total) => Math.round(n*100/total)+'%';
  const when = date => new Date(date).toLocaleString('en-US',{dateStyle:'medium',timeStyle:'short'});
  const blank = () => ({active:null,attempts:[]});
  let guest = blank(), mode='intro', resultIndex=-1, recap=null, error='';
  function resetTuesday(){
    guest=blank();
    mode='intro';
    resultIndex=-1;
    recap=null;
    error='';
  }
  function records(){
    const employee=profile();
    return employee ? (employee.tuesday ||= blank()) : guest;
  }
  function current(){
    const active=records().active;
    return active?.version===version ? active : null;
  }
  function persist(){if(profile()) save();}
  const say = (line,state) => esc(String(line||'').replaceAll('{name}',()=>state.name));
  const focusBlock = 'tu-update';
  const frame = (name,css='tu-photo') => photo(name,css,photoDescriptions[name]||'');
  const title = 'Tuesday with Alex';
  function begin(name){
    records().active={
      name,version,stage:1,room:0,found:[],inspect:null,reported:false,returning:false,
      plays:{dialogue:[],call:[],followUp:[]},pending:null,flags:[],retries:[],replay:0,
      note:[],noteScore:null,questionIndex:0,answers:[]
    };
    mode='play';
    persist();
  }
  function progress(stage){
    return `<nav class="tu-stages" aria-label="Practice visit progress"><ol>${stages.map((label,i)=>
      `<li class="${i<stage?'tu-done':i===stage?'tu-now':''}"${i===stage?' aria-current="step"':''}>
        ${i<stage ? `<button type="button" data-go="tuesday-recap" data-value="${i}" aria-label="Review ${label}"><b>✓</b>${label}</button>` :
          `<span><b>${i+1}</b>${label}</span>`}
      </li>`).join('')}</ol></nav>`;
  }
  function guide(){
    return `<details class="tu-guide"><summary>CARE guide</summary>
      ${careCards()}
      <h3>Conversation cues</h3>
      <p><strong>Connect</strong> with a greeting. <strong>Ask</strong> what the person wants.
        <strong>Respect</strong> their answer. <strong>Explain</strong> what you can do next.</p>
      <p class="sub">These prompts help put the four JWR standards into practice.</p>
    </details>`;
  }
  function plan(){
    return `<div class="tu-plan">
      <div><time>8:30 AM</time><span>Check in with Alex and ask about breakfast.</span></div>
      <div><time>9:00 AM</time><span>Offer help washing up if Alex wants it. Let Alex set the pace.</span></div>
      <div><time>9:45 AM</time><span>Review what happened. Give Taylor a private handoff before you finish.</span></div>
    </div>`;
  }
  function intro(){
    const active=current(), {attempts}=records();
    const latest=attempts.at(-1);
    const best=attempts.reduce((n,item)=>Math.max(n,item.score/item.total),0);
    return `<div class="tu-opening">
      <div class="tu-cover">${frame('alex-door')}
        <div><span class="eyebrow">Interactive home visit · Tuesday</span><h1>${title}</h1>
        <p>What happens when a morning routine feels rushed? Step into Alex’s home, then hear how your words landed.</p></div>
      </div>
      <section class="tu-brief"><div class="tu-person">${photo('taylor','face')}<div><strong>Taylor Reed</strong><small>Supervisor · Fictional assignment</small></div></div>
        <h2>Your morning plan</h2>${plan()}
        ${active?`<div class="tu-callout"><strong>Visit in progress · ${stages[active.stage]}</strong><p>${esc(active.name)} · ${active.found.length} of 8 clues found</p>
          <div class="row">${btn('Resume visit','tuesday-resume','','primary')}${btn('Restart visit','tuesday-restart')}</div></div>`:
          `<form id="tuesday-begin" class="stack"><label>Fictional first name <input name="first" value="Sam" maxlength="24" autocomplete="off" required></label>
          <div><button type="submit" class="primary">Begin visit</button></div></form>`}
        <p class="sub">${profile()?'Practice progress saves to this fictional profile in this browser.':'Guest practice lasts until you reload or switch learners.'} No orientation credit.</p>
      </section></div>
      ${latest?`<section class="panel"><div class="tu-row"><h3>Previous visits</h3>
        ${btn('Export practice CSV','tuesday-export')}</div>
        <p>Latest ${percent(latest.score,latest.total)} · Best ${percent(best,1)} · ${attempts.length} assessment attempts</p>
        <details><summary>Attempt history</summary>${attempts.map((item,i)=>`<div class="tu-row tu-history"><span>${esc(when(item.date))} · ${item.score}/${item.total} · ${item.flags.length} safety flags</span>
          ${item.version===version?btn('View record','tuesday-record',i):'Earlier edition'}</div>`).reverse().join('')}</details>
      </section>`:''}`;
  }
  const rooms=['Living room','Kitchen'];
  // Coordinates are percentages of the full, uncropped source frames.
  const clues=[
    ['plant','Trailing plant',0,86,41,'A vine trails toward the window. You could ask Alex who tends it.'],
    ['throw','Knit throw',0,14,32,'A knit throw hangs over the chair. Ask before moving it or assuming Alex is cold.'],
    ['phone','Phone',0,91,61,'A phone is within reach. Let Alex decide who may see it or take a call.'],
    ['cushion','Chair cushion',0,16,68,'Alex has settled into a familiar chair. Ask where they would be comfortable talking.'],
    ['mug','Coffee mug',1,12,48,'A mug sits near the coffee maker. Ask what Alex prefers for breakfast.'],
    ['flowers','Purple flowers',1,66,19,'Purple blooms stand by the window. They might be a welcome conversation starter.'],
    ['spill','Spill',1,58,86,'There is water in the walking path. Pause, let Alex know and alert Taylor before continuing.'],
    ['walker','Walker',1,93,62,'A walker is near the spill. Ask about Alex’s routine before touching or moving belongings.']
  ];
  function explore(state){
    const visible=clues.filter(c=>c[2]===state.room);
    const active=visible.find(c=>c[0]===state.inspect);
    const found=id=>state.found.includes(id);
    const next=state.returning?'Return to Alex':'Talk with Alex';
    return `<div class="tu-row"><h2>Look around</h2>
      <div class="row">${rooms.map((room,i)=>`<button type="button" data-go="tuesday-room" data-value="${i}" aria-pressed="${state.room===i}" class="${state.room===i?'primary':''}">${room}</button>`).join('')}</div></div>
      <div class="tu-split"><div class="tu-scene">
        ${frame(state.room?'kitchen':'alex-listening')}
        ${visible.map(([id,label,room,x,y])=>`<button type="button" class="tu-spot ${found(id)?'tu-seen':''}" data-go="tuesday-clue" data-value="${id}" style="left:${x}%;top:${y}%" aria-label="Inspect ${label}${found(id)?', found':''}" title="${label}">${found(id)?'✓':clues.findIndex(c=>c[0]===id)+1}</button>`).join('')}
      </div>
      <section class="card tu-copy"><span class="eyebrow">${state.found.length} of ${clues.length} clues found</span>
        <h3>What do you notice?</h3><p>Alex invited you to look around. Explore either room without opening drawers or moving belongings. Details can unlock new responses.</p>
        <div class="row">${visible.map(([id,label])=>btn((found(id)?'✓ ':'')+(clues.findIndex(c=>c[0]===id)+1)+'. '+label,'tuesday-clue',id)).join('')}</div>
        <div id="tu-update" tabindex="-1" aria-live="polite">
          ${active?`<div class="tu-callout"><strong>${active[1]}</strong><p>${active[5]}</p></div>`:''}
          ${state.alert ? `<div class="tu-callout tu-caution"><strong>Pause before continuing</strong>
            <p>${found('spill')?'You noticed':'Taylor points out'} water in Alex’s walking path. The visit pauses until Taylor confirms the path is clear.</p>
            ${btn('Alert Alex and Taylor','tuesday-report','','primary')}</div>`:
            state.reported?'<p class="tu-callout">You alerted Alex and Taylor. Taylor confirmed the path is clear.</p>':''}
        </div>
        ${state.alert?'':btn(next,'tuesday-go','','primary')}
      </section></div>`;
  }
  function path(state,key){
    return state.plays[key].map((answer,i)=>course[key][i].choices[answer]);
  }
  const outcome = state => path(state,'dialogue').at(-1)?.outcome;
  const scenes = state => course[part[state.stage]];
  const index = state => state.plays[part[state.stage]].length;
  const sceneNow = state => scenes(state)?.[index(state)];
  const allowed = (state,option) => !option.requires || state.found.includes(option.requires);
  const adjust = (initial,delta) => Math.max(0,Math.min(100,initial+delta));
  function points(state){
    const values=[startComfort];
    for(const option of path(state,'dialogue')) values.push(adjust(values.at(-1),option.delta));
    return values;
  }
  function meter(value){
    return `<div class="tu-meter">
      <label>Alex’s comfort <span>${value} / 100</span></label>
      <progress max="100" value="${value}" aria-label="Alex’s simulated comfort"></progress>
    </div>`;
  }
  function transcript(state,key){
    return `<ol class="tu-list">${path(state,key).map((option,i)=>{
      const scene=course[key][i];
      return `<li><p><strong>${esc(scene.speaker)}</strong> · ${say(scene.line,state)}</p>
        <p><strong>${esc(state.name)}</strong> · ${say(option.text,state)}</p>
        <p><strong>Response</strong> · ${say(option.reply,state)}</p>
        ${key!=='dialogue'?`<p class="sub">${say(option.thought,state)}</p>`:''}
        <small>Taylor · ${say(option.coach,state)}</small></li>`;
    }).join('')}</ol>`;
  }
  function response(state,option,i){
    if(!allowed(state,option)){
      const clue=clues.find(c=>c[0]===option.requires);
      return btn('Look closer · '+clue[1]+' in the '+rooms[clue[2]].toLowerCase(),'tuesday-look',clue[2],'tu-locked');
    }
    return `<button type="button" data-go="tuesday-choice" data-value="${i}">${say(option.text,state)}
        ${option.requires?'<small>From your observations</small>':''}</button>`;
  }
  function conversation(state){
    const key=part[state.stage], i=index(state), scene=sceneNow(state);
    const option=scene.choices[state.pending];
    const history=path(state,key);
    const old=points(state).at(-1), now=option ? adjust(old,option.delta) : old;
    const final=i===scenes(state).length-1;
    const next=final?({dialogue:'See Alex’s perspective',call:'Write the visit note',followUp:'Start knowledge check'})[key]:'Continue';
    const intro=key==='call'?'Jamie says they are Alex’s cousin. The caller’s identity and permission to receive information are unverified.':
      key==='followUp'?'It’s Thursday. Jordan’s plan includes a trip to the library. Notice what Jordan wants to do independently.':
      i===0?'Rewind to your first few seconds at the door. How did you introduce yourself?':'';
    const photoName=option && !option.good && key==='dialogue'?'alex-concerned':scene.photo;
    return `<div class="tu-row"><h2>${key==='call'?'A call from Jamie':key==='followUp'?'An outing with Jordan':'A morning with Alex'}</h2>
        <span class="sub">Decision ${i+1} / ${scenes(state).length}</span></div>
      <div class="tu-split">
        <div>
          <div class="tu-scene">${frame(photoName)}<span class="tu-location">${esc(scene.room)}</span></div>
          ${key==='dialogue'?meter(now):''}
          ${intro?`<p class="tu-context">${intro}</p>`:''}
          ${history.length?`<details class="tu-expand"><summary>Conversation so far</summary>${transcript(state,key)}</details>`:''}
        </div>
        <section class="card tu-copy">
          <span class="eyebrow">${esc(scene.speaker)}</span>
          <p class="tu-quote">${say(scene.line,state)}</p>
          ${option?`<p class="sub">You · ${say(option.text,state)}</p>
            <div id="tu-update" tabindex="-1" aria-live="polite">
              <div class="tu-callout ${option.good?'':'tu-caution'}"><strong>${esc(scene.speaker)} responds</strong>
                <p>${say(option.reply,state)}</p>
                ${key==='dialogue'?`<small>Comfort ${now>old?'+':''}${now-old}</small>`:`<small>${key==='call'?'Alex':'Jordan'}’s perspective · ${say(option.thought,state)}</small>`}</div>
              <div class="tu-coach">${coachName()}<p>${say(option.coach,state)}</p>${careTags(option.care)}</div>
              ${option.critical?'<p class="review-note">Flagged for practice review, even if you retry.</p>':''}
            </div>
            <div class="row actions">${btn(next,'tuesday-go','','primary')}${btn('Try another response','tuesday-retry')}</div>`:
            `<div class="stack">${scene.choices.map((item,n)=>response(state,item,n)).join('')}</div>`}
        </section>
      </div>`;
  }
  function graph(state){
    const data=points(state);
    const x=i=>24+(452*i/(data.length-1)), y=v=>117-v;
    const description='Alex’s simulated comfort. Start at '+data[0]+', then '+data.slice(1).join(', ')+'.';
    return `<div class="tu-graph">
      <div class="tu-row"><strong>Alex’s comfort</strong> <span>${data[0]} → ${data.at(-1)} / 100</span></div>
      <svg viewBox="0 0 500 148" role="img" aria-label="${description}">
        ${[0,50,100].map(v=>`<path d="M24 ${y(v)}H476" stroke="#ccd7e6"/>`).join('')}
        <polyline points="${data.map((v,i)=>x(i)+','+y(v)).join(' ')}" fill="none" stroke="var(--blue)" stroke-width="3"/>
        ${data.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="${i===state.replay+1?7:4}" fill="${i===state.replay+1?'var(--gold)':'white'}" stroke="var(--blue)" stroke-width="2"/>
          <text x="${x(i)}" y="141" text-anchor="middle" font-size="15" fill="currentColor">${i||'Start'}</text>`).join('')}
      </svg>
      <small>These numbers illustrate Alex’s experience in the story. They are separate from the knowledge check.</small>
    </div>`;
  }
  function perspective(state){
    const responses=path(state,'dialogue'), i=state.replay, answer=responses[i];
    return `<div class="tu-row"><h2>Through Alex’s eyes</h2>${btn('Take the call','tuesday-go','','primary')}</div>
      <div class="tu-split"><div>${graph(state)}
        <p><strong>Replay a moment</strong></p>
        <div class="row">${responses.map((choice,n)=>`<button class="tu-number ${i===n?'primary':''}" type="button" data-go="tuesday-replay" data-value="${n}" aria-pressed="${i===n}" aria-label="Replay decision ${n+1}">${n+1}</button>`).join('')}</div>
        <p class="tu-context">Notice when Alex feels heard and when the conversation gets harder.</p>
      </div><section class="card tu-reflection" id="tu-update" tabindex="-1" aria-live="polite">
        ${frame(answer.good?course.dialogue[i].photo:'alex-concerned')}
        <div><span class="eyebrow">Alex · Moment ${i+1} of ${responses.length}</span>
        <p class="tu-quote">“${say(answer.thought,state)}”</p>
        <p>You said · ${say(answer.text,state)}</p>
        <div class="row">${i?btn('Previous moment','tuesday-replay',i-1):''}${i<responses.length-1?btn('Next moment','tuesday-replay',i+1,'primary'):btn('Continue to Jamie','tuesday-go','','primary')}</div></div>
      </section></div>`;
  }
  function statements(state){
    const end=outcome(state), call=path(state,'call');
    const report=call.some(c=>c.critical);
    return [
      ['Alex declined a shower.',true,'Alex told you directly.'],
      ['Alex was being difficult this morning.',false,'A judgment leaves out the person’s actual request.'],
      ['Alex washed their own face privately using a fresh cloth.',end==='wash','A face wash and a shower are different activities.'],
      ['Alex chose to leave all washing for today and finish their coffee.',end==='pause','Include this detail only if Alex chose to leave it for today.'],
      ['A shower was completed.',false,'The shower did not take place.'],
      ['Alex said the conversation felt rushed and ended it. No washing took place.',end==='stop','Use the words and outcome from this visit.'],
      ['I confirmed a visit or shared care details with an unverified caller.',report,'Account for what you actually said during the call.'],
      ['I declined to confirm the visit and directed Jamie to the office without sharing details.',!report,'Check both responses during the call.'],
      ['Taylor will receive a private handoff about the unfinished support and the call.',true,'The plan includes a private handoff so Taylor can follow up.']
    ];
  }
  function noteReview(state){
    const rows=statements(state);
    return `<h3>Visit note · ${state.noteScore} of ${rows.length} accurate</h3>
      <ul class="tu-note-list">${rows.map(([text,include,why],i)=>{
        const correct=state.note.includes(i)===include;
        return `<li class="${correct?'':'tu-caution'}"><strong>${correct?'✓ ': 'Review · '}${include?'Include':'Leave out'}</strong> · ${esc(text)}
          ${correct?'':`<small>${esc(why)}</small>`}</li>`;
      }).join('')}</ul>`;
  }
  function notePage(state){
    const rows=statements(state);
    const outcomeText={wash:'Alex washed their own face privately.',pause:'Alex deferred all washing today.',stop:'Alex ended the conversation. No washing took place.'};
    return `<h2>Write the visit note</h2><div class="tu-note">
      <aside class="card tu-reflection">${frame('supervisor')}<div>
        <span class="eyebrow">9:45 AM · Private handoff</span><h3>Taylor Reed</h3>
        <p>“Tell me what happened, what’s still open and what I need to follow up on.”</p>
        <details><summary>Review Alex’s conversation</summary>${transcript(state,'dialogue')}</details>
        <details><summary>Review the call</summary>${transcript(state,'call')}</details></div></aside>
      <section class="card tu-copy">
        ${state.noteScore===null?`<form id="tuesday-note">
          <fieldset><legend>Select every accurate statement</legend>
          <p>Choose the details to hand off privately to Taylor. Leave out judgments and anything that didn’t happen.</p>
          ${rows.map(([text],i)=>`<label class="tu-option"><input type="checkbox" name="note${i}" ${state.note.includes(i)?'checked':''}>${esc(text)}</label>`).join('')}</fieldset>
          <button type="submit" class="primary">Check my note</button></form>`:
          `${noteReview(state)}
            <div class="tu-callout"><strong>Taylor confirms</strong>
              <p>“No shower today. ${outcomeText[outcome(state)]} I’ll follow up on the offer of support and check the request from Jamie.”</p></div>
            <div class="row">${btn('Meet Jordan on Thursday','tuesday-go','','primary')}${btn('Revise note','tuesday-revise')}</div>`}
      </section></div>`;
  }
  function checkPage(state){
    const n=state.questionIndex, q=course.questions[n], count=course.questions.length;
    return `<div class="tu-exam">
      <div class="tu-row"><h2>Knowledge check</h2><span>${n+1} / ${count}</span></div>
      <progress value="${n+1}" max="${count}" aria-label="Question"></progress>
      <p class="sub">Answer ${pass} of ${count} correctly to pass. Review explanations and retry after submitting.</p>
      <form id="tuesday-answer" class="card">
        <fieldset><legend>${esc(q.prompt)}</legend>
          ${q.choices.map((answer,i)=>`<label class="tu-option"><input type="radio" required name="answer" value="${i}" ${state.answers[n]===i?'checked':''}>${esc(answer)}</label>`).join('')}
        </fieldset>
        <div class="tu-row">${n?btn('Previous question','tuesday-previous'):'<span></span>'}
          <button type="submit" class="primary">${n===count-1?'Submit knowledge check':'Next question'}</button>
        </div>
      </form></div>`;
  }
  function grade(state){
    const answers=new Map(state.answers.map((value,i)=>['q'+i,value]));
    return scoreQuestions(course.questions,answers);
  }
  function complete(state){
    const graded=grade(state), count=graded.length, score=graded.filter(entry=>entry.correct).length;
    const flags=graded.filter(entry=>!entry.correct && entry.question.critical).map(entry=>entry.question.critical);
    records().attempts.push({
      version,date:new Date().toISOString(),score,total:count,comfort:points(state).at(-1),
      found:state.found.length,noteScore:state.noteScore,noteTotal:statements(state).length,
      flags:[...state.flags,...flags],outcome:outcome(state),story:state
    });
    records().active=null;
    resultIndex=records().attempts.length-1;
    mode='record';
  }
  function answersReview(state){
    return `<ol class="tu-list">${grade(state).map(({question,answer,correct})=>`<li>
        <p><strong>${correct?'Correct':'Review'} · ${esc(question.prompt)}</strong></p>
        <p>Your answer · ${esc(question.choices[answer])}</p>
        ${correct?'':`<p>Recommended · ${esc(question.choices[question.answer])}</p>`}
        <p class="sub">${esc(question.explanation)}</p>
      </li>`).join('')}</ol>`;
  }
  function recordPage(item){
    const state=item.story, passed=item.score>=pass;
    const decisions=Object.keys(state.plays).flatMap(key=>path(state,key));
    return `<div class="tu-record"><div class="tu-row"><div>
      <span class="eyebrow">${esc(state.name)} · ${esc(when(item.date))} · JWR Practice</span>
      <h2>${percent(item.score,item.total)} · ${passed?'Passed':'Review and retry'}</h2>
      <p>${item.score} of ${item.total} correct on the knowledge check. This visit earns no orientation or certification credit.</p></div>
      <div class="row">${current()?btn('Resume current visit','tuesday-resume','','primary'):btn('Retake check','tuesday-retake','','primary')}
        ${btn('Export practice CSV','tuesday-export')}${current()?'':btn('Start another visit','tuesday-menu')}</div></div>
      <div class="tu-totals">${[
        ['Clues found',item.found+' / '+clues.length],['Alex’s comfort',item.comfort+' / 100'],
        ['Recommended choices',decisions.filter(c=>c.good).length+' / '+decisions.length],
        ['Visit note',item.noteScore+' / '+item.noteTotal]
      ].map(([title,value])=>`<div><small>${title}</small><strong>${value}</strong></div>`).join('')}</div>
      ${item.flags.length?`<div class="tu-callout tu-caution"><strong>Practice safety review</strong>
        <ul>${item.flags.map(text=>`<li>${esc(text)}</li>`).join('')}</ul>
        <p>Discuss these choices with a supervisor even if you passed. Earlier flagged choices remain visible after a retry.</p></div>`:
        '<p class="tu-callout">No safety flags on this attempt.</p>'}
      <div class="tu-split">
        <div>${graph(state)}<section class="card">
          <h3>CARE in your decisions</h3>
          <p class="sub">Recommended choices for each standard</p>
          ${ACADEMY.care.map(item=>{
            const relevant=decisions.filter(d=>d.care.includes(item.letter));
            return `<div class="tu-row"><span>${esc(item.title)}</span><strong>${relevant.filter(d=>d.good).length} / ${relevant.length}</strong></div>`;
          }).join('')}</section></div>
        <div class="card tu-review">
          <h3>Review your practice</h3>
          <details ${passed?'':'open'}><summary>Knowledge check · ${item.total-item.score} missed</summary>${answersReview(state)}</details>
          <details><summary>Conversation with Alex</summary>${transcript(state,'dialogue')}</details>
          <details><summary>Call with Jamie</summary>${transcript(state,'call')}</details>
          <details><summary>Factual visit note</summary>${noteReview(state)}</details>
          <details><summary>Thursday with Jordan</summary>${transcript(state,'followUp')}</details>
          ${state.retries.length?`<details><summary>Responses you revised</summary><ul>${state.retries.map(retry=>{
            const item=course[retry.key][retry.index].choices[retry.answer];
            return `<li>${say(item.text,state)}<p class="sub">Taylor · ${say(item.coach,state)}</p></li>`;
          }).join('')}</ul></details>`:''}
        </div>
      </div></div>`;
  }
  function recapPage(state){
    const details=()=>{
      if(part[recap]) return transcript(state,part[recap]);
      switch(recap){
        case 0:return plan();
        case 1:return `<p>${state.found.length} of ${clues.length} clues found</p><ul>${clues.map(([id,label,,,,description])=>`<li><strong>${state.found.includes(id)?'Found':'Missed'} · ${label}</strong> · ${description}</li>`).join('')}</ul>`;
        case 3:return graph(state)+'<ol>'+path(state,'dialogue').map(option=>`<li>${say(option.thought,state)}</li>`).join('')+'</ol>';
        case 5:return noteReview(state);
        case 7:return answersReview(state);
        default:return '';
      }
    };
    return `<section class="tu-exam card"><div class="tu-row"><h2>${stages[recap]}</h2>${btn('Return to visit','tuesday-back','','primary')}</div>${details()}</section>`;
  }
  function tuesdayPage(){
    const item=records().attempts[resultIndex];
    const state=mode==='record'?item?.story:mode==='play'?current():null;
    const stage=mode==='record' && item?8:state?.stage||0;
    let content;
    if(mode==='restart') content=`<section class="card tu-exam"><h2>Restart this visit?</h2>
      <p>You’ll lose your unfinished visit. Previous completed attempts stay in your record.</p>
      <div class="row">${btn('Keep my progress','tuesday-menu','','primary')}${btn('Discard unfinished visit','tuesday-discard')}</div></section>`;
    else if(!state) content=intro();
    else if(recap!==null) content=recapPage(state);
    else if(part[stage]) content=conversation(state);
    else if(stage===8) content=recordPage(item);
    else content=({1:explore,3:perspective,5:notePage,7:checkPage})[stage](state);
    return `<div class="tu">
      <div class="tu-row tu-heading">
        <div class="row">${stage?btn('Visit menu','tuesday-menu'):btn('All simulations','simulations')}
        <span class="sub">JWR Practice · ${stage?title+' · '+esc(state.name):'Bonus visit'} · ${profile()?'Local profile':'Guest'}</span></div>
        ${guide()}
      </div>
      ${progress(stage)}
      ${error?`<p class="message warning" role="alert">${esc(error)}</p>`:''}
      ${content}</div>`;
  }
  function advance(state){
    if(state.stage===1){
      if(!state.reported){state.alert=true;return focusBlock;}
      state.stage=2;
    }else if(part[state.stage] && state.pending!==null){
      state.plays[part[state.stage]].push(state.pending);
      state.pending=null;
      if(index(state)===scenes(state).length) state.stage++;
    }else if(state.stage===3 || state.stage===5 && state.noteScore!==null) state.stage++;
    return true;
  }
  function exportPractice(){
    const rows=records().attempts.map(item=>[item.story.name,item.date,item.version,item.score,item.total,item.comfort,item.found,
      item.outcome,item.noteScore,item.noteTotal,item.flags.join(' | ')]);
    downloadCsv('jwr-tuesday-practice.csv',['Fictional character','Date','Version','Correct','Total','Comfort','Clues found','Wash-up outcome','Note score','Note total','Practice flags'],rows);
  }
  function handleTuesdayAction(action,value){
    if(!action.startsWith('tuesday-')) return false;
    error='';
    if(action==='tuesday-open'){
      mode='intro';recap=null;navigate('tuesday');return true;
    }
    if(page!=='tuesday') return true;
    const state=current(), n=Number(value), item=records().attempts[resultIndex];
    switch(action){
      case 'tuesday-menu':mode='intro';recap=null;return true;
      case 'tuesday-resume':mode=state?'play':'intro';recap=null;return true;
      case 'tuesday-restart':mode='restart';return true;
      case 'tuesday-discard':
        if(mode==='restart'){records().active=null;mode='intro';persist();}
        return true;
      case 'tuesday-export':exportPractice();return true;
      case 'tuesday-record':
        if(records().attempts[n]?.version===version){resultIndex=n;mode='record';recap=null;}
        return true;
      case 'tuesday-recap':
        if(Number.isInteger(n) && n>=0 && n<(mode==='record'?8:state?.stage||0)) recap=n;
        return true;
      case 'tuesday-back':recap=null;return true;
      case 'tuesday-retake':
        if(!state && item?.version===version){
          records().active={...JSON.parse(JSON.stringify(item.story)),stage:7,answers:[],questionIndex:0};
          mode='play';recap=null;persist();
        }
        return true;
    }
    if(!state || mode!=='play' || recap!==null) return true;
    let target=true;
    switch(action){
      case 'tuesday-room':
        if(state.stage===1 && rooms[n]){state.room=n;state.inspect=null;}
        break;
      case 'tuesday-clue': {
        const clue=clues.find(c=>c[0]===value && c[2]===state.room);
        if(state.stage!==1 || !clue) return true;
        if(!state.found.includes(value)) state.found.push(value);
        state.inspect=value;
        target=focusBlock;
        break;
      }
      case 'tuesday-report':
        if(state.stage===1 && state.alert){state.reported=true;state.alert=false;target=focusBlock;}
        break;
      case 'tuesday-go':target=advance(state);break;
      case 'tuesday-look':
        if(state.stage===2 && state.pending===null && rooms[n]){
          state.returning=true;state.room=n;state.inspect=null;state.stage=1;
        }
        break;
      case 'tuesday-choice': {
        const option=sceneNow(state)?.choices[n];
        if(!option || !allowed(state,option) || state.pending!==null) return true;
        state.pending=n;
        if(option.critical && !state.flags.includes(option.critical)) state.flags.push(option.critical);
        target=focusBlock;
        break;
      }
      case 'tuesday-retry':
        if(part[state.stage] && state.pending!==null){
          state.retries.push({key:part[state.stage],index:index(state),answer:state.pending});
          state.pending=null;
        }
        break;
      case 'tuesday-replay':
        if(state.stage===3 && course.dialogue[n]){state.replay=n;target=focusBlock;}
        break;
      case 'tuesday-revise':if(state.stage===5) state.noteScore=null;break;
      case 'tuesday-previous':if(state.stage===7 && state.questionIndex>0) state.questionIndex--;break;
    }
    persist();
    return target;
  }
  function handleTuesdayForm(formId,data){
    if(!formId.startsWith('tuesday-')) return false;
    if(page!=='tuesday') return true;
    error='';
    const state=current();
    if(formId==='tuesday-begin' && !state){
      const first=String(data.get('first')||'').trim().slice(0,24);
      if(!first || /\s/.test(first)){error='Use one fictional first name, such as Sam.';return true;}
      begin(first);
      return true;
    }
    if(!state || mode!=='play' || recap!==null) return true;
    if(formId==='tuesday-note' && state.stage===5 && state.noteScore===null){
      const rows=statements(state);
      state.note=rows.flatMap((_,i)=>data.get('note'+i)?[i]:[]);
      if(!state.note.length){error='Choose the facts to include in your handoff.';return true;}
      state.noteScore=rows.filter((entry,i)=>entry[1]===state.note.includes(i)).length;
    }else if(formId==='tuesday-answer' && state.stage===7){
      const n=state.questionIndex, raw=data.get('answer'), answer=Number(raw);
      if(raw===null || !course.questions[n].choices[answer]){error='Choose an answer to continue.';return true;}
      state.answers[n]=answer;
      if(n===course.questions.length-1) complete(state);
      else state.questionIndex++;
    }
    persist();
    return true;
  }
  // Keep partially completed forms when learners open the guide or leave for the hub.
  window.addEventListener('change',event=>{
    if(page!=='tuesday' || mode!=='play') return;
    const field=event.target, formId=field.form?.getAttribute('id'), state=current();
    if(formId==='tuesday-note' && state?.stage===5){
      const data=new FormData(field.form);
      state.note=statements(state).flatMap((_,i)=>data.get('note'+i)?[i]:[]);
      persist();
    }else if(formId==='tuesday-answer' && state?.stage===7 && field.checked){
      state.answers[state.questionIndex]=Number(field.value);
      persist();
    }
  });
  return {tuesdayScreens:{tuesday:tuesdayPage},handleTuesdayAction,handleTuesdayForm,resetTuesday};
})();
