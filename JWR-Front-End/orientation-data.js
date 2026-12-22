// Orientation content only. Standard training and hub resources live separately.
// Keep chapter IDs stable and change the version when its quiz changes.
const ORIENTATION = (() => {
  const version = '1.0';
  const chapter = (id, title, summary, scenes, questions) => ({id, title, summary, version, scenes, questions});
  const visit = (id, title, summary, visitId) => ({id, title, summary, version, visitId});
  const scene = (speaker, line, choices) => ({speaker, line, choices});
  const choose = (text, reaction, care, recommended = true) => ({text, reaction, care, recommended});
  const question = (prompt, choices, answer, explanation) => ({prompt, choices, answer, explanation});

  return {topics:[
    {
      id:'who-is-jwr',
      title:'Who is JWR?',
      summary:'Get to know the company, the values behind its work, and the CARE standards you will practice.',
      chapters:[
        chapter('a-family-company','A family company','Meet JWR and practice introducing yourself on a first visit.',[
          scene('Taylor Reed','Your first assignment is with Alex. Before you ring the bell, tell me how you’ll introduce yourself.',[
            choose('I’m your caregiver from JWR Health Services. Is this still a good time to go over today’s visit?','Alex knows who is at the door and can tell you whether it is a good time to get started.',['C','R']),
            choose('I’m here to get everything on your list done. Where do you want me to start?','Alex does not know which company you represent and feels rushed to give instructions. Try starting with your name, role, and purpose.',['R','E'],false)
          ]),
          scene('Alex','I haven’t worked with JWR before. What does the name stand for?',[
            choose('Johnson with Riley. The two families came together to start JWR Health Services.','Alex connects your introduction to the company name and has an opening to ask about the visit.',['A','R']),
            choose('It’s just the name on the schedule. We can talk about it later.','Alex still has a simple, unanswered question. A brief answer can help establish who is providing the service.',['E'],false)
          ])
        ],[
          question('What does JWR stand for?',['Johnson with Riley','Johnson Wellness and Recovery','Joint Wellbeing Resources'],0,'JWR stands for Johnson with Riley.'),
          question('How did the company get started?',['A single household named a caregiver service','The Johnson and Riley families came together','Two client households combined their service plans'],1,'The Johnson and Riley families joined to start JWR Health Services.'),
          question('What belongs in your first introduction at a client’s door?',['A detailed list of everything on your schedule','The fastest route to the first task','Your name, role, company, and why you’re there'],2,'A clear introduction helps a client understand who is at the door and the purpose of the visit.'),
          question('What does representing JWR during a home visit look like?',['Completing agreed services with dependability and respect','Promising whatever will satisfy the client that day','Setting aside the client’s routine so the visit runs faster'],0,'Dependability and respect are visible in the way you carry out the agreed visit.'),
          question('Alex says they were expecting someone else. What should you do?',['Begin with the tasks written on your schedule','Pause, clarify your role, and check the assignment if there is uncertainty','Ask Alex to tell you about the other caregiver'],1,'Clarify who you are and confirm the assignment before starting care.')
        ]),
        chapter('family-trust-care','Family, Trust, and Care','Practice showing JWR’s values in an ordinary conversation at home.',[
          scene('Alex','Everyone has their own way of making breakfast. I’d like to tell you how I do mine.',[
            choose('I’d like to hear it. What would you like to do yourself, and where would you like help?','Alex explains their routine. You can provide the support they want while leaving room for independence.',['R','E']),
            choose('It’ll be simpler if I make breakfast my usual way.','You finish quickly, but Alex loses a chance to stay involved in an everyday routine. Ask how they want the visit to go.',['R','E'],false)
          ]),
          scene('Alex','Could you tell Taylor we finished everything? It’s okay if we leave the rest today.',[
            choose('I can tell Taylor what we did and what we left for later. That helps the next person know what you need.','Alex understands that the record will reflect their choice and that unfinished care can be followed up.',['A','C']),
            choose('Sure. I’ll put that we finished the visit and leave the details out.','The handoff no longer tells the next caregiver what actually happened. Accurate records support trust.',['A'],false)
          ])
        ],[
          question('Which example reflects Family during a visit?',['Assume you know what the client prefers','Listen to the client’s routine and treat them with dignity','Offer extra help without asking'],1,'Family shows up as dignity, kindness, and attention to the person’s preferences.'),
          question('Which action builds Trust?',['Promise a task will be done before you check the plan','Say the visit went smoothly and leave out a missed task','Follow through on what you said and report what actually happened'],2,'Consistent follow-through and accurate information help clients and coworkers trust your word.'),
          question('Which action reflects Care?',['Offer the agreed help while supporting what the client wants to do independently','Take over because it is faster','Keep going when the client asks to pause'],0,'Care supports safety, independence, and well-being.'),
          question('Alex chooses to leave one task for another visit. What should your record say?',['Everything was completed','Which task was left, what the client said, and what follow-up was arranged','The task was probably completed later'],1,'An accurate record tells the next caregiver what remains open and who will follow up.'),
          question('What connects Family, Trust, and Care?',['They define a list of tasks for every home','They apply only when a visit is going as planned','They guide how JWR treats clients and delivers agreed services'],2,'JWR’s values guide decisions during routine visits and unexpected changes.')
        ]),
        chapter('jwr-care-standards','CARE in practice','Apply Consistent, Accountable, Respectful, and Empathetic to everyday choices.',[
          scene('Alex','I’m taking a little longer today. Are you in a hurry?',[
            choose('We can take this one step at a time. What would make this easier for you?','Alex has time to explain what they need. Listening supports a calmer visit.',['E','R']),
            choose('We’re on a schedule, so let’s finish this first.','Alex goes quiet and is less likely to tell you what is difficult. Give them time and listen before deciding what comes next.',['E','R'],false)
          ]),
          scene('Taylor Reed','I heard you offered to check on a question for Alex. What happens next?',[
            choose('I’ll confirm who can answer, tell Alex what follow-up was arranged, and hand it off if it’s still open.','Taylor knows who owns the next step and Alex can tell when to expect an update.',['A','C']),
            choose('I mentioned it earlier, so I’ll assume someone has it.','The question has no clear owner. A handoff is stronger when the next person confirms who will follow up.',['A'],false)
          ])
        ],[
          question('What does Consistent look like before a visit?',['Use the current service plan and prepare for the agreed tasks','Rely on how another client likes the same task','Skip preparation when you think the visit will be simple'],0,'Consistent care starts with preparation and the client’s current plan.'),
          question('Which choice best demonstrates Accountable?',['Wait and hope another caregiver notices an open task','Make a promise before checking who can help','Document what happened and confirm the follow-up owner'],2,'Accountability includes accurate records and follow-through.'),
          question('Which response is Respectful when Alex asks to wait?',['Repeat the request louder','Acknowledge the choice and ask if they want to revisit it later','Set the time yourself and continue'],1,'Respect includes listening to a client’s preference and honoring their choice.'),
          question('What demonstrates Empathetic care?',['Listen to what is difficult and give the client time to respond','Tell the client other people find the task easy','Direct the conversation toward the schedule immediately'],0,'Empathy is shown through listening, patience, and attention to the person’s needs.'),
          question('Which set of terms does this orientation use as the CARE standards?',['Careful, Active, Ready, Efficient','Consistent, Accountable, Respectful, Empathetic','Committed, Available, Responsive, Engaging'],1,'Consistent, Accountable, Respectful, and Empathetic are the terms used in this orientation.')
        ])
      ]
    },
    {
      id:'showing-up',
      title:'Showing up for clients',
      summary:'Prepare for the assignment, communicate a delay, and help the office arrange coverage when plans change.',
      chapters:[
        chapter('prepare-for-the-visit','Prepare before you leave','Check what the visit requires before you arrive at the home.',[
          scene('Taylor Reed','The schedule has an updated assignment. You worked with Alex yesterday. How will you prepare today?',[
            choose('I’ll open the current assignment and service plan, check the time and tasks, and clarify anything I don’t understand.','You spot a change before leaving and can confirm what to bring and what to do.',['C','A']),
            choose('I’ll use what I remember from yesterday and check once I’m at the door.','You risk arriving with old information. Check the current plan and assignment before the visit.',['C'],false)
          ]),
          scene('Taylor Reed','One note on the new assignment is unclear. What will you do with it?',[
            choose('I’ll ask the designated work contact to clarify the instruction before I attempt it.','The instruction can be clarified before the client is expecting the task.',['A','C']),
            choose('I’ll use my best guess so I don’t have to ask again.','A guess can turn into a service the client did not expect. Ask for clarification before taking action.',['A','R'],false)
          ])
        ],[
          question('What should guide your preparation for today’s visit?',['Yesterday’s routine alone','The current assignment and service plan','A similar visit from last week'],1,'The current assignment and plan may reflect changes since the last visit.'),
          question('What should you verify before leaving for a new assignment?',['The scheduled time, agreed tasks, and how to raise a question','Which tasks you could add if you finish early','Only the client’s first name'],0,'Preparation includes checking timing, tasks, and the approved communication route.'),
          question('An assignment note is unclear. What should happen before you act on it?',['Make the interpretation that saves the most time','Ask the client to sign off on a new task','Ask the designated contact to clarify'],2,'Clarifying the instruction before acting helps keep the visit within the plan.'),
          question('Why is yesterday’s visit not enough to prepare for today?',['Past notes never contain useful information','The current assignment may have changed','A caregiver should use only verbal instructions'],1,'Past visits provide context, but the current assignment and plan guide today’s work.'),
          question('Which CARE standard is most directly visible in preparing before each visit?',['Empathetic','Respectful','Consistent'],2,'Reliable preparation is a concrete way to show Consistent care.')
        ]),
        visit('communicate-a-delay','Running late','Use the simulated phone to practice responding to a delay and reporting actual visit times.','running-late'),
        chapter('coverage-when-plans-change','When you can’t cover a shift','Practice communicating early when a client may be waiting for support.',[
          scene('Taylor Reed','Imagine you already know you may be unable to cover an upcoming shift. What do you do first?',[
            choose('I’ll check the current process and let the office know through the designated channel so coverage can be arranged.','The office has time to review the assignment and arrange help.',['A','C']),
            choose('I’ll mention it in a group chat and assume someone will volunteer.','The office has no confirmed notice. The client might still be expecting you.',['A','C'],false)
          ]),
          scene('Taylor Reed','Now imagine an unexpected problem means you can’t make an assigned visit today. What information would help the office?',[
            choose('I’ll let them know which assignment is affected, when the visit is due, and whether I can still cover any part of it.','The office can identify the affected visit and respond without guessing what happened.',['A','E']),
            choose('I’ll wait until the schedule is over so I don’t interrupt anyone.','The client may wait for help that is no longer on the way. Communicate as soon as you can through the approved route.',['A','E'],false)
          ])
        ],[
          question('You may need time off for an upcoming shift. What should you do?',['Tell the office early through the current request process','Ask a client to reschedule the visit directly','Wait until the day of the visit even if you already know'],0,'Early notice gives the office time to arrange coverage.'),
          question('What information helps the office act on a same-day absence?',['A detailed personal explanation','The affected assignment, when it is due, and whether you can cover it','Only that you will not be available'],1,'The office needs to identify the affected visit and decide what coverage is needed.'),
          question('You tell a coworker you cannot make the visit. What still matters?',['Assume that a coworker will always report it for you','Ask the client to check the schedule','Notify the designated office contact through the current process'],2,'A coworker conversation may not reach the staff member who can arrange coverage.'),
          question('Why speak up when you first know coverage may change?',['It gives the office time to protect continuity of care','It transfers your scheduled tasks to the client','It makes a schedule update unnecessary'],0,'Early communication helps minimize disruption to the client.'),
          question('What determines the exact process for schedule changes?',['What another provider did at your last job','The current JWR procedure and designated office instructions','The first coworker available to respond'],1,'Check the current approved process for exact steps, contacts and any required records.')
        ])
      ]
    },
    {
      id:'respect-and-privacy',
      title:'Respecting clients at home',
      summary:'Ask permission, respond to refusal, and protect private information during a handoff.',
      chapters:[
        chapter('permission-and-independence','Ask before you help','Practice offering help in a way that gives Alex control over their routine.',[
          scene('Alex','I can button my own shirt. It just takes me longer.',[
            choose('Take your time. Would you like help with any part of getting ready?','Alex stays involved and can ask for the help they prefer.',['R','E']),
            choose('Let me do it quickly and we can move on.','Alex loses a chance to do something independently. Offer help and ask permission first.',['R'],false)
          ]),
          scene('Alex','I’m fine for now. Could you check back in a bit?',[
            choose('Of course. I’ll give you some space and check back when you’re ready.','Alex knows the offer still stands and that you heard their preference.',['R','E']),
            choose('We can finish it now while I’m already here.','Alex may feel pressured to say yes. Acknowledge the request and give them time.',['R','E'],false)
          ])
        ],[
          question('Alex can do part of the task independently. What should you do?',['Take over so the schedule stays on track','Ask what help they want and let them do what they can','Assume they need no support at all'],1,'Supporting independence includes asking where help is wanted.'),
          question('What should happen before you begin hands-on support?',['Explain what you are offering and ask permission','Begin and explain only if Alex objects','Ask when the previous caregiver did the same task'],0,'An explanation and permission give the client a chance to choose and ask questions.'),
          question('Alex asks you to check back later. Which response respects that?',['Continue because the task is on the plan','Leave without telling anyone the task remains open','Acknowledge the request and agree on a check-in if appropriate'],2,'A check-in can preserve the client’s choice and keep care needs visible.'),
          question('Which choice best supports dignity?',['Discuss Alex’s routine as if they were not in the room','Speak directly to Alex and let them describe their preferences','Tell Alex that their request will make your shift harder'],1,'Speak to the client directly and include them in decisions about their care.'),
          question('Why explain each step before helping?',['It gives the client an opportunity to understand, ask, and decide','It removes the need to listen once the task starts','It lets you use the same pace for everyone'],0,'Explaining help makes it easier for the client to choose and stay involved.')
        ]),
        visit('client-asks-to-wait','When a client asks to wait','Respond to a declined shower, check back, and carry any unfinished care into the handoff.','shower-choice'),
        visit('privacy-at-shift-change','Privacy at shift change','Check who is authorized, respond to a relative, and give a private handoff.','private-handoff')
      ]
    },
    {
      id:'understanding-home-care',
      title:'Understanding home care',
      summary:'Recognize common service types, use the plan to decide what is assigned, and respond when a request falls outside it.',
      chapters:[
        chapter('services-and-daily-living','Recognize common home care services','Distinguish support with self-care, household routines, companionship, and other assigned services.',[
          scene('Taylor Reed','Alex’s plan lists help getting dressed and help with breakfast preparation. What kind of daily activities are these?',[
            choose('Getting dressed is basic self-care. Breakfast preparation supports the household routine. I’ll check how Alex wants each task done.','The two tasks support different needs. The plan and Alex’s preferences guide what help you offer.',['C','R']),
            choose('They’re both in the kitchen routine, so I can treat them as one task and handle them the same way.','This misses the difference between self-care and household activity. Ask Alex where support is wanted for each.',['C','E'],false)
          ]),
          scene('Alex','My last caregiver helped a different client with a big outdoor project. Can you do the same here?',[
            choose('Let’s check what’s assigned for your visit. If it isn’t clear, I’ll ask Taylor to clarify.','Alex sees that you are taking the request seriously and checking what can be arranged.',['C','A']),
            choose('If it’s a chore someone has done before, I can add it to today’s visit.','Another client’s assignment does not establish what is approved for Alex. Check the individual plan.',['C','A'],false)
          ])
        ],[
          question('Which activity is an example of basic daily self-care, often called an ADL?',['Preparing a shopping list','Getting dressed','Planning a meal'],1,'Getting dressed is a basic self-care activity.'),
          question('Which activity is an example of an instrumental daily living activity, or IADL?',['Bathing','Dressing','Planning or preparing a meal'],2,'Meal planning and preparation support independent household living.'),
          question('What is an example of companionship support?',['Talking with the client or taking part in an agreed activity together','Adding a home repair because a tool is available','Changing the visit schedule without checking'],0,'Companionship centers on agreed social connection or activities.'),
          question('What is one purpose of respite care?',['Take over all the client’s decisions','Give a regular caregiver a period of relief','Provide every possible household service'],1,'Respite gives the usual caregiver time away while agreed support continues.'),
          question('What tells you which services you are expected to provide on this visit?',['The list you used for another client','Whatever happens to be in the home','The individual assignment and service plan, clarified with supervision if needed'],2,'A service category describes a type of support. The individual plan defines what is assigned.')
        ]),
        chapter('read-the-service-plan','Use the individual service plan','Choose how to handle an incomplete instruction or a change in the client’s preference.',[
          scene('Alex','Can we do the meal prep first today instead of starting the other task?',[
            choose('Let’s look at the plan and see what can be done in a different order. What’s important to you this morning?','Alex can explain their preference while you check what the visit allows.',['E','C','R']),
            choose('The order was written down, so we can’t discuss changing it.','Alex’s preference goes unheard. Check what is flexible in the plan before deciding.',['R','C'],false)
          ]),
          scene('Taylor Reed','The plan lists support, but the exact task you were asked to do is unclear. What are you going to record?',[
            choose('What Alex asked for, what we actually did, and what is still waiting for clarification.','The record distinguishes a request from care that was actually delivered.',['A','C']),
            choose('I’ll record that the planned support was completed because we spoke about it.','The record would show a task that may never have been done. Record the actual outcome.',['A'],false)
          ])
        ],[
          question('Alex wants to change the order of two agreed tasks. What is a good first step?',['Hear their preference and check what the plan allows','Reject every requested change','Accept a new order without reviewing the plan'],0,'Listening and checking the plan helps you respond to the preference while staying within the assignment.'),
          question('What should you do when a task description is unclear?',['Treat it as permission to add related tasks','Ask the designated supervisor for clarification','Record it as complete and ask on your next shift'],1,'Asking before acting helps avoid doing something outside the assigned plan.'),
          question('Which statement belongs in the visit record?',['The client probably wanted all related tasks done','Someone else usually handles it','What was requested, what happened, and what is still open'],2,'A factual record enables the next caregiver or supervisor to follow up.'),
          question('Does a request from the client automatically update the service plan?',['Yes, if the request feels reasonable','A request is information to consider and clarify through the approved process','Yes, once it is entered in the visit note'],1,'Hear the request and check the current plan and authorization before acting.'),
          question('When is a service plan especially useful?',['When preparing, when a request changes, and when documenting the visit','Only at the end of the month','Only during the very first visit'],0,'The plan guides preparation, decisions during the visit, and follow-up.')
        ]),
        visit('respond-outside-the-plan','A request outside the plan','Check the plan, handle the request respectfully, and ask Taylor how to proceed.','outside-plan')
      ]
    },
    {
      id:'complete-the-shift',
      title:'Completing a JWR shift',
      summary:'Notice hazards, document the visit accurately, and close the loop with the next caregiver.',
      chapters:[
        visit('notice-a-kitchen-hazard','Kitchen safety check','Notice what is in Alex’s walking area, consult the fictional safety instructions, and decide how to proceed.','kitchen-safety'),
        chapter('document-the-visit','Document what happened','Use a fictional visit record to distinguish observations, actual times, and unfinished tasks.',[
          scene('Taylor Reed','The schedule says 9:00, but you arrived at 9:12. What should you use in the simulated visit record?',[
            choose('I’ll enter 9:12 and add the relevant context through the approved process.','The record shows the actual arrival, so another person can understand the difference from the schedule.',['A','C']),
            choose('I’ll enter 9:00 so the record matches the scheduled shift.','Matching the planned time hides what actually happened. Record the actual arrival.',['A'],false)
          ]),
          scene('Taylor Reed','You find an error in your note after entering it. What will you do?',[
            choose('I’ll check the approved correction process, report the error if needed, and make sure the corrected note reflects what happened.','The team can follow the correction and rely on the updated record.',['A','C']),
            choose('I’ll leave it alone because the rest of the note is right.','An incorrect detail can still affect the next caregiver’s decision. Use the approved correction process.',['A'],false)
          ])
        ],[
          question('Which arrival time belongs in the simulated record if you got there at 9:12 for a 9:00 visit?',['9:00','The midpoint between 9:00 and 9:12','9:12'],2,'The record should reflect the time you actually arrived.'),
          question('Which note is most useful to the next caregiver?',['Meal preparation completed. Alex declined the shower. Taylor will follow up.','Pretty good visit. Everything was probably handled.','Alex was difficult, so I moved on.'],0,'The first note describes observable facts, the unfinished task, and who is following up.'),
          question('What should you do if a visit note contains an error?',['Leave it so the original entry stays consistent','Use the approved correction process and seek help if it is unclear','Ask the next caregiver to guess what you meant'],1,'Corrections should reflect what happened and follow JWR’s approved process.'),
          question('You offered a task and Alex declined. How should you record it?',['The task was completed because you offered it','Leave it out because there was no care to record','The task was offered and declined, with any follow-up that was arranged'],2,'Accurately recording a refusal keeps pending care visible.'),
          question('What are the clock and visit notes in this chapter?',['Fictional practice for documenting actual work','Live client records that can be submitted to the office','A replacement for approved visit verification'],0,'These are fictional examples. Use approved work systems and instructions for real visits.')
        ]),
        chapter('close-the-loop','Close the loop at handoff','Identify unfinished care, choose a person to follow up, and confirm that they understood.',[
          scene('Next caregiver','I’m taking over now. What should I know about Alex’s visit?',[
            choose('In private, I’ll share what was completed, explain what is still open, and tell you who agreed to follow up.','The next caregiver can continue the visit without asking Alex to reconstruct it.',['A','R']),
            choose('Everything was mostly fine. Read the schedule when you have time.','The incoming caregiver does not know which task is still open. Share specific facts privately.',['A','R'],false)
          ]),
          scene('Next caregiver','I heard there’s something for me to do, but I’m not sure which part is mine.',[
            choose('Let’s confirm the next step together. You’ll check in with Alex about the open task, and I’ll tell Taylor we handed it off.','Both caregivers know what happens next and who owns each part.',['A','C']),
            choose('We’re short on time. You’ll see it when you go in.','The responsibility is still unclear and follow-up could be missed. Confirm the owner before leaving.',['A','C'],false)
          ])
        ],[
          question('What should a private shift handoff include?',['Everything you know about the client, whether relevant or not','Completed care, open items, and who owns the next step','Only the tasks listed on the schedule'],1,'An effective handoff is specific, relevant, and gives each open item an owner.'),
          question('When is an unfinished task clearly handed off?',['The receiving person confirms the next action and who will take it','You briefly mention that something remains','You write “see notes” without telling anyone'],0,'Confirmation makes it clear that both people understand what happens next.'),
          question('Where should you discuss relevant private client information with an authorized coworker?',['At the front door if someone is waiting','In a shared social chat','In a private setting or through an approved work channel'],2,'Use the approved channel or a private setting to protect the client’s information.'),
          question('A next caregiver misunderstands who will follow up. What should you do?',['Assume they will work it out later','Clarify the owner and ask them to confirm their understanding','Remove the item from the record'],1,'Clarifying and confirming prevents a missed or duplicated follow-up.'),
          question('Finishing the orientation simulation prepares you to do what in the hub?',['Start the separate standard training area and find other employee resources','Count every standard training as already completed','Skip future in-services or compliance updates'],0,'Orientation and standard training are separate. The hub gives you access to training, in-services, compliance, policies, forms, and videos.')
        ])
      ]
    }
  ]};
})();
