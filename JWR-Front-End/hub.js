// Replace or extend these lists with materials approved for the employee hub.
const HUB_POSTS = {compliance:[], 'in-service':[], videos:[], forms:[]};
const HUB_TRAINING_RECORD_FILE = 'resources/JWR-Caregiver-Training-and-Test-Record.pdf';

const HUB_LIBRARY = {
  'standard-training': {
    title: 'Essential Caregiver Training',
    summary: 'Standard training resources open after supervisor approval. External certifications and hands-on evaluations are tracked separately.',
    action: 'Open standard training'
  },
  compliance: {
    title: 'New compliance',
    summary: 'Find new or updated compliance assignments and any due dates provided by JWR.',
    action: 'View compliance updates',
    empty: 'No compliance assignments are posted in this preview.'
  },
  'in-service': {
    title: 'In-service training',
    summary: 'Find staff in-services, session materials and follow-up practice.',
    action: 'View in-service training',
    empty: 'No in-service sessions are posted in this preview.'
  },
  forms: {
    title: 'Policies, procedures and forms',
    summary: 'Find policy references, procedure materials and department forms.',
    action: 'Open policies and forms'
  },
  videos: {
    title: 'Helpful videos',
    summary: 'Find approved demonstrations and refresher videos you can revisit on demand.',
    action: 'Browse helpful videos',
    empty: 'No JWR videos are posted in this preview.'
  },
  development: {
    title: 'Continuing education',
    summary: 'Explore proposed refresher topics and return to the practice visits.',
    action: 'Open continuing education'
  }
};

let selectedHubResource = 'standard-training';

function standardTrainingLibrary(){
  if(!orientationComplete()){
    return `<section class="panel"><p>Finish all orientation assessments, acknowledge your learning and complete the supervisor review to open these resources.</p>${btn('Return to orientation','orientation','','primary')}</section>`;
  }
  return `<section class="panel"><h3>External training resources</h3>
    <p>Formal courses and certificate tracking are planned. Ask JWR HR which courses and training platform apply to your assignment.</p>
    <p><a href="https://www.ceicmh.org/for-providers/training-information.html" target="_blank" rel="noopener noreferrer">Open CMHA-CEI Training Information (new tab)</a></p>
    <h3>Online topics in training record order</h3>
    <ol>${CONTENT.topics.map(topic=>`<li>${esc(topic)}</li>`).join('')}</ol>
    <h3>Classes and proof of completion</h3><p>${esc(CONTENT.classes)}</p>
    <p>Keep passing results and the First Aid certificate for HR.</p>
  </section>`;
}

function formsLibrary(){
  return `<div class="grid">
    <section class="card"><h3>Policy library</h3><p>Look up policy numbers, source references, and review status.</p>${btn('Browse policy library','policies')}</section>
    <section class="card"><h3>Procedures and forms</h3><p><a href="${HUB_TRAINING_RECORD_FILE}" download="JWR-Caregiver-Training-and-Test-Record.pdf">Download the JWR Caregiver Training and Test Record (PDF)</a></p><p>Use this blank form to review the training and proof JWR tracks.</p>${postList('forms','Additional procedures and forms can be added here.')}</section>
  </div>`;
}

function developmentLibrary(){
  return `<section class="panel"><h3>Practice and refreshers</h3>
    <p>Revisit the practice simulations and explore potential topics for future staff development.</p>${btn('Browse practice visits','simulations')}
    <h3 class="section">Proposed refresher topics</h3>
    <ul>${ACADEMY.proposedTopics.map(topic=>`<li>${esc(topic)}</li>`).join('')}</ul>
    <p class="sub">Pending JWR Review.</p>
  </section>`;
}

function postList(section,empty){
  const posts=HUB_POSTS[section] || [];
  if(!posts.length) return `<p>${esc(empty)}</p>`;
  return `<ul class="resource-posts">${posts.map(post=>`<li><h3>${esc(post.title)}</h3><p>${esc(post.summary)}</p>${post.url&&/^(https:\/\/|resources\/)/.test(post.url)?`<p><a href="${esc(post.url)}" target="_blank" rel="noopener noreferrer">${esc(post.linkLabel||'Open resource (new tab)')}</a></p>`:''}</li>`).join('')}</ul>`;
}
function hubResourcePage(){
  const resource = HUB_LIBRARY[selectedHubResource];
  let content;
  switch(selectedHubResource){
    case 'standard-training': content = standardTrainingLibrary(); break;
    case 'forms': content = formsLibrary(); break;
    case 'development': content = developmentLibrary(); break;
    default: content = `<section class="panel">${postList(selectedHubResource,resource.empty)}</section>`;
  }
  return `${btn('Employee hub','hub')}<div class="page-intro"><span class="eyebrow">Employee hub</span><h2>${esc(resource.title)}</h2><p>${esc(resource.summary)}</p></div>${content}`;
}

const hubScreens = {
  'hub-resources': hubResourcePage
};

function handleHubAction(action,value){
  if(action !== 'hub-open') return false;
  if(!Object.hasOwn(HUB_LIBRARY,value)) return true;
  selectedHubResource = value;
  navigate('hub-resources');
  return true;
}
