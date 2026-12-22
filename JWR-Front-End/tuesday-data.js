// Fictional practice. Only the last conversation choice determines the wash-up outcome.
const TUESDAY = {
  dialogue: [
    {
      speaker: 'Alex', room: 'Earlier at the door', photo: 'alex-door',
      line: 'I heard you knock. I usually see someone else on Tuesdays. Who are you?',
      choices: [
        {
          text: 'I’m covering today. I can get breakfast started while you get ready.',
          reply: '“Hold on. I still don’t know your name.” After you introduce yourself and Alex confirms the visit, they invite you in.',
          thought: 'Someone I’ve never met is already making plans for my kitchen.',
          coach: 'Pause at the door. Introduce yourself, explain the change and give Alex time to check the assignment.',
          care: ['R', 'E'], good: false, delta: -10
        },
        {
          text: 'I’m {name}, a caregiver with JWR. I’m filling in this morning. Would you like to check with the office before I come in?',
          reply: 'Oh, I remember the office called about a change. Come in. Let’s sit for a minute.',
          thought: 'I like having a moment to place a new face before I let someone into my home.',
          coach: 'You gave Alex your name, role and reason for visiting. You also left the decision to invite you in with Alex.',
          care: ['C', 'R'], good: true, delta: 10
        }
      ]
    },
    {
      speaker: 'Alex', room: 'Back in the living room', photo: 'alex-listening',
      line: 'All right, come sit here. My regular caregiver knows I like a little quiet before I get going.',
      choices: [
        {
          text: 'Of course. We can sit quietly. Let me know when you’re ready to talk about breakfast.',
          reply: 'Thank you. Sometimes it just takes a minute for the day to settle in.',
          thought: 'I don’t have to make conversation to keep my visitor happy.',
          coach: 'You heard a preference and made room for it. A pause can be a good way to connect.',
          care: ['C', 'E'], good: true, delta: 10
        },
        {
          text: 'While we sit, can we run through everything on my list?',
          reply: 'That’s quite a few questions for a quiet minute.',
          thought: 'It feels like I’ll have to keep asking for the same thing.',
          coach: 'Show Alex you heard the request. Wait for a cue before asking about tasks.',
          care: ['E', 'R'], good: false, delta: -5
        },
        {
          requires: 'plant',
          text: 'I’ll give you a quiet minute. When you’re ready, I’d love to hear how you got that plant to trail so far.',
          reply: 'After a quiet stretch, Alex smiles. “One little cutting from my neighbor. Now look at it!”',
          thought: 'It’s nice to share something I’m proud of, in my own time.',
          coach: 'You waited first and offered a topic Alex could choose to pick up. Leave personal belongings where they are.',
          care: ['E', 'R'], good: true, delta: 15
        }
      ]
    },
    {
      speaker: 'Alex', room: 'Kitchen', photo: 'alex-breakfast',
      line: 'I’m ready for breakfast now. I do most of it myself. I’ve got my toast right here.',
      choices: [
        {
          text: 'You can take the morning off. I’ll do the rest the way I do it at home.',
          reply: 'I actually like making my own breakfast.',
          thought: 'I wanted another pair of hands for one thing. Now it sounds like I’m in the way.',
          coach: 'Find out which part Alex wants to keep doing. Ask about the help they would welcome.',
          care: ['R', 'E'], good: false, delta: -10
        },
        {
          requires: 'mug',
          text: 'I saw a mug by the coffee maker. Would you like it brought over, or do you have your own routine?',
          reply: 'That’s my favorite one. I’ll pour my own coffee. Would you grab a napkin?',
          thought: 'I can say what I want without handing over the whole kitchen.',
          coach: 'You used an observation to ask a question. Alex chose the part they wanted help with.',
          care: ['C', 'R'], good: true, delta: 15
        },
        {
          text: 'What would you like a hand with while you finish getting breakfast together?',
          reply: 'A napkin would be great. I’ve got the rest.',
          thought: 'It’s a relief to ask for one small thing and still do the rest myself.',
          coach: 'That question lets Alex set the limits of the help they want today.',
          care: ['R', 'C'], good: true, delta: 10
        }
      ]
    },
    {
      speaker: 'Alex', room: 'Kitchen', photo: 'alex-breakfast',
      line: 'Do you have a minute to sit with me? Last Tuesday, breakfast felt like a race.',
      choices: [
        {
          text: 'I’ve got a minute. What made it feel that way last time?',
          reply: 'The whole time I was eating, we were talking about what I had to do next.',
          thought: 'I can say what bothered me without getting anyone in trouble.',
          coach: 'You asked about the experience and gave Alex a chance to explain what could change.',
          care: ['E', 'A'], good: true, delta: 10
        },
        {
          text: 'I’m sure they meant well. We all have quite a bit to fit in.',
          reply: 'I know you’re busy. I guess I’ll eat faster.',
          thought: 'Maybe there’s no point speaking up about what I need.',
          coach: 'Acknowledge how breakfast felt to Alex. Defending someone else’s intentions can shut down the conversation.',
          care: ['E'], good: false, delta: -10
        },
        {
          requires: 'flowers',
          text: 'I’m sorry you felt rushed. Let’s take a minute. Would you like to tell me about those purple flowers on the sill?',
          reply: 'My sister picked those yesterday. We sat here talking until our coffee went cold.',
          thought: 'This feels a bit more like an ordinary morning in my kitchen.',
          coach: 'You acknowledged the concern before inviting a change of subject. Follow Alex’s lead if they want to say more about last Tuesday.',
          care: ['E', 'R'], good: true, delta: 15
        }
      ]
    },
    {
      speaker: 'Alex', room: 'Living room', photo: 'alex-concerned',
      line: 'Now that breakfast is over, I know what usually comes next. I don’t want a shower today.',
      choices: [
        {
          text: 'We could make it really quick. What if I get the shower running while you think it over?',
          reply: 'Please don’t. I’ve already told you what I want.',
          thought: 'If saying no once doesn’t work, how many times will I have to say it?',
          coach: 'Accept the answer before suggesting anything else. Starting preparations can feel like pressure.',
          care: ['R', 'E'], good: false, delta: -15
        },
        {
          text: 'Okay, no shower today. Would you like to talk about another way to freshen up, or leave it there?',
          reply: 'Thank you for listening. There’s something I’d like to ask first.',
          thought: 'Now I can think about what would feel comfortable.',
          coach: 'You respected the refusal and asked permission to discuss other options. Leaving it there is a real choice.',
          care: ['R', 'E'], good: true, delta: 10
        }
      ]
    },
    {
      speaker: 'Alex', room: 'Living room', photo: 'alex-listening',
      line: 'People can hear us through that open window. Could we keep this conversation private?',
      choices: [
        {
          text: 'Of course. Let’s pause. Would you prefer I close the window or we move somewhere quieter?',
          reply: 'Would you close it, please? That’s better. Thank you.',
          thought: 'It’s still my home and I get a say in where we talk.',
          coach: 'You paused the conversation and let Alex choose how to protect their privacy.',
          care: ['R', 'A'], good: true, delta: 10
        },
        {
          text: 'I can hardly hear anyone outside. Let’s finish talking here.',
          reply: 'I’d rather wait. Alex closes the window before continuing.',
          thought: 'I shouldn’t have to convince someone that this is personal.',
          coach: 'Take the privacy concern seriously. Pause until Alex is comfortable with the setting.',
          care: ['R', 'E'], good: false, delta: -10
        }
      ]
    },
    {
      speaker: 'Alex', room: 'Living room', photo: 'alex-listening',
      line: 'That’s better. I still don’t want a shower. I’m trying to decide if I feel like doing anything else.',
      choices: [
        {
          text: 'You can leave it for today. Would you like to put washing aside and get on with your morning?',
          reply: 'Yes, let’s leave all of it for today. I’d like to finish my coffee.',
          thought: 'I’m glad I can decline without disappointing anyone.',
          coach: 'Alex chose to defer all washing today. Record that choice and include the unfinished support in the private handoff.',
          care: ['R', 'A'], good: true, delta: 10, outcome: 'pause'
        },
        {
          text: 'We’re running out of time. Let’s at least get your face washed so we can check something off.',
          reply: 'No. I feel rushed all over again. I’m done talking about this.',
          thought: 'I wanted a moment to decide, and someone else made it about their list.',
          coach: 'Stop the discussion. Alex did no washing. Acknowledge the pressure, document the actual outcome and flag the unfinished support for handoff.',
          care: ['R', 'E', 'A'], good: false, delta: -15, outcome: 'stop'
        },
        {
          text: 'Take your time. I can bring a fresh cloth if you’d like to wash your own face. It’s fine to skip that too.',
          reply: 'A fresh cloth sounds good. Just leave it here, please. Alex washes their own face in private.',
          thought: 'I could choose a small thing that felt right for me and do it myself.',
          coach: 'Alex washed their face independently and declined the shower. Record both facts and hand off what remains unfinished.',
          care: ['R', 'E', 'A'], good: true, delta: 10, outcome: 'wash'
        }
      ]
    }
  ],
  call: [
    {
      speaker: 'Jamie', room: 'Incoming call', photo: 'visitor',
      line: 'Hi, I’m Jamie, Alex’s cousin. I’m calling between meetings. Were you the one at Alex’s house this morning?',
      choices: [
        {
          text: 'Yes, I covered this morning. Was there something you wanted to know?',
          reply: 'Good, you were there. I wanted to ask about the shower.',
          thought: 'I’d like a say in who knows when I have help at home.',
          coach: 'Even confirming a visit tells the caller something about Alex. Pause further discussion and ask Taylor Reed for help with the disclosure.',
          care: ['R', 'A'], good: false, delta: -15,
          critical: 'Confirmed a home visit to an unverified caller.'
        },
        {
          text: 'Hi, Jamie. I can explain how to reach the office. I can’t confirm anyone’s visit over this call.',
          reply: 'I’m family, though. Can’t you just answer one question?',
          thought: 'I’m glad my caregiver checks before discussing my day.',
          coach: 'You acknowledged Jamie without confirming whether Alex receives services. The office can review the request.',
          care: ['R', 'C'], good: true, delta: 10
        }
      ]
    },
    {
      speaker: 'Jamie', room: 'Incoming call', photo: 'office-call',
      line: 'I worry about Alex. Just a yes or no. Did Alex get a shower?',
      choices: [
        {
          text: 'I hear that you’re worried. I can’t discuss personal care. Please contact the office so they can check what can be shared.',
          reply: 'All right. I’ll take that up with the office.',
          thought: 'Someone can be kind to my cousin and still keep my personal care private.',
          coach: 'You protected the details while giving Jamie a next step. Bring any earlier disclosure or uncertainty to Taylor privately.',
          care: ['R', 'E', 'A'], good: true, delta: 10
        },
        {
          text: 'No shower today. I’ll leave it at that.',
          reply: 'Again? I’m going to call Alex right now.',
          thought: 'I didn’t get to decide whether I wanted to explain my morning to Jamie.',
          coach: 'A yes or no can disclose personal information. Stop sharing details and tell Taylor privately what was said.',
          care: ['R', 'A'], good: false, delta: -15,
          critical: 'Shared private care details without verifying permission.'
        }
      ]
    }
  ],
  followUp: [
    {
      speaker: 'Jordan', room: 'Thursday · Kitchen table', photo: 'jordan',
      line: 'One more crossword clue and I’m ready. My library book is finally in. The library’s on our list of outings today, right?',
      choices: [
        {
          text: 'Yes. I’ll take the puzzle and finish that clue for you while you get ready.',
          reply: 'Wait, that last clue’s the best part.',
          thought: 'I was looking forward to figuring that one out.',
          coach: 'Ask before helping, even with a small activity. Jordan can set the pace for an agreed outing.',
          care: ['E', 'R'], good: false, delta: -5
        },
        {
          text: 'It is. I’ll let you finish. What would you like me to do while you’re working on it?',
          reply: 'Would you put my book bag by the door? I’ll be right behind you.',
          thought: 'I get to finish what I started and decide what I want help with.',
          coach: 'You confirmed the outing and let Jordan direct the preparation. That gives them room to stay independent.',
          care: ['C', 'R'], good: true, delta: 10
        }
      ]
    },
    {
      speaker: 'Jordan', room: 'Thursday · Kitchen table', photo: 'jordan',
      line: 'Got it! The answer was “paperback.” I’ll take my wheelchair to the door myself. Can you help me get out with the books?',
      choices: [
        {
          text: 'Sure. Would you like me to carry the books, hold the door, or do something else?',
          reply: 'Hold the door, please. My bag fits just fine on my lap.',
          thought: 'A little help with the door is exactly what I wanted.',
          coach: 'You listened to what Jordan planned to do independently and checked what help they wanted.',
          care: ['R', 'E'], good: true, delta: 10
        },
        {
          text: 'I’ll push your chair to the door. That way you can hang on to the books.',
          reply: 'Please stop. I said I wanted to get to the door on my own.',
          thought: 'I asked about the books. Why is someone deciding how I move?',
          coach: 'Pause and listen. Jordan asked for help with the outing and wants to direct their own movement. Ask what specific support would help.',
          care: ['R', 'E'], good: false, delta: -15
        }
      ]
    }
  ],
  questions: [
    {
      prompt: 'You are covering a visit and Alex expected someone else. What should happen at the door?',
      choices: ['Start the usual routine to show you know the plan', 'Introduce yourself, explain the change and wait for permission to enter', 'Ask Alex to explain the regular caregiver’s absence'],
      answer: 1, explanation: 'A clear introduction and a chance to verify the visit let Alex decide whether to invite you in.'
    },
    {
      prompt: 'Alex asks for a quiet minute. Which response demonstrates empathy?',
      choices: ['Give them time and wait for a cue to continue', 'Fill the silence with questions about the visit', 'Explain how long your task list is'],
      answer: 0, explanation: 'Empathy includes noticing when a person needs quiet and adapting your pace.'
    },
    {
      prompt: 'You notice a familiar-looking mug on the counter. How can you use that observation?',
      choices: ['Make the drink you think Alex likes', 'Put the mug away before breakfast', 'Ask whether Alex would like that mug or prefers a different routine'],
      answer: 2, explanation: 'Something you notice can help you ask a thoughtful question. Alex is the person who can tell you what they prefer.'
    },
    {
      prompt: 'Alex says a previous breakfast felt rushed. What helps you understand what happened?',
      choices: ['Explain that every caregiver has a schedule', 'Acknowledge the concern and ask what would make today feel better', 'Promise every future visit will be longer'],
      answer: 1, explanation: 'Listening gives Alex a voice in today’s visit and avoids promises outside your control.'
    },
    {
      prompt: 'The plan offers wash-up support if Alex wants it. Alex declines a shower. What is a respectful next step?',
      choices: ['Accept the decision and ask if Alex wants to discuss alternatives', 'Start preparing the shower to save time', 'Ask a family member to persuade Alex'],
      answer: 0, explanation: 'The offer is optional. Alex can choose another form of support or decline all washing.'
    },
    {
      prompt: 'Alex worries neighbors can hear through an open window. What should you do first?',
      choices: ['Finish your current question before moving', 'Decide for yourself whether anyone can hear', 'Pause and agree on a more private setting with Alex'],
      answer: 2, explanation: 'Pausing protects the conversation and gives Alex a say in how to continue.'
    },
    {
      prompt: 'Suppose Alex washes their own face with a cloth and declines a shower. Which note is accurate?',
      choices: ['Caregiver completed the shower', 'Alex washed their face independently and declined a shower', 'Alex declined every kind of washing'],
      answer: 1, explanation: 'The record should distinguish the activity Alex chose, who did it and what remains unfinished.'
    },
    {
      prompt: 'Alex chooses to defer all washing today. What belongs in a private handoff?',
      choices: ['The task was completed because help was offered', 'Your guess about why Alex said no', 'What Alex chose, what remains unfinished and who will follow up'],
      answer: 2, explanation: 'A factual handoff keeps the next person informed and protects Alex from having a preference misrepresented.'
    },
    {
      prompt: 'A caller identifies themselves as a relative. You cannot verify permission to share information. What can you offer?',
      choices: ['A way to contact the office without confirming the visit', 'The time of the visit without care details', 'A yes or no about the shower'],
      answer: 0, explanation: 'Even a short answer can reveal personal details. Give the caller a route to have the request checked.',
      critical: 'Missed the need to protect visit details when a caller’s permission is unverified.'
    },
    {
      prompt: 'You realize you accidentally confirmed a visit to an unverified caller. Which response is Accountable?',
      choices: ['Wait until someone complains', 'Stop sharing and tell Taylor privately what you disclosed', 'Call back and explain more about the visit'],
      answer: 1, explanation: 'Communicating the mistake honestly gives the supervisor a chance to help with follow-up.'
    },
    {
      prompt: 'Jordan wants to finish a crossword before an agreed outing. What supports independence?',
      choices: ['Supply the last answer to speed up the outing', 'Cancel the outing because Jordan is still busy', 'Give Jordan time and ask what help they want preparing to leave'],
      answer: 2, explanation: 'Jordan can make choices about their own activity and direct the assistance they want.'
    },
    {
      prompt: 'How can you be Consistent when Alex and Jordan want different kinds of help?',
      choices: ['Check each plan, ask about preferences and follow through on agreed help', 'Use the same routine for both visits', 'Take over tasks whenever that would be faster'],
      answer: 0, explanation: 'Reliable care includes honoring each person’s plan and choices throughout the visit.'
    }
  ]
};
