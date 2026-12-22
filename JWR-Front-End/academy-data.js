// Academy curriculum and source register. Keep IDs stable once learners have records.
const academyPolicy = (id, title, category, moduleIds, review, evidence = {}) => ({
  id,
  title,
  category,
  source: 'JWR policy inventory in the CARE Academy expansion brief. The originating scan and page reference are unverified.',
  sourcePage: '',
  status: 'Existing JWR policy',
  approvalStatus: 'Pending JWR Review',
  version: '',
  effectiveDate: '',
  revisionDate: '',
  approvedBy: '',
  reviewDate: '',
  moduleIds,
  review,
  ...evidence
});

const academyLesson = (id, title, body, care, policyIds = [], status = 'Practice content') => ({
  id, title, body, care, policyIds, status, version: '0.1', effectiveDate: '',
  revisionDate: '', approvedBy: '', reviewDate: ''
});

const academyDrafts = [
  ['draft-orientation','Employee orientation requirements','employee','final'],
  ['draft-continuing','Continuing education','continuing'],
  ['draft-competency','Caregiver competency','health-safety','final','continuing'],
  ['draft-attendance','Attendance and reliability','employee'],
  ['draft-dress','Dress code and personal hygiene','employee'],
  ['draft-boundaries','Professional boundaries','employee','client-rights'],
  ['draft-phone','Cellphone and social media use','employee'],
  ['draft-infection','Infection prevention','health-safety'],
  ['draft-bloodborne','Bloodborne pathogens','health-safety'],
  ['draft-emergency','Emergency response','health-safety'],
  ['draft-dementia','Dementia and Alzheimer’s care','health-safety','simulations'],
  ['draft-diabetes','Diabetes awareness','health-safety','simulations'],
  ['draft-falls','Fall prevention','health-safety','simulations'],
  ['draft-mobility','Wheelchair and mobility assistance','health-safety','simulations'],
  ['draft-refusal','Client refusal of care','client-rights','simulations'],
  ['draft-incidents','Incident reporting','client-rights','health-safety','continuing'],
  ['draft-transportation','Transportation safety','health-safety','continuing'],
  ['draft-violence','Workplace violence','employee','health-safety'],
  ['draft-fraud','Fraud prevention','client-rights','continuing'],
  ['draft-cyber','Cybersecurity and responsible AI use','client-rights','continuing'],
  ['draft-harassment','Harassment, discrimination and retaliation','employee'],
  ['draft-acknowledgments','Employee policy acknowledgments','final']
];

const ACADEMY = {
  care: [
    {letter:'C', reflection:'Can my client depend on me?', title:'Consistent', text:'Arrive prepared, follow the service plan and provide dependable care every shift.', example:'Read the current service plan before starting the agreed tasks.'},
    {letter:'A', reflection:'Am I doing what I said I would do?', title:'Accountable', text:'Communicate, document accurately, take responsibility and follow through.', example:'If delayed, update the office and record your actual arrival time.'},
    {letter:'R', reflection:'Am I treating my client with the dignity they deserve?', title:'Respectful', text:'Protect client dignity, privacy, preferences and independence.', example:'Ask permission and respect a client’s choice to wait.'},
    {letter:'E', reflection:'How would I feel in their situation?', title:'Empathetic', text:'Listen, demonstrate patience and understand each client’s individual needs.', example:'Acknowledge frustration and ask how the client would like you to help.'}
  ],
  careReview:'Every client deserves the same level of respect, reliability, attention and quality of care, regardless of which JWR caregiver walks through their door.',
  stages: [
    {id:'welcome', title:'Welcome to JWR', summary:'Who we are and what clients should experience when you walk in the door.', lessons:[
      academyLesson('family-company','A family company',[
        'JWR means Johnson with Riley. The Johnson and Riley families joined together to create JWR Health Services. Entering someone’s home means representing that family company and its commitment to dependable, compassionate care.',
        'Home care supports people in the places and routines that matter to them. Our goal is for every client to feel comfortable recommending JWR to someone who needs care.'
      ],['C','R','E'],['1.10']),
      academyLesson('values-in-action','Family, Trust and Care',[
        'Family means treating clients with dignity and making them feel valued. Trust means being dependable, honest, prepared and professional. Care means supporting safety, independence and well-being.',
        'Family, Trust and Care are who we are. JWR CARE is how we show it. Use the working standards to notice how a choice may affect the client.'
      ],['C','A','R','E'],['1.10'])
    ]},
    {id:'employee', title:'Becoming a JWR Employee', summary:'Build dependability, communicate professionally and check expectations with your supervisor.', lessons:[
      academyLesson('reliable-shifts','Reliable shifts and early communication',[
        'On a workday, prepare to arrive by your scheduled start. If an unexpected delay changes your plan, tell the office early, use a safe place to communicate, and update the office if your estimate changes. A missed visit may leave the client waiting for needed support.',
        'Practice distinguishing a planned time-off request from an emergency absence. Review the attendance expectations in the training record with HR and confirm the current call-in and coverage process.'
      ],['C','A','E'],['1.50','1.60','1.70']),
      academyLesson('professional-expectations','Professional expectations to review',[
        'Orientation should cover dress and hygiene, work behavior, personal cellphone and social media use, boundaries and how to raise a concern. Before applying company-specific rules, ask your supervisor which documents and contact routes are current.',
        'Practice example: pause a personal message, give the client your attention, and ask which work channel to use if you need to reach the office.'
      ],['C','A','R'],['1.60','1.70','4.200','draft-attendance','draft-dress','draft-phone','draft-boundaries'],'Pending JWR Review')
    ]},
    {id:'home-care', title:'Understanding Home Care', summary:'Recognize service types and use the individual service plan to decide what is assigned.', lessons:[
      academyLesson('service-types','Service types in everyday language',[
        'Personal care supports everyday self-care. Homemaking supports household routines. Companionship means social contact and activities. Respite gives a regular caregiver time away. Friendly reassurance is a check-in. Chore services address designated household upkeep.',
        'These descriptions help you recognize the categories. A service label does not establish your assignment. Check the individual plan and ask your supervisor if a requested task is missing or unclear.'
      ],['C','A','R'],['2.10','2.10.10','2.10.20','2.10.30','2.10.40','2.10.50','2.10.60']),
      academyLesson('daily-living','ADLs, IADLs and client independence',[
        'Activities of daily living, or ADLs, are basic self-care activities such as bathing and dressing. Instrumental activities of daily living, or IADLs, are activities such as planning meals and managing household routines.',
        'Ask what the client prefers to do independently and where they want help. A request for a task involving special training, a change in the plan or unclear authorization goes to the supervisor.'
      ],['C','R','E'],['2.10','2.10.10','2.10.20'])
    ]},
    {id:'client-rights', title:'Client Rights and Protection', summary:'Respect choice, protect information and raise concerns through approved channels.', lessons:[
      academyLesson('dignity-and-choice','Dignity, independence and refusal',[
        'Ask permission, explain what you are offering and listen to the client’s answer. If a client wants to wait or decline, acknowledge their choice and check the service plan for the next step. Document what happened, including care still pending, so the next caregiver can follow through.',
        'Practice example: Alex says the shower felt rushed last time. Ask when and how they would like help. If they still decline after breakfast, leave an accurate handoff and ask who will follow up.'
      ],['A','R','E'],['3.20','3.30','draft-refusal']),
      academyLesson('privacy-and-concerns','Privacy, property and reporting concerns',[
        'Verify who is authorized before sharing client information. Use the approved work channel and a private setting for a handoff. If a client asks you to handle finances, gifts or property and the instruction is unclear, pause and check with your supervisor.',
        'Take a concern about possible abuse, neglect or financial exploitation seriously. Actual reporting recipients, deadlines, documentation and escalation steps require JWR verification before they are taught or scored.'
      ],['A','R','E'],['3.210.40','3.210.10','3.180','3.160','3.140','3.140.10','3.140.20','draft-boundaries','external-reporting'],'Pending JWR Review')
    ]},
    {id:'health-safety', title:'Health and Safety', summary:'Recognize hazards, stay within your role and separate knowledge from skills verification.', lessons:[
      academyLesson('hazard-awareness','Spot hazards before care starts',[
        'Practice recognizing spills, used supplies, blocked paths and unsafe equipment. Pause when something is unsafe or you do not have the training or supplies for the assigned task. Use the approved safety instructions in the service plan and request help.',
        'Hand hygiene, protective equipment, infection control, bloodborne pathogens and exposure response each need approved procedures and demonstration where required. This lesson covers recognition and escalation.'
      ],['C','A','R'],['draft-infection','draft-bloodborne','draft-falls','external-safety']),
      academyLesson('role-and-competency','Health changes and tasks requiring verification',[
        'Practice recognizing a change from the client’s usual condition and locating the approved response plan and help route. Training on falls, diabetes, dementia, emergencies, mobility and medication safety requires JWR review of the applicable plan, role, preparation and supervision.',
        'Skills involving equipment, transfers, medication tasks or specialized precautions require supervisor confirmation of role and demonstrated competency. An online result records knowledge practice.'
      ],['C','A','R','E'],['3.150','draft-emergency','draft-dementia','draft-diabetes','draft-mobility','external-scope'],'Pending JWR Review')
    ]},
    {id:'simulations', title:'Realistic Caregiver Simulations', summary:'Practice the existing fictional home visits and see how decisions affect Alex.', lessons:[
      academyLesson('simulation-orientation','Enter the visit prepared',[
        'Start with the client profile and service plan. In the home, read the clues, choose a response, see the consequences and ask Taylor Reed for coaching when useful. Review your visit record and the handoff before trying the knowledge questions.',
        'For a meaningful retry, notice what Alex says or does differently and what still needs to be documented or carried into the handoff.'
      ],['C','A','R','E'],['1.70','2.10','3.180'])
    ]},
    {id:'shift', title:'Completing a JWR Shift', summary:'Practice a complete shift from preparation through documentation and handoff.', lessons:[
      academyLesson('prepare-and-begin','Before arrival and at the door',[
        'Review the assignment and service plan. Prepare what the plan calls for, confirm you know how to reach the supervisor, and use the training clock-in when you actually arrive. Greet the client, explain what you plan to do and ask permission.',
        'During the visit, follow the assigned plan, support independence and raise unexpected issues through the approved work process.'
      ],['C','A','R','E'],['1.50','1.60','1.70','2.10']),
      academyLesson('document-and-handoff','Document, clock out and follow through',[
        'Write down what actually happened and when. Include declined or unfinished care and who will follow up. Give the handoff privately, ask the next caregiver to confirm the next action, and use the training clock-out at the end of the visit.',
        'The Academy uses fictional examples to introduce visit documentation and verification. To teach the real AxisCare workflow, JWR needs to approve training screens, device steps and correction routes.'
      ],['C','A','R'],['3.210.10','3.180','external-evv','revision-clock'])
    ]},
    {id:'final', title:'Final Orientation Assessment', summary:'Review decisions, record policy acknowledgment and separate knowledge from supervisor sign-off.', lessons:[
      academyLesson('review-orientation','Prepare for the orientation check',[
        'Review CARE, client choice, scope, privacy, communication and factual handoff notes. Apply them to the short situations in the practice knowledge assessment.',
        'The full orientation record will distinguish knowledge results, the policy version acknowledged and the supervisor’s separate skills verification. Acknowledgment means the learner received the applicable policy version.'
      ],['C','A','R','E'],['draft-orientation','draft-competency','draft-acknowledgments'])
    ]},
    {id:'continuing', title:'Continuing Education', summary:'Return for recurring training, skill development and assigned follow-up.', lessons:[
      academyLesson('continuing-plan','Keep a record of continuing development',[
        'Use training records to see what you completed and what proof HR received. Course assignments, renewal intervals and any corrective training depend on the approved pathway and your role. Ask HR which CMH platform and proof requirements apply.',
        'Possible learning includes supervisor coaching after an observed shift, refresher practice after a documentation review or another scenario to build confidence. Leadership reviews recognition and any proposed incentives.'
      ],['C','A','E'],['7.10','draft-continuing','draft-competency'])
    ]}
  ],
  statuses:[
    'Existing JWR policy',
    'Proposed policy revision',
    'Proposed new policy',
    'External regulatory requirement requiring verification',
    'Pending leadership approval',
    'Approved and active policy',
    'Archived policy'
  ],
  policies:[
    academyPolicy('1.10','Mission, Vision and Values','Organization and administration',['welcome'],'Obtain the referenced Mission, Vision and Values Statement form and confirm the current review and approval details.',{
      source:'1.10 Mission, Vision & Values.doc', sourcePage:'Page 1 of 1', effectiveDate:'2008-06-05'
    }),
    academyPolicy('1.50','Operating and service hours','Organization and administration',['employee','shift'],'Confirm current office and service hours, after-hours coverage, contact channel and fallback.'),
    academyPolicy('1.60','Staffing and staff structure','Organization and administration',['employee','shift'],'Verify current job titles, reporting lines, availability and backup coverage.'),
    academyPolicy('1.70','Roles and responsibilities of Manager/Administrator','Organization and administration',['employee','simulations','shift'],'Confirm the current designated roles, supervisor access and escalation route. Verify completeness because the supplied copy shows a page 2 of 3 footer.',{
      source:'1.70 Roles & Responsibilities of Manager, Administrator.doc', sourcePage:'Supplied copy shows a page 2 of 3 footer', effectiveDate:'2008-05-06'
    }),
    academyPolicy('2.10','Services Provided','Scope of services',['home-care','simulations','shift'],'Confirm current services, caregiver authorization and scope limits by role.'),
    academyPolicy('2.10.10','Personal Care Services','Scope of services',['home-care'],'Verify permitted tasks, training prerequisites, supervision and escalation.'),
    academyPolicy('2.10.20','Homemaker Services','Scope of services',['home-care'],'Confirm approved household tasks, exclusions and individual plan limits.'),
    academyPolicy('2.10.30','Companion/Sitter Services','Scope of services',['home-care'],'Clarify companionship, monitoring expectations and service-plan boundaries.'),
    academyPolicy('2.10.40','Respite Services','Scope of services',['home-care'],'Confirm assignment scope and continuity expectations during respite.'),
    academyPolicy('2.10.50','Friendly Reassurance Services','Scope of services',['home-care'],'Verify listed contacts, documentation and the missed-contact escalation route.'),
    academyPolicy('2.10.60','Chore Services','Scope of services',['home-care'],'Confirm approved chores, physical limits and when to decline or seek help.'),
    academyPolicy('3.210.40','Client Access to Information','Service delivery and client care',['client-rights'],'Confirm the current information-access and identity-verification process.'),
    academyPolicy('3.210.10','Records Kept in Clients’ Homes','Service delivery and client care',['client-rights','shift'],'Check how historical home records coexist with today’s digital documentation and access controls.'),
    academyPolicy('3.180','Confidentiality and Privacy of Client Information','Service delivery and client care',['client-rights','simulations','shift'],'Verify approved channels, record access, device handling and cybersecurity provisions.'),
    academyPolicy('3.160','Client Abuse','Service delivery and client care',['client-rights'],'Verify thresholds, Michigan and CMH reporting duties, timeframes, recipients and follow-up.'),
    academyPolicy('3.150','Safe Storage of Medications','Service delivery and client care',['health-safety'],'Separate safe storage, assistance and administration. Confirm the authorized role, training, supervision and escalation for each.'),
    academyPolicy('3.140','Managing Clients’ Finances and Property','Service delivery and client care',['client-rights'],'Confirm limits on handling money, gifts, purchases, receipts and client property.'),
    academyPolicy('3.140.10','Legal Issues Regarding Clients’ Finances and Property','Service delivery and client care',['client-rights'],'Confirm legal and contractual requirements with JWR’s appropriate reviewer.'),
    academyPolicy('3.140.20','Allegations of Financial/Property Misuse','Service delivery and client care',['client-rights'],'Verify the reporting channel, evidence preservation and follow-up process.'),
    academyPolicy('3.20','Client Notification of Change in Service','Service delivery and client care',['client-rights','shift'],'Confirm who may communicate changes, how they are recorded and whether the process varies by service.'),
    academyPolicy('3.30','Withdrawal and Termination of Services','Service delivery and client care',['client-rights'],'Verify notice, authorization and continuity requirements. Distinguish a declined task from ending services.'),
    academyPolicy('4.200','Drugs and Alcohol','Human resources',['employee'],'Verify reporting and supervisory instructions, including possible impairment and immediate safety concerns.'),
    academyPolicy('7.10','Continuous Quality Improvement','Quality and risk management',['continuing'],'Confirm active version, forms, timing, responsible roles and measures before implementing the production workflow.',{
      source:'JWR policy inventory and CQI summary in the CARE Academy expansion brief', effectiveDate:'2017-09-26'
    }),
    academyPolicy('revision-clock','Timekeeping and visit documentation','Modernization',['shift'],'Check historical paper timesheet references against approved AxisCare visit verification, downtime and correction procedures.',{source:'CARE Academy expansion brief',status:'Proposed policy revision'}),
    academyPolicy('external-scope','Authorization, scope and medication requirements','External verification',['home-care','health-safety'],'Verify role, task, training, supervision and payer or contract requirements.',{source:'Verification requested in the CARE Academy expansion brief',status:'External regulatory requirement requiring verification'}),
    academyPolicy('external-reporting','Michigan and CMH reporting requirements','External verification',['client-rights'],'Verify applicable reporting thresholds, deadlines and approved channels before generating scored material.',{source:'Verification requested in the CARE Academy expansion brief',status:'External regulatory requirement requiring verification'}),
    academyPolicy('external-evv','Electronic visit verification requirements','External verification',['shift'],'Verify which services and workflows are subject to visit verification and what corrections and fallback methods are approved.',{source:'Verification requested in the CARE Academy expansion brief',status:'External regulatory requirement requiring verification'}),
    academyPolicy('external-safety','Workplace safety and exposure requirements','External verification',['health-safety'],'Verify the environmental safety and exposure control requirements relevant to each role.',{source:'Verification requested in the CARE Academy expansion brief',status:'External regulatory requirement requiring verification'}),
    academyPolicy('external-attendance','Attendance and protected sick time requirements','External verification',['employee'],'Review attendance expectations alongside current protected leave requirements before scoring policy-specific details.',{source:'Verification requested in the CARE Academy expansion brief',status:'External regulatory requirement requiring verification'}),
    ...academyDrafts.map(([id, title, ...moduleIds]) => academyPolicy(
      id, title, 'Proposed training and policy', moduleIds,
      'Confirm ownership, approved policy or guidance, required training, and review dates before assigning or scoring policy-specific content.',
      {source:'Proposed addition in the CARE Academy expansion brief', status:'Proposed new policy'}
    ))
  ],
  proposedTopics:academyDrafts.map(([, title]) => title),
  reviewPriorities:[
    'Medication assistance and administration','Caregiver scope of practice','Abuse, neglect and exploitation reporting',
    'Michigan and CMH reporting requirements','Electronic visit verification','AxisCare documentation',
    'Confidentiality and cybersecurity','Employee attendance and protected sick time','Bloodborne pathogens',
    'Employee safety','Emergency response'
  ],
  finalAssessment:{id:'jwr-orientation-practice', version:'0.1', minPassing:4, status:'Practice content'},
  finalQuestions:[
    {
      prompt:'Alex says, “I’d rather wait until after breakfast.” What reinforces the client’s dignity and choice?',
      choices:['Ask what time works, then check back as agreed.','Start the shower immediately to keep your schedule.','Mark the shower complete and move on.'],
      answer:0,
      explanation:'Agreeing on a time and following through supports Alex’s independence and reflects Respectful and Accountable care.'
    },
    {
      prompt:'The client asks you to perform a task that is missing from the service plan. What is the next step?',
      choices:['Agree if the client says another caregiver did it.','Check the plan and ask the supervisor to clarify the assignment.','Ask a visitor to approve the change.'],
      answer:1,
      explanation:'Checking the plan and seeking clarification keeps the work within your assignment.'
    },
    {
      prompt:'Someone at the door asks what services Alex received today. What should you do?',
      choices:['Summarize the visit without mentioning a diagnosis.','Ask them to repeat the question in front of Alex.','Check the approved contact instructions before sharing information.'],
      answer:2,
      explanation:'Verify who can receive information before sharing. Respectful care protects privacy.'
    },
    {
      prompt:'A road closure will make you late. What best demonstrates Accountability?',
      choices:['From a safe place, tell the office your estimate and update it if it changes.','Record the scheduled start time and explain later.','Wait until arrival because the delay is outside your control.'],
      answer:0,
      explanation:'Early, accurate communication gives the office time to respond and prepare the client.'
    },
    {
      prompt:'Care is still pending when the next caregiver arrives. What makes the handoff useful?',
      choices:['Tell them you nearly finished and leave.','Say what happened, describe what is pending and confirm who will follow up.','Mark everything complete so the record closes on time.'],
      answer:1,
      explanation:'An accurate record and a confirmed follow-up owner keep the client from being left without the next step.'
    }
  ],
  skills:[
    {id:'skill-mobility',title:'Mobility and equipment observation',items:['Confirm the task is assigned and the approved plan is available.','Confirm equipment, training and supervision prerequisites.','Observe communication, permission and appropriate escalation.','Record the demonstrated competency and any limits or follow-up.'],status:'Pending JWR Review'},
    {id:'skill-infection',title:'Infection prevention and exposure control observation',items:['Confirm the approved procedure and supplies for the assignment.','Observe the assigned steps against the current supervisor checklist.','Observe when the learner stops and asks for help.','Record demonstration evidence and any retraining needed.'],status:'Pending JWR Review'},
    {id:'skill-medication',title:'Medication role and authorization verification',items:['Verify the learner’s authorized role and assignment.','Verify completed training and required supervision.','Record the authorized task and scope limits after supervisor review.','Record any restriction or follow-up.'],status:'Pending JWR Review'},
    {id:'skill-shift',title:'Shift documentation and handoff observation',items:['Observe preparation and service plan review.','Confirm visit times and factual documentation in the training environment.','Check that declined and pending care are recorded.','Ask the learner to verify the handoff owner and next action.'],status:'Pending JWR Review'}
  ],
  cqi:{
    source:'Policy 7.10 Continuous Quality Improvement, effective September 26, 2017 as described in the JWR expansion brief.',
    status:'Pending JWR Review',
    steps:[
      {title:'Plan',text:'Identify a specific issue from client feedback, incidents, performance or record reviews. Set a baseline and choose a measure.'},
      {title:'Do',text:'Assign targeted coaching, training or another process improvement. Record the owner and due date.'},
      {title:'Check',text:'Compare follow-up results with the baseline and examine what changed for the client.'},
      {title:'Act',text:'Keep the improvement if it worked. Revise and retest it if it fell short.'}
    ],
    activities:['Pre-employment screening','Orientation and quality improvement training','Regular caregiver supervision','Semiannual or annual practical skills assessments','Regular in-home supervisory visits','Client satisfaction surveys','Complaint and incident reviews','Quarterly client documentation audits','Quarterly supervisor report reviews','Corrective actions and evaluations'],
    targets:[
      {measure:'On-time arrival',target:'98%'},
      {measure:'Client satisfaction',target:'95%'},
      {measure:'Required training compliance',target:'100%'},
      {measure:'Shift documentation completion',target:'100%'},
      {measure:'Minimum orientation assessment score',target:'80%'},
      {measure:'Scheduled quarterly record audits completed',target:'100%'}
    ]
  },
  sourceGaps:[
    'The three scanned sets named JWR Health Services.pdf, JWR Health Services(2).pdf and JWR Health Services(5)(1).pdf were not present in the available attachments, Downloads or iCloud Drive search. Exact scan and page references, appendices, revision histories and approval signatures remain unverified.',
    'The supplied Policy 1.10 refers to a separate Mission, Vision and Values Statement. Obtain that form and the current approved value wording.',
    'The supplied Policy 1.70 shows a page 2 of 3 footer. Verify the complete approved copy and current designated roles.',
    'The expansion brief provides September 26, 2017 for Policy 7.10 and describes its quality activities. Obtain the signed policy, its forms and the current review schedule.',
    'Confirm current staffing chart, office and after-hours contact routes, authorization by role, approved emergency plans, required reporting routes and any client-home forms.',
    'Review the learning modules and policy references before employee use. CARE follows the current Academy brief.'
  ],
  roadmap:[
    {title:'Phase 1 · Academy foundation and orientation',text:'Learning hub, orientation, decisions, assessment history and supervisor review.'},
    {title:'Phase 2 · Essential caregiver training',text:'Fundamentals, external evidence and observed skills.'},
    {title:'Phase 3 · Specialized learning center',text:'Specialized practice and continuing education.'},
    {title:'Phase 4 · Professional development',text:'Internal recognition, learning recommendations and advanced reporting.'},
    {title:'Phase 5 · Employee resources and expansion',text:'Approved document search, optional companion, integrations and other departments.'}
  ]
};
