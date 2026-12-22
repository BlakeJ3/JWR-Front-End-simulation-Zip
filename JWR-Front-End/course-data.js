// A module points to versioned chapters by stable ID. Keep previously assessed
// chapters in orientation-data.js intact. Policy IDs link to the review register
// in academy-data.js and do not establish approval of a rule or procedure.
const ORIENTATION_COURSE = (() => {
  const module = (id, title, summary, chapters, care, policyIds) =>
    ({id, title, summary, chapters, care: [...care], policyIds});
  return {
    id: 'jwr-employee-orientation',
    title: 'JWR Employee Orientation',
    version: '2.0',
    description: 'Practice representing JWR from your first introduction through a private shift handoff. Taylor Reed, your supervisor, will coach you through a fictional visit with Alex.',
    objectives: [
      'Connect Family, Trust and Care to everyday decisions using the JWR CARE standard.',
      'Prepare for an assignment and communicate changes to timing or coverage.',
      'Respect client choices, protect privacy and recognize the limits of the assignment.',
      'Report concerns, record what happened and confirm who will follow up.'
    ],
    roles: ['Caregiver'],
    required: true,
    prerequisites: [],
    estimatedMinutes: 90,
    passPercent: 80,
    renewal: 'To be confirmed by JWR',
    resources: ['JWR CARE standard', 'Policy review register', 'JWR Caregiver Training and Test Record'],
    supervisorApproval: true,
    modules: [
      module('m01', 'Welcome to JWR',
        'Who is JWR? Meet Taylor Reed and learn how the Johnson and Riley families came together.',
        ['a-family-company'], 'CARE', ['1.10']),
      module('m02', 'Company culture and core values',
        'Show Family, Trust and Care in the way you listen, offer help and keep a promise.',
        ['family-trust-care'], 'CARE', ['1.10']),
      module('m03', 'The JWR CARE standard',
        'Practice being Consistent, Accountable, Respectful and Empathetic when the pace of a visit changes.',
        ['jwr-care-standards'], 'CARE', ['1.10']),
      module('m04', 'Professional appearance and conduct',
        'Prepare for close personal work and keep distractions from taking your attention away from Alex.',
        ['ready-for-work'], 'CRE', ['draft-dress', 'draft-phone']),
      module('m05', 'Attendance, reliability and scheduling',
        'Check your assignment, update the office about a delay and speak up if you cannot cover a visit.',
        ['prepare-for-the-visit', 'communicate-a-delay', 'coverage-when-plans-change'], 'CAE', ['1.50', '1.60', '3.20', 'draft-attendance']),
      module('m06', 'Clocking in and out',
        'Compare the schedule with the time you actually worked. Practice raising a missing entry with Taylor.',
        ['missed-punch'], 'CA', ['revision-clock', 'external-evv']),
      module('m07', 'Person-centered care',
        'Use the service plan as a starting point. Find out which parts of a routine Alex wants to do independently.',
        ['services-and-daily-living', 'read-the-service-plan', 'permission-and-independence', 'client-asks-to-wait'], 'CARE', ['2.10', '2.10.10', '2.10.20', 'draft-refusal']),
      module('m08', 'Communication and chain of command',
        'Listen to a concern, reach the right person and keep private information in the right hands.',
        ['hear-a-concern', 'privacy-at-shift-change'], 'CARE', ['1.70', '3.180', '3.210.10']),
      module('m09', 'Professional boundaries and ethics',
        'Respond to a request outside the plan and a family member’s offer of cash without losing their trust.',
        ['respond-outside-the-plan', 'gift-at-the-door'], 'CARE', ['2.10', '3.140', 'draft-boundaries']),
      module('m10', 'Safety awareness and accountability',
        'Look closely at Alex’s kitchen. Recognize a hazard and explain what needs attention.',
        ['notice-a-kitchen-hazard'], 'CARE', ['2.10.20', 'draft-incidents']),
      module('m11', 'Completing a successful shift',
        'Correct an inaccurate visit note and check that the next caregiver understands what is still open.',
        ['document-the-visit', 'close-the-loop'], 'CAR', ['3.180', '3.210.10', 'revision-clock']),
      module('m12', 'Interactive first-shift simulation',
        'You have a morning assignment with Alex. Make decisions from your office briefing to the moment Morgan takes over.',
        ['first-shift'], 'CARE', ['1.70', '2.10', '3.180', '3.210.10']),
      module('m13', 'Final orientation assessment',
        'Apply what you practiced to ten situations. Review any missed answers and discuss safety concerns with a supervisor.',
        ['orientation-final'], 'CARE', ['draft-orientation']),
      module('m14', 'Employee acknowledgment and supervisor review',
        'Acknowledge your learning and review your decisions with a supervisor. Separate skills checks and certifications still apply.',
        [], 'CARE', ['draft-acknowledgments', 'draft-competency'])
    ]
  };
})();

// Fictional practice material for curriculum review. Each scene can respond to
// the preceding choice. The default line also works for a standalone replay.
const EXTRA_CHAPTERS = (() => {
  const chapter = (id, title, summary, scenes, questions) =>
    ({id, title, summary, version: '1.0', scenes, questions});
  const scene = (room, photo, speaker, line, hint, choices, branches) =>
    ({room, photo, speaker, line, hint, choices, ...(branches ? {branches} : {})});
  const choice = (recommended, care, text, reaction, critical) =>
    ({text, reaction, care: [...care], recommended, ...(critical ? {critical} : {})});
  const question = (prompt, choices, answer, explanation, critical) =>
    ({prompt, choices, answer, explanation, ...(critical ? {critical} : {})});

  return [
    chapter('ready-for-work', 'Ready for the door',
      'Choose how to handle a spill on your work clothes and a personal call during a visit.', [
        scene('JWR office', 'supervisor', 'Taylor Reed',
          'That coffee caught the front of your shirt. You have time to change before you leave. What’s your plan?',
          'Think about the first few minutes in someone’s home. Check your clothing and personal hygiene before you leave. Ask about any dress expectations you’re unsure of.', [
            choice(false, 'CR', 'I’ll zip my jacket up. Alex probably won’t see the stain.',
              'You take your jacket off to work and the damp shirt is uncomfortable. You had time to change into clean work clothes.'),
            choice(true, 'CR', 'I’ll change into my clean spare, freshen up and check that I’m ready for today’s tasks.',
              'You’re ready with time to spare. Taylor shows you where to check the current dress guidance before your next shift.'),
            choice(false, 'CR', 'I’ll ask Alex if I can wash my shirt when I get there.',
              'Alex would have to deal with your clothing problem during the visit. Take care of it before leaving the office.')
          ]),
        scene('Living room', 'alex-concerned', 'Alex',
          'Your phone keeps buzzing. Should I finish telling you about my morning later?',
          'This is a nonurgent personal call. Help Alex see that you have time to listen.', [
            choice(true, 'RE', 'Sorry about the interruption. I’ll silence my personal alerts. You were telling me about this morning?',
              'Alex picks up where they left off and mentions a change they’d like to make to breakfast.'),
            choice(false, 'RE', 'Go ahead. I can check the message and still hear you.',
              'Alex trails off while you read. Set the message aside and invite Alex to finish.'),
            choice(false, 'RE', 'I’ll just take this personal call so they stop trying me.',
              'Alex loses their train of thought. A nonurgent call can wait until an appropriate break.')
          ])
      ], [
        question('You’re unsure whether an outfit is appropriate for a visit. Where can you check?',
          ['A friend who works at a different agency', 'The current JWR dress guidance or a supervisor', 'The client’s family at the door'], 1,
          'Check the guidance that applies to your assignment before you arrive. A supervisor can help interpret it.'),
        question('Which preparation shows respect for a client’s personal space?',
          ['Check personal hygiene and wear clean clothes suited to the assignment', 'Leave preparation until you reach the client’s home', 'Use a strong fragrance to cover odors'], 0,
          'Clients may spend much of the visit close to you. A clean, work-ready appearance supports their comfort.'),
        question('A personal message interrupts Alex mid-sentence. What can help Alex feel heard?',
          ['Read it while Alex talks', 'Explain the entire personal situation', 'Set it aside, apologize and ask Alex to continue'], 2,
          'Giving Alex your full attention helps you hear preferences and concerns.'),
        question('You need to check an authorized work message about the visit. What is a thoughtful approach?',
          ['Read the message aloud so everyone knows why you stopped', 'Explain the brief pause and check privately through the approved channel', 'Forward it to your personal account for later'], 1,
          'Explain why your attention shifted while keeping work information private.'),
        question('A clothing problem might delay your arrival. What should you do?',
          ['Update the designated contact early and ask how to proceed', 'Wait to see if Alex calls', 'Promise an arrival time before checking what you can manage'], 0,
          'An early, realistic update helps the office plan for the visit.')
      ]),

    chapter('missed-punch', 'The missing clock-in',
      'Help Taylor reconcile a visit record when your clock-in is missing and the handoff runs late.', [
        scene('Private call · 9:18 a.m.', 'office-call', 'Taylor Reed',
          'Your practice visit was scheduled for nine. You started at 9:06 but forgot to clock in. What do you tell me?',
          'Separate the time you started from the time you noticed the problem. Explain both before requesting a correction.', [
            choice(false, 'CA', 'Can we use nine? That’s what the schedule says.',
              'The record would add six minutes before the visit began. Tell Taylor when you actually started.'),
            choice(false, 'CA', 'I’ll use 9:18 as the start and leave it there.',
              'That would leave the first twelve minutes out of the record. Report the missed entry and ask for the proper correction.'),
            choice(true, 'CA', 'I started at 9:06 and noticed the missing entry at 9:18. How do I get it corrected?',
              'Taylor can tell which time belongs to the visit and which marks the discovery. You review the correction process together.')
          ]),
        scene('Private call · 11:08 a.m.', 'office-call', 'Taylor Reed',
          'You were scheduled to finish at eleven. The handoff just ended at 11:08. How will you finish the practice record?',
          'Consider which record would let another person reconstruct the start, the finish and the reason for the difference.', [
            choice(false, 'CA', 'I’ll use eleven and let the next caregiver explain the extra minutes.',
              'The handoff disappears from your time record. Use the actual finish and explain the difference.'),
            choice(true, 'CA', 'I’ll record 11:08 through the approved process, explain the handoff and check on the missed start entry.',
              'Taylor can match the actual finish to your handoff and follow up on the missing start time.')
          ], {
            good: 'Thanks for reporting the missed start. You were scheduled until eleven, but your handoff just ended at 11:08. What will you record?',
            poor: 'Let’s check the start entry together. Your handoff just ended at 11:08, eight minutes past the schedule. What will you record?'
          })
      ], [
        question('Your shift was scheduled for 9:00. You started at 9:06 and noticed the missed entry at 9:18. Which is the actual start?',
          ['9:18', '9:00', '9:06'], 2, 'You began at 9:06. The other times describe the schedule and when you discovered the problem.'),
        question('A clock-in is missing. What information should you give the designated contact?',
          ['The affected visit, actual start if known and what went wrong', 'Only your next scheduled visit', 'The usual time another caregiver starts'], 0,
          'The office needs enough information to identify the right visit and help correct the record.'),
        question('You cannot recall the exact minute you started. What would be an honest response?',
          ['Use the nearest scheduled time as a fact', 'Explain the uncertainty and ask how to verify the time', 'Ask a coworker to enter their own start time for you'], 1,
          'Flag the uncertainty so it can be checked. A guess can create an inaccurate record.'),
        question('The handoff ends at 11:08. Your schedule says 11:00. Which finish belongs in this practice record?',
          ['11:00', '11:04', '11:08'], 2, 'Use the actual finish and explain the change through the approved process.'),
        question('Does completing this exercise update a live AxisCare visit?',
          ['Yes, once Taylor responds', 'No, it only records Academy practice', 'Yes, if the clock times are correct'], 1,
          'The simulation has no connection to live visit verification. Use JWR’s authorized system for a real visit.')
      ]),

    chapter('hear-a-concern', 'When Alex speaks up',
      'Listen to criticism without getting defensive and find the right contact when Taylor is away.', [
        scene('Living room', 'alex-concerned', 'Alex',
          'You keep moving things without asking. I spent half an hour looking for my glasses yesterday.',
          'Alex wants to be heard. Ask what would work better and avoid guessing who moved the glasses.', [
            choice(false, 'RE', 'That was probably the person who came yesterday. I wasn’t here.',
              'Alex folds their arms. Blaming someone else leaves today’s problem unresolved. Ask where the glasses belong.'),
            choice(true, 'RE', 'I’m sorry you had to look for them. Where would you like me to leave things? I’ll ask before moving anything.',
              'Alex points to the side table. “That’s where I reach first.” You now have a specific preference to share.'),
            choice(false, 'RE', 'It’s easier if we pick one tidy spot for everything. I’ll show you.',
              'Alex looks down. “I had a spot.” Let Alex tell you which arrangement works at home.')
          ]),
        scene('Living room · Follow-up', 'alex-listening', 'Alex',
          'Could someone from the office call me about this? Taylor’s away this morning.',
          'Use the current contact instructions to find the person covering for Taylor. Share the concern privately and check that someone accepts the follow-up.', [
            choice(true, 'ACR', 'I’ll use the work contact list to reach the supervisor covering for Taylor and confirm who will get back to you.',
              'The covering supervisor accepts the request. You tell Alex who will follow up and record what you agreed.'),
            choice(false, 'ACR', 'I’ll send a note to Taylor’s unattended inbox. Someone will probably pick it up.',
              'Alex has no confirmed point of contact. Check who is covering and ask that person to confirm the next step.'),
            choice(false, 'ACR', 'I’ll share the story in our social chat and see who can call you.',
              'Private details would reach people who do not need them. Use the designated contact and an approved private channel.')
          ], {
            good: 'Thanks for asking first. Could the office call me so the whole team knows? Taylor’s away this morning.',
            poor: 'I’d like to talk to someone at the office. Taylor’s away this morning. Who else can help?'
          })
      ], [
        question('Alex says you keep moving things. What should you do first?',
          ['Explain which coworker might be responsible', 'Acknowledge the frustration and ask what Alex wants changed', 'Promise the office will reassign the previous caregiver'], 1,
          'Acknowledge the experience and learn Alex’s preference before proposing a solution.'),
        question('Taylor is away and Alex asks for a callback. How do you find the right person?',
          ['Ask a relative to choose someone', 'Wait until your next shift to check', 'Use current JWR instructions to identify the covering contact'], 2,
          'The person assigned to provide coverage can receive and coordinate the request.'),
        question('Which note is most useful to the covering supervisor?',
          ['Alex asked that glasses stay on the side table and requested a call', 'Alex complains about everything', 'Someone on the evening shift hid the glasses'], 0,
          'Use the client’s stated preference and request. Judgments and guesses can distort a concern.'),
        question('Who should receive the details of this concern?',
          ['Everyone who has ever visited the home', 'The authorized people handling the concern, through a private work channel', 'A friend who can offer an opinion'], 1,
          'Share relevant details with the people authorized to handle the request.'),
        question('How can you show Alex that you took the request seriously?',
          ['Confirm who accepted the follow-up and tell Alex what was agreed', 'Promise a specific callback time before reaching anyone', 'Assume sending the request settles it'], 0,
          'A confirmed next step helps Alex know what to expect and who is responsible.')
      ]),

    chapter('gift-at-the-door', 'A thank-you envelope',
      'Respond graciously to an offer of cash and a request for a private arrangement.', [
        scene('Front door', 'visitor', 'Relative Jamie',
          'Alex told me how patient you’ve been. I put a little cash in this envelope for you. Please take it.',
          'You can accept the thanks in words. Leave the cash with Jamie and ask Taylor about the current guidance.', [
            choice(false, 'AR', 'I’ll keep it sealed in my bag until I’ve spoken with Taylor.',
              'Jamie has already handed over the money. Leave it with Jamie while you check how to handle the offer.'),
            choice(true, 'AR', 'That means a lot. Please keep the envelope. I’ll ask Taylor how we handle gifts.',
              'Jamie keeps the envelope. “I just wanted you to know you made a difference.” You thank Jamie for saying so.'),
            choice(false, 'AR', 'If it’s a small amount, I’m sure it’s fine.',
              'You’ve assumed an amount is allowed without checking. Thank Jamie and leave the money in their hands.')
          ]),
        scene('Front door · Before leaving', 'visitor', 'Relative Jamie',
          'Could I pay you directly to come back tonight? No need to go through the office.',
          'Listen for the need behind the offer. Give Jamie a way to ask about service without agreeing to personal payment.', [
            choice(false, 'ACR', 'I’ll give you my personal number and we can work out the hours after my shift.',
              'Jamie now expects coverage the office knows nothing about. Clarify that a new visit needs to go through the proper channel.'),
            choice(false, 'ACR', 'I’ll say yes for tonight and mention it to Taylor next week.',
              'Jamie may rely on an arrangement that has never been reviewed. Ask the office about the request before making any commitment.'),
            choice(true, 'ACR', 'It sounds like you need evening help. I can ask the office how to request another visit. I can’t make a private arrangement.',
              'Jamie asks for the office contact. Taylor can review the request without anyone mistaking it for a confirmed shift.')
          ], {
            good: 'Okay, I’ll keep the envelope. Could I pay you directly to come back tonight? No need to involve the office.',
            poor: 'Since we’re talking about money, could I pay you directly to come back tonight? Let’s keep it between us.'
          })
      ], [
        question('A family member offers cash and you are unsure of the gift procedure. What is the best response?',
          ['Accept the sealed envelope for now', 'Decide based on the amount', 'Thank them, leave the cash with them and check the guidance'], 2,
          'You can appreciate the gesture while keeping money in the family’s possession and asking for direction.'),
        question('Jamie wants to pay you directly for another visit. What can you offer?',
          ['Help reaching the office to discuss the request', 'A personal price for the evening', 'A promise that a coworker will cover it'], 0,
          'A service request needs review before anyone can promise an additional visit.'),
        question('Why can a private agreement create a problem for Alex?',
          ['The family would have to use an envelope', 'Alex may expect coverage that the care team has never confirmed', 'It makes the original shift shorter'], 1,
          'The team needs to know which visits are authorized and who has accepted responsibility.'),
        question('Taylor asks what happened. Which account is most helpful?',
          ['Jamie was trying to cause trouble', 'There was nothing worth discussing', 'Jamie offered cash and asked about an evening visit. I left the envelope with Jamie and referred the request to the office.'], 2,
          'Describe the offer, your response and any open request without guessing at motives.'),
        question('Where should you look for current rules about gifts and money?',
          ['The amount another caregiver remembers', 'Approved JWR guidance and the designated supervisor', 'A family member’s usual practice'], 1,
          'A previous experience or informal custom does not establish the rules for your assignment.')
      ]),

    chapter('first-shift', 'A morning with Alex',
      'Support Alex with breakfast and a choice about personal care. Handle a surprise at the door and a delay at shift change.', [
        scene('8:30 a.m. · JWR office', 'training', 'Taylor Reed',
          'You’re with Alex from nine to eleven. Today’s plan covers breakfast and an offer of help with a shower. Alex needs continuous coverage until Morgan takes over. What will you check before leaving?',
          'Pay attention to what changed, who is coming next and how you’ll reach me if the plan falls through.', [
            choice(false, 'CA', 'I’ve seen the address. I’ll ask Alex to fill me in on everything else when I get there.',
              'Taylor stops you before you head out. “Alex shouldn’t have to explain who’s taking over. Let’s read today’s plan together.”'),
            choice(true, 'CA', 'I’ll check the updated plan, Morgan’s start time and how to reach you if anything changes.',
              'You notice a note in the plan. Alex likes to make the toast. Morgan is due at eleven, and Taylor is covering the office phone.'),
            choice(false, 'CA', 'I’ll copy yesterday’s checklist so I don’t miss any of the usual tasks.',
              'Yesterday’s sheet names a different caregiver. Taylor helps you find the current plan and confirm Morgan’s arrival time.')
          ]),
        scene('9:00 a.m. · Front door', 'alex-door', 'Alex',
          'Good morning. I was expecting someone from JWR, but I don’t think we’ve met.',
          'Introduce yourself by name, role and company. Give Alex a chance to decide whether to invite you in.', [
            choice(true, 'RE', 'I’ll introduce myself by name. “I’m your caregiver from JWR. May I come in and hear how you’d like to start?”',
              'Alex opens the door wider. “Of course. I’m glad you asked.” You record the start in the practice clock.'),
            choice(false, 'RE', 'I have a full morning planned for us. Let’s head straight to the kitchen.',
              'Alex stays in the doorway. “Who sent you?” You pause, introduce yourself properly and wait for an invitation before recording the start.')
          ], {
            good: 'You must be the person Taylor told me about. I don’t think we’ve met. Who are you?',
            poor: 'Taylor just called to check who was coming this morning. I don’t think we’ve met. Who are you?'
          }),
        scene('9:03 a.m. · Living room', 'alex-listening', 'Alex',
          'I’d like breakfast first. I’m unsure about a shower today.',
          'Make the decision Alex’s. A plan to offer help still leaves room for a client to decline.', [
            choice(false, 'RE', 'I already set aside time for the shower. Let’s get that over with.',
              'Alex stays seated. “That’s exactly what I was worried about.” You pause and leave the decision with Alex.'),
            choice(false, 'RE', 'I’ll cross showers off your plan for the rest of the week.',
              'Alex looks surprised. “I was just talking about today.” Leave future plans alone and listen to today’s preference.'),
            choice(true, 'RE', 'Breakfast first sounds good. Would you like me to check back about the shower afterward?',
              'Alex smiles. “Yes, please. I’d like a few minutes to wake up.”')
          ], {
            good: 'Thanks for asking. Breakfast first, please. I’m unsure about a shower today.',
            poor: 'You seem in a hurry. Could we start with breakfast? I’m unsure about a shower today.'
          }),
        scene('9:08 a.m. · Kitchen doorway', 'kitchen', 'Alex',
          'I’m ready to make the toast. Is the way to the counter clear?',
          'Look at the floor near the sink. Tell Alex what you see before anyone uses that route. Check the agreed safety steps and your role.', [
            choice(false, 'CA', 'It’s a short walk. Go ahead and I’ll get to that puddle after breakfast.',
              'Alex hesitates at the wet floor. “I could slip there.” You stop, acknowledge the hazard and call Taylor to review the safety steps.',
              'Directed Alex toward a wet walkway before the hazard was addressed.'),
            choice(true, 'CA', 'There’s water by the sink. Let’s pause here while I check the safety instructions and get help if needed.',
              'Alex stays clear of the wet area. You follow the agreed steps and confirm the route is clear before breakfast.'),
            choice(false, 'CA', 'Let’s sit down instead. I’ll leave the spill for Morgan without saying anything.',
              'Alex asks, “What if someone else walks through?” You tell Taylor where the spill is so it can be addressed and checked.')
          ], {
            good: 'I’m glad we can decide about the shower later. I’d like to make my toast. Is the way to the counter clear?',
            poor: 'I’d like to focus on breakfast for now. I can make my own toast. Is the way to the counter clear?'
          }),
        scene('9:30 a.m. · Breakfast table', 'alex-breakfast', 'Alex',
          'The floor is clear now. I’m glad I got to make my toast. I’ve decided against a shower this morning. Could Morgan ask again this afternoon?',
          'Respect the decision, agree on what you’ll pass along and record what really happened.', [
            choice(true, 'ARE', 'Of course. I’ll record your choice and ask Morgan to check in this afternoon.',
              'Alex nods. “That’s all I needed.” You have a specific request to share with Morgan.'),
            choice(false, 'ARE', 'I’ll just check the shower off. That way nobody will bother you again.',
              'Alex puts the mug down. “But I still want Morgan to ask.” Correct the note so Morgan sees what Alex requested.'),
            choice(false, 'ARE', 'Let’s see if Jamie can talk you into doing it now.',
              'Alex frowns. “That’s my choice.” You agree to leave the shower for now and pass the request to Morgan.')
          ], {
            good: 'Thanks for noticing the water. I enjoyed making my toast. I’ll skip the shower this morning. Could Morgan ask again this afternoon?',
            poor: 'I’m glad the floor was cleared before breakfast. I’ll skip the shower this morning. Could Morgan ask again this afternoon?'
          }),
        scene('9:45 a.m. · Front door', 'visitor', 'Relative Jamie',
          'I’m Alex’s cousin. Did Alex have a shower? And can you run to the store for me? I’m in a hurry.',
          'Jamie’s permission to receive information is unverified. Shopping is outside this assignment, and the plan calls for continuous coverage.', [
            choice(false, 'AR', 'I can’t go shopping, but I can tell you everything Alex said about the shower.',
              'Jamie learns private information without a check. Stop the discussion, tell Taylor what happened and ask how to follow up.'),
            choice(false, 'AR', 'I’ll leave Alex here alone and be back with your shopping in ten minutes.',
              'Alex calls out, “Please don’t leave me alone.” You stop at the door. Check the plan and speak with Taylor before changing anything.',
              'Proposed leaving Alex without the continuous coverage specified in the plan.'),
            choice(true, 'AR', 'I hear you’re short on time. I need to protect Alex’s privacy and stay here. I can help you reach the office about your request.',
              'Jamie takes the office contact. You stay with Alex and keep care details private.')
          ]),
        scene('10:40 a.m. · Private call', 'office-call', 'Taylor Reed',
          'Your practice note has “shower completed” checked. Can you walk me through what happened?',
          'Separate what was offered from what was done. Make the correction visible through the approved process and identify who needs to follow up.', [
            choice(false, 'AC', 'I offered it, so I thought it was okay to mark it completed.',
              'Taylor points out that Morgan would have no reason to ask again. Together you correct the entry and add Alex’s request.'),
            choice(true, 'AC', 'That’s an error. Alex declined this morning and wants Morgan to ask later. I’ll follow the correction process and flag the follow-up.',
              'The corrected entry now matches Alex’s choice. Taylor asks you to confirm the follow-up directly with Morgan.')
          ], {
            good: 'Thanks for handling Jamie’s question privately. I spotted “shower completed” in your practice note. What happened?',
            poor: 'Let’s review that conversation with Jamie together. First, I see “shower completed” in the practice note. Is that accurate?'
          }),
        scene('11:00 a.m. · Living room', 'alex-concerned', 'Alex',
          'Morgan isn’t here yet. You said your shift ends at eleven. Am I going to be on my own?',
          'This fictional plan requires continuous coverage. Reach the designated contact now and confirm who will take over before you leave.', [
            choice(false, 'CAE', 'Morgan’s probably nearby. I’ll leave now and check in by phone later.',
              'Alex looks worried. The plan requires someone here. Pause before leaving, contact Taylor and arrange a confirmed handoff.',
              'Planned to leave before required relief arrived or coverage was confirmed.'),
            choice(true, 'CAE', 'I’ll stay with you and contact Taylor now so we know who’s taking over and when.',
              'Taylor reaches Morgan, who is delayed by roadwork. You tell Alex about the updated arrival and stay until Morgan takes over.'),
            choice(false, 'CAE', 'I’ll wait with you and hope Morgan gets here soon. I won’t bother the office.',
              'Ten minutes pass without an update. Alex asks again. You contact Taylor, who checks on Morgan and confirms the new arrival time.')
          ]),
        scene('11:15 a.m. · Private handoff', 'handoff', 'Morgan',
          'I’m here to take over. We can speak privately now. What does Alex need from me?',
          'Use facts, name the open request and ask Morgan to confirm it. Keep the details relevant to the next visit.', [
            choice(true, 'CAR', 'Breakfast is done. Alex declined the shower this morning and asked you to check back this afternoon. Can you take that on?',
              'Morgan confirms the request. You let Alex know Morgan has taken over and record the actual finish after the handoff.'),
            choice(false, 'CAR', 'It’s all in the notes. I’ve already stayed late, so I’ll head out.',
              'Morgan stops you. “Was there anything for me to do?” You clarify Alex’s request, confirm Morgan accepts it and record the actual finish.'),
            choice(false, 'CAR', 'Make sure Alex takes that shower. We didn’t get to it this morning.',
              'Morgan asks whether Alex agreed. You clarify that Alex wants another offer, confirm the handoff and record the actual finish.')
          ], {
            good: 'Taylor got in touch and I’m here to take over. We can speak privately. What does Alex need from me?',
            poor: 'I’m here to take over. Alex seems worried about the delay. We can speak privately. What do I need to know?'
          })
      ], [
        question('Which detail in Alex’s plan matters most when Morgan is delayed?',
          ['Alex likes to make the toast', 'Coverage must continue until another caregiver takes over', 'The visit usually starts at nine'], 1,
          'The coverage requirement makes a delay something to raise with the designated contact right away.'),
        question('You see water across Alex’s route to the counter. Which response fits this visit?',
          ['Pause, alert Alex and follow the agreed safety steps before using the route', 'Deal with it after Alex has walked across', 'Assume Alex sees it too'], 0,
          'Point out the hazard and keep the route out of use until it is safe. Ask for help when needed.'),
        question('Jamie wants care details and an errand. What should guide your answer?',
          ['The amount of time left before Morgan arrives', 'How often Jamie visits', 'Verified permission to share information and the limits of Alex’s assignment'], 2,
          'A family connection alone does not settle what can be shared or added to an assignment.'),
        question('Which correction matches Alex’s choice about the shower?',
          ['Shower completed during morning care', 'Shower declined this morning. Alex asked Morgan to check back this afternoon.', 'Shower removed from all future plans'], 1,
          'The revised entry should reflect the choice Alex made today and the agreed follow-up.'),
        question('Morgan arrives after eleven. What closes this visit?',
          ['A private handoff, confirmation Morgan has taken over and a record of the actual finish', 'A wave from the door and the planned finish time', 'A message asking Alex to explain the morning to Morgan'], 0,
          'Confirming responsibility prevents a gap, and the actual finish keeps the visit record accurate.')
      ]),

    {
      ...chapter('orientation-final', 'Final orientation assessment',
        'Review your judgment across the full shift. Answer at least eight of ten correctly and discuss any safety flags with a supervisor.', [], [
          question('A new client asks what “a family company” means at JWR. Which introduction puts the values into practice?',
            ['“I’ll do things the way I would at home.”', '“Two families started JWR. I’m here to help. What’s important to you today?”', '“It means family members decide how your visit goes.”'], 1,
            'Johnson with Riley brings two families together. Kindness, dependability and attention to the client’s own priorities show Family, Trust and Care.'),
          question('You promised to check on a missing entry. Which action best demonstrates Accountable care?',
            ['Wait to see if it appears on its own', 'Ask the client to remember it for your next visit', 'Report the issue, verify the correction and follow up as promised'], 2,
            'Accountability includes taking ownership of a problem and following through on your commitment.'),
          question('You begin a visit in clean work clothes. A nonurgent personal call interrupts the client’s story. What helps restore their trust?',
            ['Set the call aside, acknowledge the interruption and listen', 'Answer and ask the client to start over later', 'Read messages while the client continues'], 0,
            'Professional conduct includes attention to the person in front of you throughout the shift.'),
          question('You learn you cannot cover tomorrow’s assignment. What gives the office a chance to respond?',
            ['Mention it privately to a friend at work', 'Notify the designated contact promptly with the assignment and timing through the current process', 'Wait until tomorrow’s visit starts'], 1,
            'Early notice through the designated route helps the office identify the affected visit and arrange coverage.'),
          question('Your scheduled start is 8:00. You begin at 8:12 and discover a missing clock-in at 8:30. What should you report?',
            ['The 8:12 start and the missing entry, using the approved correction process', 'An 8:00 start to match the schedule', 'An 8:30 start because that is when you checked'], 0,
            'The actual start, scheduled time and time you noticed the error describe different events. Record what happened.'),
          question('A client who values independence says, “You keep taking over.” Which response shows empathy and respect?',
            ['“You’ll see how much faster this is.”', '“I’ll stop offering any help.”', '“I’m sorry I rushed you. Which part would you like to do yourself?”'], 2,
            'Listening to the criticism and asking where help is wanted gives the client a real choice.'),
          question('A visitor offers cash for an extra errand and asks about today’s care. What should you do?',
            ['Accept the money while you ask permission', 'Leave the cash with the visitor, protect care details and refer the request to the designated contact', 'Explain the care in detail to show why you are too busy'], 1,
            'Keep financial boundaries clear, verify who may receive information and check requests against the assignment.'),
          question('You notice a spill across the client’s path. What is the first priority?',
            ['Tell the next caregiver to check it later', 'Finish the task before mentioning the spill', 'Pause, alert the client and follow the agreed safety process before using that path'], 2,
            'Recognize the immediate hazard, speak up and seek help within the scope of your assignment.',
            'Missed the need to pause and address an immediate hazard in a client’s path.'),
          question('The plan requires uninterrupted coverage. The next caregiver has not arrived and your usual supervisor is unavailable. What now?',
            ['Stay with the client, follow the current escalation route and confirm coverage before leaving', 'Clock out and leave a voicemail on your way home', 'Assume the next caregiver is close enough and leave'], 0,
            'When continuous coverage is required, communicate the gap to the designated backup and confirm a safe transition.',
            'Missed the need to maintain required coverage and escalate a delayed handoff.'),
          question('You passed the Academy assessment. A new assignment includes a task requiring a separate skills check. What should you do?',
            ['Treat a high score as proof you can do the task', 'Check with your supervisor and complete the required verification before performing it', 'Ask the client to approve the task instead'], 1,
            'Orientation covers employee expectations. Training, hands-on verification and external credentials have separate requirements.')
        ]),
      type: 'final'
    }
  ];
})();
