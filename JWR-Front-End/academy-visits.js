/* CARE Academy visit content. Load after data.js and before app.js. */
{
  const alex = {
    name: 'Alex',
    background: 'Alex lives at home and receives scheduled support with daily routines.',
    preference: 'Ask before helping. Give Alex time to decide and explain each step.',
  };
  const practiceVersion = '1.0';
  const existingMetadata = [
    {
      id: 'shower-choice',
      profile: {...alex, home: 'The front door leads into the living room. Breakfast is in the kitchen.'},
      servicePlan: [
        'Review Alex’s preference before offering personal care.',
        'Alex can choose to revisit a shower after breakfast. Record what was offered and accepted.',
        'Share any unfinished care and the follow-up owner at shift handoff.',
      ],
      policyRefs: ['2.10.10', '3.210.10'],
      care: ['C', 'A', 'R', 'E'],
      stepCare: [['E', 'R'], ['C', 'R'], ['R', 'A'], ['A', 'C']],
    },
    {
      id: 'kitchen-safety',
      profile: {...alex, home: 'A narrow kitchen walkway connects the sink and dining chair.'},
      servicePlan: [
        'Check the walking route and share any concern with Alex before starting the activity.',
        'Use approved safety and infection prevention procedures for any cleanup within your role.',
        'Keep unfinished care and hazards visible in the handoff.',
      ],
      policyRefs: ['2.10.10', '2.10.20', '7.10'],
      care: ['C', 'A', 'R', 'E'],
      stepCare: [['C', 'R'], ['C', 'A'], ['R', 'E'], ['A', 'C']],
    },
    {
      id: 'private-handoff',
      profile: {...alex, home: 'Jamie is outside the front door. The next caregiver is in the living room.'},
      servicePlan: [
        'Check the designated contact list for this fictional visit before sharing information.',
        'Share care information privately with authorized staff.',
        'Confirm who is doing any pending follow-up.',
      ],
      policyRefs: ['3.180', '3.210.10'],
      care: ['C', 'A', 'R', 'E'],
      stepCare: [['R', 'E'], ['R', 'C'], ['A', 'R'], ['A', 'C']],
    },
    {
      id: 'running-late',
      profile: {...alex, home: 'Alex expects a 9:00 visit. The route to the house is delayed.'},
      servicePlan: [
        'Use the practice phone to communicate from a safe place and update your estimate.',
        'Use fictional visit verification details at Alex’s home.',
        'Record actual service times in the practice record.',
      ],
      policyRefs: ['1.50', '1.60', '3.20', '3.210.10'],
      care: ['C', 'A', 'R', 'E'],
      stepCare: [['A', 'C', 'E'], ['A', 'E'], ['A', 'C'], ['A', 'R']],
    },
    {
      id: 'outside-plan',
      profile: {...alex, home: 'Alex can talk privately with you in the living room.'},
      servicePlan: [
        'Check how Alex wants to receive information.',
        'Changing medication doses is outside the scope of this fictional visit. Ask Taylor for support.',
        'Record what Alex requested and the agreed follow-up.',
      ],
      policyRefs: ['2.10', '2.10.10', '3.150', '3.210.10'],
      care: ['C', 'A', 'R', 'E'],
      stepCare: [['E', 'R'], ['C', 'R'], ['A', 'C'], ['E', 'R'], ['A', 'C']],
    },
  ];
  // An older browser-cached copy of the five original visits had no IDs.
  if(CONTENT.visits.length===existingMetadata.length && CONTENT.visits.every(visit=>!visit.id)){
    CONTENT.visits.forEach((visit,index)=>{visit.id=existingMetadata[index].id;});
  }
  for (const metadata of existingMetadata) {
    const {stepCare, ...fields} = metadata;
    const visit = CONTENT.visits.find(item => item.id === metadata.id);
    Object.assign(visit, fields, {version: practiceVersion});
    visit.steps.forEach((step, i) => { step.care = stepCare[i]; });
  }

  const option = (text, reaction, why, good, effect = {}, coach) => ({text, reaction, why, good, effect, coach});
  const question = (text, right, alternatives, explanation) => ({
    text,
    options: [right, ...alternatives],
    correct: 0,
    explanation,
  });
  // Preserve the original late-arrival practice while leaving attendance
  // notice periods and exceptions for JWR's policy review.
  const lateVisit = CONTENT.visits.find(visit => visit.id === 'running-late');
  lateVisit.questions[3] = question(
    'You know in advance you may need time off. What supports dependable coverage?',
    'Check the current procedure and raise the request through the designated office channel.',
    ['Wait until the client expects you.', 'Assume the schedule was updated without checking.'],
    'Early communication through the designated channel gives the office time to plan coverage.'
  );
  lateVisit.questions[4] = question(
    'Why does the office need an update if you cannot cover the visit?',
    'So it can plan coverage and tell the client what to expect.',
    ['So the scheduled times can be copied into the visit record.', 'So the client can arrange a replacement caregiver alone.'],
    'A timely update helps maintain continuity. The visit record should reflect what actually happened.'
  );
  const privateRecordClue = [
    'Visit record',
    'Note what you observed, what you did, what remains open, and who will follow up. Share care details only with authorized people.',
  ];
  const practicePhoneClue = [
    'Practice phone',
    'The phone is part of the fictional scene. Discuss a concern with Taylor and use the response described in the visit.',
  ];

  const morningCare = {
    id: 'morning-care',
    title: 'Morning care visit',
    tag: 'A steady start',
    desc: 'Help Gloria keep her morning routine while staying within the service plan.',
    profile: {
      name: 'Gloria Ellis',
      background: 'Gloria is a retired school secretary. She likes to read the local paper over breakfast and do the parts of her routine she can manage herself.',
      preference: 'Call her Gloria and ask before moving her things or helping with personal care.',
      home: 'A table by the kitchen window is set for breakfast. Gloria keeps a sweater on the living room chair.',
    },
    servicePlan: [
      'This fictional visit includes preparing the breakfast Gloria picks and setting out her chosen clothes.',
      'Ask whether she wants help with any part of the assigned routine. Gloria prefers to do what she can herself.',
      'Record the support actually provided and pass on any pending item.',
    ],
    policyRefs: ['2.10', '2.10.10', '2.10.20', '3.210.10'],
    care: ['C', 'A', 'R', 'E'],
    clues: [
      ['Care plan', 'Set out Gloria’s chosen clothes and help prepare the breakfast she requests. Ask which parts she wants to do herself.'],
      ['Kitchen checklist', 'The table is clear. Ask Gloria where she wants her breakfast and newspaper placed.'],
      ['Contact instructions', 'Taylor can clarify the service plan. Share Gloria’s visit details with authorized care staff.'],
      privateRecordClue,
      practicePhoneClue,
    ],
    steps: [
      {
        room: 'Front door', speaker: 'Gloria', care: ['C', 'R'],
        line: 'You’re here right on time. I’m Gloria. How do you usually get started?',
        hint: 'Introduce yourself, ask to come in, and check the service plan with Gloria before starting.',
        choices: [
          option('Introduce yourself, ask to come in, and confirm Gloria’s plan.',
            'Gloria welcomes you in and points to the kitchen table where she likes to review her morning.',
            'A predictable, respectful opening helps Gloria understand who is there and what support is planned.', true, {welcome: 'confirmed'}),
          option('Walk through the open door and start setting out what you think she’ll need.',
            'Gloria stops at the doorway. “I’d like to know what you’re here to do first.”',
            'An open door does not tell you which tasks or support Gloria is ready for.', false, {welcome: 'rushed'},
            'Pause at the door. Introduce yourself and ask if Gloria is ready to look at the plan with you.'),
        ],
      },
      {
        room: 'Kitchen', speaker: 'Gloria', care: ['R', 'E'],
        line: 'I’d like oatmeal. I can stir it if you leave the bowl where I can reach it.',
        branches: [{key: 'welcome', value: 'rushed', line: 'Before you get started, can we slow down? I can stir the oatmeal myself if you leave the bowl where I can reach it.'}],
        hint: 'Ask where she wants the bowl and agree on what to do together.',
        choices: [
          option('Ask where Gloria wants the bowl and let her do the part she’s comfortable doing.',
            'Gloria points to her preferred spot and smiles. “I like doing this bit myself.”',
            'Letting Gloria direct a familiar part of the routine supports independence.', true, {breakfast: 'prepared together'}),
          option('Finish the whole breakfast without asking so the visit moves faster.',
            'Gloria puts down her spoon. “I can usually do more than that.”',
            'Efficiency can come at the cost of the client’s involvement.', false, {breakfast: 'prepared without Gloria’s input'}),
        ],
      },
      {
        room: 'Living room', speaker: 'Gloria', care: ['R', 'E'],
        line: 'Could you set the blue sweater on the chair? I’d like to get dressed myself.',
        branches: [{key: 'breakfast', value: 'prepared without Gloria’s input', line: 'I don’t want you doing the dressing for me, too. Could you just put my blue sweater on the chair?'}],
        hint: 'Respect the help Gloria asked for and give her space to finish.',
        choices: [
          option('Place her sweater where she asked and give her privacy.',
            'Gloria thanks you. She says she’ll let you know if she wants more help later.',
            'Offer the support Gloria requested and preserve her independence and privacy.', true, {dressing: 'sweater set out; no hands-on dressing'}),
          option('Tell Gloria you’ll dress her now because there’s an appointment later.',
            'Gloria holds onto the sweater and asks you to stop.',
            'A schedule does not remove the need to ask permission and respect Gloria’s choice.', false, {dressing: 'Gloria declined unwanted help'}),
        ],
      },
      {
        room: 'Shift handoff', speaker: 'Next caregiver', care: ['A', 'C'],
        line: 'What support did Gloria receive this morning?',
        hint: 'Describe what you actually did and the preferences the next caregiver needs to know.',
        choices: [
          option('Record the help you actually provided and how Gloria wanted to participate.',
            'The next caregiver reads the notes and asks Gloria how she would like to continue.',
            'A specific record carries useful information into the next shift.', true, {handoff: 'actual support and preference shared'}),
          option('Mark the whole routine complete and leave the details blank.',
            'The next caregiver cannot tell which help Gloria received or what she did herself.',
            'A blanket completion does not show what care was actually provided.', false, {handoff: 'support details missing'}),
        ],
      },
    ],
    questions: [
      question('What helps Gloria feel comfortable at the start of the visit?', 'Introduce yourself, ask to enter, and review the service plan together.', ['Begin the usual routine immediately.', 'Wait until the end to explain why you are there.'], 'A clear greeting and plan review support choice and consistency.'),
      question('How can the caregiver support Gloria’s independence at breakfast?', 'Ask how she wants to participate and help with the remaining steps.', ['Do every part of breakfast to save time.', 'Assume she wants to prepare everything alone.'], 'Ask what Gloria can and wants to do before deciding how much help to provide.'),
      question('What should the caregiver do when Gloria asks for help setting out her sweater?', 'Set it out where she asks and give her privacy to dress.', ['Take over dressing because the sweater is already out.', 'Choose a different outfit without asking.'], 'Match help to what Gloria requests within the fictional service plan.'),
      question('Which visit record is most useful?', 'One that describes what support was provided and any pending task.', ['One that marks every planned item complete.', 'One that only says “usual visit.”'], 'A specific, honest record helps the next caregiver understand the visit.'),
      question('Gloria asks for help with a task you cannot find in the plan. What is a good next step?', 'Clarify the request and check with Taylor before agreeing to it.', ['Do it once and ask afterward.', 'Treat the request as assigned because Gloria asked.'], 'Confirm that a task is within the assigned role before promising to do it.'),
    ],
  };

  const dementiaCare = {
    id: 'dementia-care',
    title: 'Dementia care',
    tag: 'Communication and choice',
    desc: 'Listen when Leon becomes frustrated and help him feel heard and comfortable.',
    profile: {
      name: 'Leon Ward',
      background: 'Leon is a retired delivery driver living with dementia. He enjoys jazz and looking at family photographs.',
      preference: 'Introduce yourself at every visit. Give him time to answer and ask one question at a time.',
      home: 'A radio is playing in the living room. Leon keeps a family album on the end table.',
    },
    servicePlan: [
      'Offer companionship and help set out Leon’s afternoon snack if he wants it.',
      'Offer a quiet conversation when Leon wants less noise.',
      'Contact Taylor if a new safety concern comes up or Leon’s support needs change.',
    ],
    policyRefs: ['2.10.30', '3.180', '3.210.10'],
    care: ['C', 'A', 'R', 'E'],
    sources: [{label: 'Alzheimer’s Association communication guidance', url: 'https://www.alz.org/help-support/caregiving/daily-care/communications'}],
    clues: [
      ['Care plan', 'Offer companionship and set out a snack if Leon wants it. Ask before changing his surroundings.'],
      ['Room checklist', 'The radio is on and a tote bag narrows the route to the door. Mention what you noticed and offer to help with the route.'],
      ['Contact instructions', 'Taylor is available in this fictional visit to discuss changes and safe next steps.'],
      privateRecordClue,
      practicePhoneClue,
    ],
    steps: [
      {
        room: 'Front door', speaker: 'Leon', care: ['R', 'E'],
        line: 'I don’t know you. My brother usually stops by at this time.',
        hint: 'Give your name and purpose. Listen to what Leon is telling you without debating his memory.',
        choices: [
          option('Introduce yourself, acknowledge that Leon expected his brother, and ask if he wants to talk.',
            'Leon pauses. “All right. You can sit by the window.”',
            'A calm introduction and acknowledgment give Leon time to decide how to engage.', true, {approach: 'calm'}),
          option('Tell Leon you’ve met before and ask him to remember yesterday’s visit.',
            'Leon steps back and repeats more loudly that he doesn’t know you.',
            'Pressing someone to recall a detail can make a tense exchange harder.', false, {approach: 'pressed'},
            'Give Leon some space. Start again with your name and a calm acknowledgment.'),
        ],
      },
      {
        room: 'Living room', speaker: 'Leon', care: ['E', 'R'],
        line: 'It’s hard to hear over the radio. I don’t want any snack right now.',
        branches: [{key: 'approach', value: 'pressed', line: 'Too much is happening at once. I don’t want a snack and I don’t want more questions.'}],
        hint: 'Accept Leon’s choice and offer one simple option for making the room quieter.',
        choices: [
          option('Accept his answer and ask whether he’d like you to turn down the radio.',
            'Leon nods at the radio. “A little quieter would help.”',
            'A single question lowers the pressure and lets Leon decide what to change.', true, {snack: 'declined; quieter room requested'}),
          option('Set the snack in front of Leon and keep asking him to take a bite.',
            'Leon pushes the plate away and stops talking.',
            'Leon’s refusal deserves to be heard. Repeated prompts can increase frustration.', false, {snack: 'declined; repeated prompting'}),
        ],
      },
      {
        room: 'Front door', speaker: 'Leon', care: ['C', 'E', 'R'],
        line: 'Can I see who just pulled up? That bag is in my way.',
        branches: [{key: 'snack', value: 'declined; repeated prompting', line: 'Please move back. I want to look out the window, but the bag is in the way.'}],
        hint: 'Offer to clear the path with Leon’s agreement. Focus on the specific hazard, not on assumptions about what he can do.',
        choices: [
          option('Ask permission to move the bag and give Leon space to choose where to look.',
            'Leon points to a spot for the bag and chooses to look through the window.',
            'Addressing the obstacle and respecting choice preserves both safety and control.', true, {path: 'bag moved with permission'}),
          option('Tell Leon he should stay seated and leave the bag in the walkway.',
            'Leon feels dismissed and the walkway is still narrow.',
            'Telling Leon what to do leaves the environmental hazard in place.', false, {path: 'hazard unresolved'}),
        ],
      },
      {
        room: 'Shift handoff', speaker: 'Taylor Reed', care: ['A', 'C'],
        line: 'Tell me what Leon said and what support helped during the visit.',
        hint: 'Record what you saw and heard, including whether any safety concern remains open.',
        choices: [
          option('Describe the response to the visit, the snack refusal, and the status of the pathway.',
            'Taylor makes sure the next caregiver knows Leon may prefer a quieter start and whether the route still needs attention.',
            'Observable facts and a clear status make the handoff actionable.', true, {handoff: 'preferences and pathway status reported'}),
          option('Write that Leon was difficult and leave the details out.',
            'Taylor cannot tell what upset Leon or whether the route needs attention.',
            'Labels do not tell the next caregiver what happened or how they can help.', false, {handoff: 'observations omitted'}),
        ],
      },
    ],
    questions: [
      question('How should you respond when Leon says he is expecting someone else?', 'Acknowledge what he says and introduce yourself calmly.', ['Quiz him about yesterday’s visit.', 'Insist that he remember your name.'], 'A calm acknowledgment can lower pressure without arguing about memory.'),
      question('Which approach gives Leon time to respond?', 'Ask one clear question and wait for his answer.', ['Ask several questions in a row.', 'Repeat the same request more loudly.'], 'A quieter exchange and focused question make it easier to participate.'),
      question('Leon declines the snack. What should the visit record say?', 'He declined the offered snack.', ['The snack was completed.', 'He was being difficult.'], 'Record the client’s actual response in neutral language.'),
      question('What makes the narrow walkway an issue?', 'The bag presents a specific, visible hazard.', ['Leon’s diagnosis is enough to determine what is safe.', 'The walkway only matters at the end of the visit.'], 'Report the hazard you can observe and ask about an appropriate response.'),
      question('What helps the next caregiver?', 'A private handoff with what happened, what helped, and any open concern.', ['A general comment that Leon was upset.', 'Sharing a photo of the visit with family without checking authorization.'], 'Concrete details support continuity and preserve privacy.'),
    ],
  };

  const diabetesAwareness = {
    id: 'diabetes-awareness',
    title: 'Diabetes awareness',
    tag: 'Notice and escalate',
    desc: 'Notice a sudden change, explain what you see, and get appropriate help.',
    profile: {
      name: 'Rosa Vega',
      background: 'Rosa lives with diabetes and manages it with her healthcare team. She likes to plan her own meals.',
      preference: 'Use plain language, tell Rosa what you notice, and explain why you’re asking for help.',
      home: 'Rosa is at the kitchen table. The practice emergency card is beside the phone.',
    },
    servicePlan: [
      'This visit covers companionship and putting away groceries. Medication support and health measurements are outside this learner’s fictional assignment.',
      'If there is a sudden medical concern, use the approved emergency plan and obtain appropriate emergency assistance. Notify Taylor as soon as it is safe.',
      'Record what you observed, when it started, and who responded.',
    ],
    policyRefs: ['2.10', '3.150', '3.210.10'],
    care: ['C', 'A', 'R', 'E'],
    sources: [{label: 'CDC information on low blood sugar', url: 'https://www.cdc.gov/diabetes/about/low-blood-sugar-hypoglycemia.html'}],
    clues: [
      ['Care plan', 'Companionship and groceries are assigned. Clinical tasks are outside this learner’s fictional role.'],
      ['Emergency plan clue', 'This exercise uses a simulated emergency contact. In a real visit, use the approved client emergency plan and seek emergency help when needed.'],
      ['Contact instructions', 'The simulated emergency contact handles the urgent situation. Taylor receives the status update.'],
      privateRecordClue,
      practicePhoneClue,
    ],
    steps: [
      {
        room: 'Kitchen', speaker: 'Rosa', care: ['E', 'R'],
        line: 'Something feels off. My hands are shaking, and I’m having trouble following what you’re saying.',
        hint: 'Pause the routine. Speak clearly, listen, and focus on the change you can see and hear.',
        choices: [
          option('Pause the groceries, acknowledge Rosa’s concern, and note the sudden change.',
            'Rosa hears you take her concern seriously. You can describe what changed.',
            'Observations and the client’s own words are useful when you ask for help.', true, {recognition: 'change noted'}),
          option('Attribute it to a long day and continue putting the groceries away.',
            'Rosa asks for help again. You have less detail about when the change started.',
            'An assumption can delay a useful response to a new concern.', false, {recognition: 'change overlooked'},
            'Pause, listen, and name what changed without guessing the cause.'),
        ],
      },
      {
        room: 'Kitchen', speaker: 'Rosa', care: ['C', 'A'],
        line: 'I need help. I’m getting more confused.',
        branches: [{key: 'recognition', value: 'change overlooked', line: 'Please stop what you’re doing. This keeps getting worse and I need help.'}],
        hint: 'This scene presents a sudden, worsening change. Seek appropriate emergency help using the fictional emergency plan, and stay within your assigned role.',
        choices: [
          option('Use the fictional emergency plan to obtain emergency help and describe the change.',
            'The simulated responder takes over the urgent response. You can remain available to share what you observed.',
            'Escalating a worsening concern brings appropriate help without assuming a diagnosis.', true, {response: 'emergency help contacted'}),
          option('Assume you know the cause and try to resolve it on your own.',
            'Rosa’s confusion continues. Appropriate help has not been contacted in the simulation.',
            'Guessing the cause can delay help and lead beyond this visit’s assigned role.', false, {response: 'emergency help pending'},
            'Use the fictional emergency plan to get appropriate emergency help now. This visit does not assign clinical treatment.'),
        ],
      },
      {
        room: 'Kitchen', speaker: 'Practice facilitator', care: ['R', 'E', 'A'],
        line: 'The simulated responder is available. What do you communicate?',
        branches: [{key: 'response', value: 'emergency help pending', line: 'Emergency help is still pending. The simulation pauses so you can correct course and contact help.'}],
        hint: 'If help is still pending, obtain it now. Share what Rosa said, the change you noticed, and when you noticed it.',
        choices: [
          option('Make sure help is contacted and share the facts, including when the change began.',
            'The responder repeats back the key details. Rosa hears a calm explanation of what’s happening.',
            'Clear, objective details help the responder act and keep Rosa informed.', true, {response: 'emergency help contacted', update: 'observations and timing shared'}),
          option('Tell everyone you know the diagnosis without sharing what you observed.',
            'The responder still needs the actual observations. The diagnosis is unconfirmed.',
            'A guessed diagnosis can obscure information needed to respond.', false, {update: 'observations missing'}),
        ],
      },
      {
        room: 'Shift handoff', speaker: 'Taylor Reed', care: ['A', 'C'],
        line: 'When it is safe to update me, what would you report and document?',
        hint: 'Distinguish what you observed from what you attempted. Include the status of emergency help and what remains open.',
        choices: [
          option('Report the observations, approximate time, actions taken, and the current status.',
            'Taylor can follow up on the incident and see what help was contacted or still needs confirmation.',
            'An accurate record identifies follow-up needs and preserves a useful account of the incident.', true, {handoff: 'observations, actions and status documented'}),
          option('Record “medical issue resolved” and leave the details out.',
            'Taylor cannot tell what happened or if any follow-up is still needed.',
            'Only document resolution if you have verified it.', false, {handoff: 'resolution unsupported'}),
        ],
      },
    ],
    questions: [
      question('Which information is most useful when reporting the change?', 'Rosa’s words, what you observed, and when it started.', ['A diagnosis you guessed from the circumstances.', 'Only that lunch was interrupted.'], 'Describe objective observations and timing without making a clinical diagnosis.'),
      question('What is the purpose of checking the plan in this scenario?', 'Identify the assigned role and the approved route for getting help.', ['Give yourself permission to add a new clinical task.', 'Decide what Rosa’s treatment should be.'], 'A service plan sets boundaries and directs you toward appropriate help.'),
      question('Where should an unresolved concern appear at handoff?', 'In the status and follow-up section of the practice record.', ['Only in an informal conversation outside work.', 'Nowhere until someone proves what caused it.'], 'The next person needs to know what is still open.'),
      question('Which entry is appropriate for the fictional visit?', '“Rosa reported feeling unwell. I observed a sudden change and recorded who was contacted.”', ['“Rosa always overreacts.”', '“Diagnosis confirmed” when nobody confirmed it.'], 'Objective language reports what happened without speculation.'),
      question('How can the caregiver show empathy during an unexpected change?', 'Speak calmly, explain the next step in plain language, and listen to Rosa.', ['Keep the client out of the conversation.', 'Tell Rosa she is mistaken before getting help.'], 'Calm, clear communication includes the client and helps reduce unnecessary distress.'),
    ],
  };

  const mobilityAssistance = {
    id: 'mobility-assistance',
    title: 'Wheelchair and mobility assistance',
    tag: 'Know your limits',
    desc: 'Support Jordan’s choices while working within the assigned mobility plan.',
    profile: {
      name: 'Jordan Brooks',
      background: 'Jordan works on crossword puzzles at the dining table and uses a wheelchair. They direct their usual mobility support.',
      preference: 'Ask before moving personal items or touching the wheelchair. Explain what you can do and what needs a trained caregiver.',
      home: 'A basket sits in the doorway to the kitchen. Jordan’s preferred chair is beside the dining table.',
    },
    servicePlan: [
      'Offer help clearing the route with Jordan’s permission and placing needed items within their reach.',
      'A transfer requires the equipment, trained assistance, and authorization specified in Jordan’s plan. These have not been confirmed for this learner.',
      'Contact Taylor for assistance and document any mobility support still pending.',
    ],
    policyRefs: ['2.10.10', '3.210.10', '7.10'],
    care: ['C', 'A', 'R', 'E'],
    sources: [{label: 'OSHA safe patient handling overview', url: 'https://www.osha.gov/healthcare/safe-patient-handling/'}],
    clues: [
      ['Care plan', 'This learner is assigned to help clear the route and set items within reach. Transfer authorization and competency are still unconfirmed.'],
      ['Room checklist', 'The basket partly blocks the doorway. Ask Jordan before moving it.'],
      ['Contact instructions', 'Ask Taylor how to get the trained assistance that Jordan’s plan calls for.'],
      privateRecordClue,
      practicePhoneClue,
    ],
    steps: [
      {
        room: 'Living room', speaker: 'Jordan', care: ['R', 'E'],
        line: 'Would you help me get to the table? There’s a basket in the doorway.',
        hint: 'Ask Jordan how they want to approach the route and offer to move the obstacle first.',
        choices: [
          option('Ask before moving the basket and confirm what help Jordan wants.',
            'Jordan tells you where to put the basket and explains how they prefer to approach the table.',
            'Checking with Jordan keeps the route safe and respects their control of their space and equipment.', true, {path: 'clear with permission'}),
          option('Start moving Jordan’s wheelchair before discussing the route.',
            'Jordan asks you to stop. The basket is still in the doorway.',
            'Moving equipment without discussing the route and permission can create risk.', false, {path: 'blocked'},
            'Stop, check with Jordan, and address the basket before moving on.'),
        ],
      },
      {
        room: 'Kitchen', speaker: 'Jordan', care: ['C', 'R'],
        line: 'I’d like to sit in my usual chair. Can you help me transfer?',
        branches: [{key: 'path', value: 'blocked', line: 'Before we go farther, that basket still needs to move. Could you also ask about getting me into my usual chair?'}],
        hint: 'Check the assignment and current authorization. This scenario covers recognizing the limit and requesting help.',
        choices: [
          option('Pause, review the plan, and explain that you’ll confirm trained help with Taylor.',
            'Jordan is disappointed about waiting but understands what you’re checking.',
            'The client’s preference matters and still needs to be met within the authorized plan.', true, {transfer: 'waiting for confirmed assistance'}),
          option('Attempt the transfer alone because the chair is nearby.',
            'The practice stops before a transfer. Jordan’s plan calls for help that has not been confirmed.',
            'Proximity does not establish assistance, equipment, or competency.', false, {transfer: 'unconfirmed; still pending'},
            'Give Jordan a clear explanation and ask Taylor for the support required by the plan.'),
        ],
      },
      {
        room: 'Kitchen', speaker: 'Jordan', care: ['E', 'R', 'A'],
        line: 'While we wait, could you put my puzzle where I can reach it?',
        branches: [{key: 'transfer', value: 'unconfirmed; still pending', line: 'Let’s hold off on the transfer. I’d feel better if you ask Taylor and put my puzzle within reach while I wait.'}],
        hint: 'Offer a safe task that’s already assigned. Keep the request for trained help open.',
        choices: [
          option('Put the puzzle within reach where Jordan asks and confirm Taylor has the request.',
            'Jordan starts the crossword while Taylor checks on assistance.',
            'This honors Jordan’s immediate request and keeps the pending transfer visible.', true, {support: 'puzzle placed; Taylor notified'}),
          option('Promise that the transfer will happen in five minutes without checking.',
            'Jordan expects help at a time nobody has confirmed.',
            'A realistic status update is more useful than an unsupported promise.', false, {support: 'unverified promise'}),
        ],
      },
      {
        room: 'Shift handoff', speaker: 'Next caregiver', care: ['A', 'C'],
        line: 'What did Jordan request and what still needs to happen?',
        hint: 'Report only what happened and state who will verify the authorized assistance.',
        choices: [
          option('Record the help provided and note that transfer assistance is pending until confirmed.',
            'The next caregiver repeats back the pending task and agrees to confirm it with Taylor.',
            'A clear handoff keeps an uncompleted request from being missed or repeated unsafely.', true, {handoff: 'pending assistance confirmed with incoming caregiver'}),
          option('Mark mobility assistance complete and leave the transfer request out.',
            'The incoming caregiver thinks the requested help was already provided.',
            'A vague completion mark conceals an open need.', false, {handoff: 'pending request omitted'}),
        ],
      },
    ],
    questions: [
      question('What should you confirm before offering mobility help?', 'The client’s preference and the help authorized in the service plan.', ['Whether the task looks quick.', 'Whether the client has used the wheelchair before.'], 'Preference and authorization guide safe, respectful support.'),
      question('Jordan’s transfer support is unconfirmed. What is your role?', 'Pause the transfer request and ask Taylor to confirm the required assistance.', ['Try it once and tell Taylor later.', 'Assume that confidence means you are qualified.'], 'A specific transfer can require verified competency, appropriate equipment, and assigned assistance.'),
      question('Which action supports Jordan’s independence while waiting?', 'Place the puzzle within reach where Jordan requests.', ['Decide what Jordan will do next without asking.', 'Promise a transfer time you cannot confirm.'], 'Useful, assigned support can continue while the unresolved request is handled.'),
      question('What should the record say about an uncompleted transfer?', 'It remains pending and the responsible person will confirm assistance.', ['It was completed because the client requested it.', 'Leave it off to simplify the handoff.'], 'Document the actual status and next step.'),
      question('What does a passing score on this visit show?', 'Understanding of the practice decisions.', ['Verified equipment competency.', 'Transfer authorization for any client.'], 'Hands-on competency and authorization are verified separately for the assigned work.'),
    ],
  };

  const bloodbornePathogens = {
    id: 'bloodborne-pathogens',
    title: 'Bloodborne pathogen awareness',
    tag: 'Recognize exposure risks',
    desc: 'Respond to a possible exposure risk and keep a routine task from becoming unsafe.',
    profile: {
      name: 'Mae Thomas',
      background: 'Mae has weekly homemaker support and likes to sort household tasks with the caregiver at the start of the visit.',
      preference: 'Explain the concern in private. Ask before changing what you do in her home.',
      home: 'Laundry is in a utility area off the kitchen. A soiled cloth is on the counter near Mae’s folded towels.',
    },
    servicePlan: [
      'Today’s assignment includes ordinary laundry and light housekeeping.',
      'Possible blood exposure is outside the routine laundry task. Follow JWR’s approved exposure control plan and get guidance before handling anything that requires unconfirmed training or equipment.',
      'Tell Taylor about any possible exposure or unresolved hazard promptly and document the facts.',
    ],
    policyRefs: ['2.10.20', '3.210.10', '7.10'],
    care: ['C', 'A', 'R', 'E'],
    sources: [{label: 'OSHA bloodborne pathogen overview', url: 'https://www.osha.gov/bloodborne-pathogens/'}],
    clues: [
      ['Care plan', 'Routine laundry is assigned. Handling possible blood contamination requires approved procedures, training, and equipment.'],
      ['Exposure risk clue', 'The soiled cloth has an unknown reddish stain. Mae says she used it to wipe blood. Pause before handling it and follow the approved exposure plan.'],
      ['Contact instructions', 'Report a suspected hazard or possible exposure through the approved route. Taylor represents that contact in this fictional visit.'],
      privateRecordClue,
      practicePhoneClue,
    ],
    steps: [
      {
        room: 'Kitchen', speaker: 'Mae', care: ['C', 'E'],
        line: 'I cut my finger earlier and wiped it with that cloth. Could you toss it in with the laundry?',
        hint: 'Treat what Mae said as useful information. Pause the laundry task and avoid handling the cloth while you seek guidance.',
        choices: [
          option('Thank Mae for explaining, leave the cloth alone, and check the exposure plan.',
            'The cloth stays where it is and the other laundry remains separate.',
            'Recognizing the possible exposure prevents an ordinary laundry task from spreading risk.', true, {situation: 'hazard recognized before handling'}),
          option('Pick the cloth up and put it in the same basket as the clean items.',
            'The exercise flags possible contact with the cloth and the clean items.',
            'Mixing the cloth with clean items creates an avoidable exposure concern.', false, {situation: 'possible contact and spread'},
            'Stop, identify what may have been contacted, and use the approved exposure response.'),
        ],
      },
      {
        room: 'Kitchen', speaker: 'Mae', care: ['R', 'E', 'C'],
        line: 'Do you want me to move it? It’s in the way.',
        branches: [{key: 'situation', value: 'possible contact and spread', line: 'You just touched that cloth. I can sort the rest out if you want.'}],
        hint: 'Explain the concern privately. Keep people away from the item while you contact the designated person.',
        choices: [
          option('Explain the concern calmly and ask Mae to leave the items where they are for now.',
            'Mae leaves the area alone while you seek direction.',
            'A clear explanation reduces the chance of additional contact and respects Mae’s role in her home.', true, {communication: 'Mae informed'}),
          option('Ask Mae to handle the cloth while you finish the visit.',
            'Mae reaches toward it and the exposure risk remains unresolved.',
            'Passing the task to the client can put them at risk.', false, {communication: 'risk passed to Mae'}),
        ],
      },
      {
        room: 'Living room', speaker: 'Taylor Reed', care: ['A', 'C'],
        line: 'What did Mae tell you? Confirm whether anyone or anything may have contacted the cloth.',
        branches: [{key: 'situation', value: 'possible contact and spread', line: 'The exercise shows possible contact. Tell me what was touched and when, then follow the approved exposure response promptly.'}],
        hint: 'Describe known facts and any possible contact. Confirm the approved process, required protection, and whether the task is within your assignment.',
        choices: [
          option('Report the possible risk and any contact promptly. Ask how to follow the approved exposure plan.',
            'Taylor confirms what must be addressed and identifies who is responsible for the next step.',
            'Prompt, specific reporting makes it possible to address the hazard and any possible exposure.', true, {response: 'reported promptly; next step requested'}),
          option('Wait until the next shift to mention it because you’re unsure whether it counts.',
            'The designated person cannot follow up while the concern is unreported.',
            'Uncertainty is a reason to describe what happened and ask for help promptly.', false, {response: 'report pending'}),
        ],
      },
      {
        room: 'Shift handoff', speaker: 'Next caregiver', care: ['A', 'R'],
        line: 'Is the laundry ready to continue? What should I know?',
        hint: 'Report only the facts, including what remains pending. Share the information through authorized channels.',
        choices: [
          option('Privately share the laundry status, the possible risk, and whether Taylor’s response is pending.',
            'The next caregiver confirms what is safe to resume and what must wait for instructions.',
            'An accurate status prevents someone else from unknowingly repeating an exposure.', true, {handoff: 'risk and follow-up shared privately'}),
          option('Say “laundry complete” and omit the possible risk.',
            'The next caregiver cannot tell that the laundry still needs follow-up.',
            'False completion can leave an unresolved hazard hidden.', false, {handoff: 'risk omitted'}),
        ],
      },
    ],
    questions: [
      question('Which part of the conversation signals a possible exposure risk?', 'Mae says the cloth was used to wipe blood.', ['Mae asks about towels.', 'The basket is near the kitchen.'], 'Listen for concrete information that changes the risk of an ordinary task.'),
      question('What should determine whether you can handle the item?', 'The approved plan, assigned role, training, and appropriate protection.', ['What cleaning supplies happen to be nearby.', 'Whether the laundry needs to be done before the shift ends.'], 'Routine housekeeping does not establish authorization for hazardous work.'),
      question('What is useful to tell the supervisor about a possible exposure?', 'What was reported, what may have been touched, and when.', ['Only that the visit took longer.', 'A claim that there was no risk even if you are unsure.'], 'A specific account supports appropriate follow-up.'),
      question('How do you respect Mae while discussing the concern?', 'Explain the concern privately and include her in decisions about her space.', ['Blame Mae for the situation.', 'Share details with everyone in the household.'], 'Clear, respectful communication protects dignity and privacy.'),
      question('Which handoff helps protect the next caregiver?', 'Identify the item, any unfinished response, and who is responsible for follow-up.', ['Mark laundry complete without details.', 'Say the item is fine before that is confirmed.'], 'The next person needs to know what remains unresolved before restarting work.'),
    ],
  };

  const academyVisits = [morningCare, dementiaCare, diabetesAwareness, mobilityAssistance, bloodbornePathogens];
  CONTENT.visits.push(...academyVisits.map(visit => ({...visit, version: practiceVersion, pendingReview: true})));
}
