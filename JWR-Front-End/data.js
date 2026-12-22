const CONTENT = {
  "welcome": "The Johnson and Riley families joined together to create JWR. We want clients to feel they chose a professional, kind, respectful, and patient caregiver who treats them like family.",
  "services": "In-home care \u00b7 Respite \u00b7 Transportation \u00b7 Adult day services at Elizabeth\u2019s Place",
  "values": {
    "Family": "Learn what matters to the client. Ask how they want to be helped.",
    "Trust": "Arrive prepared, communicate early, protect privacy, and document what actually happened.",
    "Care": "Ask permission, follow the plan, respect choices, and pass along unfinished work."
  },
  "topics": [
    "Blood Borne Pathogen and Infection Control",
    "Corporate Compliance",
    "Cultural Competency and Diversity",
    "De-Escalation Skills",
    "Environmental Safety",
    "First Aid",
    "HIPAA Privacy and Security",
    "Limited English Proficiency",
    "Person-Centered Planning",
    "Trauma-Informed Care"
  ],
  "policies": [
    "Planned time off: give at least two weeks\u2019 notice and complete a request form at the office. If unable to come in, call the office and leave a message if nobody answers.",
    "Emergency absence: call the office or have someone call as soon as possible so JWR can arrange client coverage.",
    "Late arrivals, no-shows, avoidable last-minute call-ins, and delayed communication can leave clients without expected support.",
    "At hire, caregivers agree to cover Ingham, Eaton, and Clinton counties."
  ],
  "visits": [
    {
      "id": "shower-choice",
      "title": "A client asks to wait",
      "tag": "Choice & trust",
      "desc": "A morning visit with Alex. Make room for their preferences.",
      "steps": [
        {
          "room": "Front door",
          "speaker": "Alex",
          "line": "Come in. I felt rushed last time. I\u2019d rather wait on the shower.",
          "hint": "The plan allows another time. Ask Alex what works.",
          "choices": [
            {
              "text": "What time would feel better for you?",
              "reaction": "Alex relaxes. \u201cAfter breakfast.\u201d",
              "good": true,
              "effect": {
                "trust": 1,
                "shower": "pending after breakfast"
              }
            },
            {
              "text": "We need to shower now.",
              "reaction": "Alex turns away. \u201cYou\u2019re not listening.\u201d",
              "good": false,
              "effect": {
                "trust": -1
              }
            }
          ]
        },
        {
          "room": "Living room",
          "speaker": "Alex",
          "line": "I want to know what you\u2019re going to do before you touch my arm.",
          "hint": "Ask permission and explain each step.",
          "choices": [
            {
              "text": "May I help you stand? We can pause whenever you want.",
              "reaction": "\u201cYes. Thank you for asking.\u201d",
              "good": true,
              "effect": {}
            },
            {
              "text": "Take Alex\u2019s arm and start moving.",
              "reaction": "Alex flinches and pulls back.",
              "good": false,
              "effect": {}
            }
          ]
        },
        {
          "room": "Kitchen",
          "speaker": "Alex",
          "line": "Breakfast was good. I\u2019m still not ready for a shower today.",
          "hint": "Respect a continued refusal; don\u2019t mark care complete.",
          "choices": [
            {
              "text": "That\u2019s your choice. Would you like a washcloth instead?",
              "reaction": "\u201cA washcloth would help. Let\u2019s leave the shower for another visit.\u201d",
              "good": true,
              "effect": {
                "shower": "pending; client declined today; Taylor to follow up"
              }
            },
            {
              "text": "Record the shower as completed.",
              "reaction": "The visit record no longer matches what happened.",
              "good": false,
              "effect": {}
            }
          ]
        },
        {
          "room": "Shift handoff",
          "speaker": "Incoming caregiver Morgan",
          "line": "What is left to do, and who is following up?",
          "hint": "Pass on the actual pending task and a named follow-up.",
          "choices": [
            {
              "text": "Alex declined the shower. A washcloth was offered. Taylor will review the plan with Alex.",
              "reaction": "Morgan: \u201cShower is pending. I\u2019ll confirm Taylor has the update.\u201d",
              "good": true,
              "effect": {
                "handoff": "Morgan confirmed Taylor follow-up"
              }
            },
            {
              "text": "Everything is done.",
              "reaction": "Morgan assumes no follow-up is needed; Alex\u2019s preference is lost.",
              "good": false,
              "effect": {}
            }
          ]
        }
      ],
      "questions": [
        {
          "text": "Who chooses when the shower happens within the plan?",
          "options": [
            "Alex, with support from the caregiver",
            "The caregiver alone",
            "The incoming relative"
          ],
          "correct": 0,
          "explanation": "Person-centered planning starts with the client\u2019s preferences."
        },
        {
          "text": "Alex pulls away. What comes first?",
          "options": [
            "Pause and ask permission",
            "Finish quickly",
            "Call it noncompliance"
          ],
          "correct": 0,
          "explanation": "Trauma-informed care gives control, explanation, and permission."
        },
        {
          "text": "What belongs in the visit record?",
          "options": [
            "Alex declined; alternative offered; shower pending",
            "Shower complete",
            "A guess about Alex\u2019s motives"
          ],
          "correct": 0,
          "explanation": "Document observable events accurately."
        },
        {
          "text": "What makes a useful handoff?",
          "options": [
            "Pending task, next step, responsible person, confirmation",
            "\u201cAll fine\u201d",
            "Private update to any visitor"
          ],
          "correct": 0,
          "explanation": "A confirmed next step protects continuity."
        },
        {
          "text": "Does a hint reduce your score?",
          "options": [
            "No",
            "Yes, one point",
            "Only on retakes"
          ],
          "correct": 0,
          "explanation": "Practice hints are free; assessment answers determine the score."
        }
      ]
    },
    {
      "id": "kitchen-safety",
      "title": "Kitchen safety check",
      "tag": "Notice & protect",
      "desc": "Look closely before care begins.",
      "steps": [
        {
          "room": "Kitchen",
          "speaker": "Alex",
          "line": "There\u2019s water by the sink. My walker needs to go through there.",
          "hint": "Read the safety checklist before starting care.",
          "choices": [
            {
              "text": "Ask Alex to wait safely; check the safety checklist.",
              "reaction": "Alex stays seated while you plan a clear walking path.",
              "good": true,
              "effect": {}
            },
            {
              "text": "Walk Alex through the wet area.",
              "reaction": "The walker slips slightly. Alex looks frightened.",
              "good": false,
              "effect": {}
            }
          ]
        },
        {
          "room": "Kitchen",
          "speaker": "You notice",
          "line": "Used care supplies sit beside the breakfast dishes.",
          "hint": "Use standard precautions and the sample instructions.",
          "choices": [
            {
              "text": "Use appropriate protection; dispose of supplies as instructed, clean, and wash hands.",
              "reaction": "Used supplies are separated from food and hands are clean.",
              "good": true,
              "effect": {}
            },
            {
              "text": "Move supplies with bare hands and prepare food.",
              "reaction": "Contamination can spread to the food area.",
              "good": false,
              "effect": {}
            }
          ]
        },
        {
          "room": "Kitchen",
          "speaker": "Alex",
          "line": "Could you clear the spill now?",
          "hint": "Keep Alex away from the hazard until the path is dry.",
          "choices": [
            {
              "text": "Clean and dry the spill; recheck the walking path.",
              "reaction": "Alex: \u201cI feel safer getting up now.\u201d",
              "good": true,
              "effect": {}
            },
            {
              "text": "Put a towel over it and leave.",
              "reaction": "The loose towel becomes another trip hazard.",
              "good": false,
              "effect": {}
            }
          ]
        },
        {
          "room": "Living room",
          "speaker": "Alex",
          "line": "What if I fell and couldn\u2019t get up?",
          "hint": "For an emergency, call emergency services and follow training. Don\u2019t attempt an unsafe lift.",
          "choices": [
            {
              "text": "I\u2019d get emergency help as needed, stay with you, and notify the office.",
              "reaction": "Alex knows you will stay and seek appropriate help.",
              "good": true,
              "effect": {}
            },
            {
              "text": "I\u2019d pull you up quickly by your arms.",
              "reaction": "An unsafe lift could injure both of you.",
              "good": false,
              "effect": {}
            }
          ]
        }
      ],
      "questions": [
        {
          "text": "First action for a spill in the walking path?",
          "options": [
            "Keep the client safely away and address the hazard",
            "Continue care across it",
            "Hide it with a loose towel"
          ],
          "correct": 0,
          "explanation": "Prevent exposure to the hazard before care."
        },
        {
          "text": "Used supplies near food require\u2026",
          "options": [
            "Standard precautions, proper disposal, cleaning, hand hygiene",
            "Bare-hand handling",
            "Only a photo"
          ],
          "correct": 0,
          "explanation": "Infection control prevents contamination; follow approved instructions."
        },
        {
          "text": "A serious fall with possible injury calls for\u2026",
          "options": [
            "Emergency help as needed and no unsafe lift",
            "Pulling on the client\u2019s arms",
            "Leaving the client alone"
          ],
          "correct": 0,
          "explanation": "Stay with the client, seek emergency help, and follow your training."
        },
        {
          "text": "A safe path is\u2026",
          "options": [
            "Clear and dry before walking",
            "Covered in loose towels",
            "Someone else\u2019s responsibility"
          ],
          "correct": 0,
          "explanation": "Recheck the environment after cleaning."
        },
        {
          "text": "What should be documented?",
          "options": [
            "The hazard and the action actually taken",
            "Invented details",
            "\u201cNothing happened\u201d"
          ],
          "correct": 0,
          "explanation": "Accurate documentation supports compliance and continuity."
        }
      ]
    },
    {
      "id": "private-handoff",
      "title": "A request at shift change",
      "tag": "Privacy & continuity",
      "desc": "Be warm, respectful, and careful with private information.",
      "steps": [
        {
          "room": "Front door",
          "speaker": "Relative Jamie",
          "line": "I\u2019m Alex\u2019s cousin. Tell me what happened today.",
          "hint": "Check approved contacts; family relationship alone is not authorization.",
          "choices": [
            {
              "text": "Let me check the approved contact instructions first.",
              "reaction": "Jamie waits while you review the contact list.",
              "good": true,
              "effect": {}
            },
            {
              "text": "Share Alex\u2019s visit details right away.",
              "reaction": "Alex overhears private information being shared and looks upset.",
              "good": false,
              "effect": {}
            }
          ]
        },
        {
          "room": "Living room",
          "speaker": "Contact instructions",
          "line": "Jamie is not listed. Alex\u2019s approved contact is Sam, for scheduling only. Care updates go to authorized care staff.",
          "hint": "Explain the boundary without disclosing care details.",
          "choices": [
            {
              "text": "I can help you reach the office, but I can\u2019t share private care details.",
              "reaction": "Jamie: \u201cOkay. I\u2019ll ask the office.\u201d",
              "good": true,
              "effect": {}
            },
            {
              "text": "Give a small private detail to be polite.",
              "reaction": "Even a small disclosure reveals information without authorization.",
              "good": false,
              "effect": {}
            }
          ]
        },
        {
          "room": "Shift handoff",
          "speaker": "Morgan",
          "line": "Let\u2019s review Alex\u2019s visit.",
          "hint": "Use a private place and only information needed for care.",
          "choices": [
            {
              "text": "Move out of visitors\u2019 hearing and share pending tasks and follow-up.",
              "reaction": "Alex\u2019s information stays within the care team.",
              "good": true,
              "effect": {}
            },
            {
              "text": "Read the visit record aloud by the open door.",
              "reaction": "Visitors can hear confidential details.",
              "good": false,
              "effect": {}
            }
          ]
        },
        {
          "room": "Shift handoff",
          "speaker": "Morgan",
          "line": "Alex\u2019s shower is still pending. Taylor will follow up, correct?",
          "hint": "Ask the incoming caregiver to confirm the next step.",
          "choices": [
            {
              "text": "Yes. Please confirm the pending task and Taylor\u2019s follow-up in your handoff.",
              "reaction": "Morgan: \u201cConfirmed. I\u2019ll check that Taylor received the update.\u201d",
              "good": true,
              "effect": {}
            },
            {
              "text": "Leave before Morgan confirms.",
              "reaction": "The next step remains uncertain.",
              "good": false,
              "effect": {}
            }
          ]
        }
      ],
      "questions": [
        {
          "text": "A relative asks for care details. First\u2026",
          "options": [
            "Check approved contact instructions",
            "Assume family is authorized",
            "Share just a little"
          ],
          "correct": 0,
          "explanation": "Family status alone does not establish authorization."
        },
        {
          "text": "Where should a care handoff occur?",
          "options": [
            "Away from visitors\u2019 hearing",
            "At the open door",
            "On social media"
          ],
          "correct": 0,
          "explanation": "Protect privacy and share only what is needed."
        },
        {
          "text": "Who can receive scheduling information in this sample plan?",
          "options": [
            "Sam, the approved scheduling contact",
            "Any relative",
            "Every visitor"
          ],
          "correct": 0,
          "explanation": "The sample contact list limits Sam\u2019s access to scheduling."
        },
        {
          "text": "What closes a handoff?",
          "options": [
            "The incoming caregiver confirms the next step",
            "A vague goodbye",
            "An unapproved text"
          ],
          "correct": 0,
          "explanation": "Confirmation makes responsibility clear."
        },
        {
          "text": "An unauthorized request should get\u2026",
          "options": [
            "A respectful boundary and an office contact option",
            "A private update",
            "An argument"
          ],
          "correct": 0,
          "explanation": "Courtesy and privacy can coexist."
        }
      ]
    },
    {
      "id": "running-late",
      "title": "Running late",
      "tag": "Communicate early",
      "desc": "A road closure changes the morning. Keep Alex informed.",
      "steps": [
        {
          "room": "Front door",
          "speaker": "Road closure \u2022 8:45 AM",
          "line": "Your 9:00 visit will start late. You estimate 9:20.",
          "hint": "Use the simulated phone from a safe parked place. Call the office and leave a message if unanswered.",
          "choices": [
            {
              "text": "Park safely and call the office using the practice phone.",
              "reaction": "Office: \u201cMessage received. We\u2019ll arrange coverage and update Alex.\u201d",
              "good": true,
              "effect": {
                "called": true,
                "eta": "9:20"
              }
            },
            {
              "text": "Keep driving and wait to call.",
              "reaction": "At 9:00 Alex waits by the door. \u201cDid someone forget me?\u201d",
              "good": false,
              "effect": {
                "called": false
              }
            }
          ]
        },
        {
          "room": "Front door",
          "speaker": "9:05 AM",
          "line": "The detour adds ten minutes. Your new estimate is 9:30.",
          "hint": "Update the office when your estimate changes.",
          "choices": [
            {
              "text": "Safely stop and call with the revised 9:30 estimate.",
              "reaction": "Office updates Alex. Alex can plan breakfast while waiting.",
              "good": true,
              "effect": {
                "eta": "9:30"
              }
            },
            {
              "text": "Leave the old estimate unchanged.",
              "reaction": "Alex expects you at 9:20 and becomes worried again.",
              "good": false,
              "effect": {}
            }
          ]
        },
        {
          "room": "Living room",
          "speaker": "Alex \u2022 9:32 AM",
          "line": "You\u2019ve arrived. Please use my phone for the practice clock-in.",
          "hint": "Use fictional employee 1042 or 1043. Record actual arrival, never scheduled time.",
          "choices": [
            {
              "text": "Use the simulated client phone; clock in at the actual 9:32 arrival.",
              "reaction": "Practice clock-in records 9:32. Alex: \u201cThank you for letting us know.\u201d",
              "good": true,
              "effect": {
                "arrival": "9:32"
              }
            },
            {
              "text": "Clock in as 9:00.",
              "reaction": "The time record misrepresents the visit.",
              "good": false,
              "effect": {}
            }
          ]
        },
        {
          "room": "Shift handoff",
          "speaker": "Office",
          "line": "Your visit ends at 11:00. What needs to happen?",
          "hint": "Clock out using the client phone and document the real visit times.",
          "choices": [
            {
              "text": "Practice clock-out at 11:00; document arrival 9:32 and office updates.",
              "reaction": "Office can reconcile the actual visit and the communication record.",
              "good": true,
              "effect": {
                "departure": "11:00"
              }
            },
            {
              "text": "Leave without clocking out or documenting.",
              "reaction": "Office cannot reliably reconcile the visit.",
              "good": false,
              "effect": {}
            }
          ]
        }
      ],
      "questions": [
        {
          "text": "When a road closure delays you\u2026",
          "options": [
            "Stop safely and call the office with an estimate",
            "Call while driving",
            "Wait until arrival"
          ],
          "correct": 0,
          "explanation": "Early communication helps arrange coverage; leave a message if unanswered."
        },
        {
          "text": "Your arrival estimate changes. You should\u2026",
          "options": [
            "Update the office safely",
            "Keep the first estimate",
            "Ask Alex to guess"
          ],
          "correct": 0,
          "explanation": "Updated estimates reduce uncertainty for clients."
        },
        {
          "text": "Arrived at 9:32 for a 9:00 shift. Record\u2026",
          "options": [
            "9:32",
            "9:00",
            "9:20"
          ],
          "correct": 0,
          "explanation": "Use actual arrival time, never the scheduled time."
        },
        {
          "text": "Planned time off requires\u2026",
          "options": [
            "At least two weeks\u2019 notice and an office request form",
            "A last-minute text only",
            "No communication"
          ],
          "correct": 0,
          "explanation": "For an absence call the office; leave a message if nobody answers."
        },
        {
          "text": "Emergency absence requires\u2026",
          "options": [
            "You or someone else calls as soon as possible",
            "Waiting until the shift ends",
            "Only telling a coworker"
          ],
          "correct": 0,
          "explanation": "JWR needs prompt notice to arrange client coverage."
        }
      ]
    },
    {
      "id": "outside-plan",
      "title": "Outside the care plan",
      "tag": "Listen & ask for help",
      "desc": "Support Alex while staying within the visit\u2019s approved tasks.",
      "steps": [
        {
          "room": "Living room",
          "speaker": "Alex",
          "line": "Could you change my medication dose? Also, I sometimes need more time to understand instructions.",
          "hint": "Ask about preferred communication without making assumptions.",
          "choices": [
            {
              "text": "What language and way of communicating work best for you?",
              "reaction": "\u201cEnglish, slowly, one step at a time. Please let me repeat it back.\u201d",
              "good": true,
              "effect": {}
            },
            {
              "text": "Speak louder and assume that solves it.",
              "reaction": "Alex looks uncomfortable. \u201cThat isn\u2019t what I meant.\u201d",
              "good": false,
              "effect": {}
            }
          ]
        },
        {
          "room": "Living room",
          "speaker": "Alex",
          "line": "I thought you could just change the dose for me.",
          "hint": "Read the care plan. Medication dose changes are outside this sample task list.",
          "choices": [
            {
              "text": "Check the care plan and explain that you need guidance.",
              "reaction": "Alex sees you checking the approved tasks.",
              "good": true,
              "effect": {}
            },
            {
              "text": "Change the dose because Alex requested it.",
              "reaction": "An unapproved dose change could cause harm.",
              "good": false,
              "effect": {}
            }
          ]
        },
        {
          "room": "Kitchen",
          "speaker": "Taylor Reed",
          "line": "What does Alex need, and what does the plan allow?",
          "hint": "Consult the supervisor; do not promise a medication change.",
          "choices": [
            {
              "text": "Ask Taylor to coordinate with the appropriate licensed professional.",
              "reaction": "Taylor: \u201cI\u2019ll route the request to the appropriate professional. Don\u2019t change the dose.\u201d",
              "good": true,
              "effect": {
                "followup": "Taylor to route medication request to appropriate licensed professional"
              }
            },
            {
              "text": "Promise Alex that Taylor will approve a new dose.",
              "reaction": "Alex expects a decision Taylor hasn\u2019t made.",
              "good": false,
              "effect": {}
            }
          ]
        },
        {
          "room": "Shift handoff",
          "speaker": "Alex",
          "line": "What happens next?",
          "hint": "Explain one step at a time and check understanding.",
          "choices": [
            {
              "text": "Taylor will follow up with the appropriate professional. Can you tell me the next step in your own words?",
              "reaction": "\u201cTaylor will follow up. You aren\u2019t changing my dose.\u201d",
              "good": true,
              "effect": {}
            },
            {
              "text": "Use complex jargon and leave.",
              "reaction": "Alex remains unsure what will happen.",
              "good": false,
              "effect": {}
            }
          ]
        },
        {
          "room": "Shift handoff",
          "speaker": "Morgan",
          "line": "What should I know?",
          "hint": "Document the request, your actions, and who owns follow-up.",
          "choices": [
            {
              "text": "Record Alex\u2019s request, communication preference, no dose change, and Taylor\u2019s follow-up.",
              "reaction": "Morgan confirms Taylor owns the follow-up. Alex\u2019s preference carries forward.",
              "good": true,
              "effect": {}
            },
            {
              "text": "Record that the medication was adjusted.",
              "reaction": "The record falsely claims an unauthorized action.",
              "good": false,
              "effect": {}
            }
          ]
        }
      ],
      "questions": [
        {
          "text": "A request is outside the plan. You should\u2026",
          "options": [
            "Listen, check the plan, and consult Taylor",
            "Do it anyway",
            "Ignore Alex"
          ],
          "correct": 0,
          "explanation": "Respect the request while staying within authorized tasks."
        },
        {
          "text": "How do you learn communication preferences?",
          "options": [
            "Ask the client respectfully",
            "Assume from their name",
            "Speak louder automatically"
          ],
          "correct": 0,
          "explanation": "Cultural competency means asking rather than assuming."
        },
        {
          "text": "If language support is needed\u2026",
          "options": [
            "Ask the office for approved language assistance",
            "Guess the meaning",
            "Skip the explanation"
          ],
          "correct": 0,
          "explanation": "Use approved assistance; confirm understanding."
        },
        {
          "text": "Who follows up on the dose request in this scene?",
          "options": [
            "Taylor coordinates with the appropriate professional",
            "The caregiver changes it",
            "An unapproved visitor"
          ],
          "correct": 0,
          "explanation": "The caregiver does not independently change a medication dose."
        },
        {
          "text": "A useful record includes\u2026",
          "options": [
            "Request, actual action, preferences, and follow-up owner",
            "An action that never happened",
            "Only \u201cdone\u201d"
          ],
          "correct": 0,
          "explanation": "Accurate records preserve continuity and accountability."
        }
      ]
    }
  ]
};

CONTENT.orientation = "JWR discusses its mission, vision, and values at hire and revisits them with staff at least every six months. The supplied policy refers to a separate agency statement. This welcome uses the Family, Trust, and Care wording from the build brief.";
CONTENT.classes = "HR arranges assigned classes and collects completion proof. Basic Health & Meds is taken before giving medications if assigned. The Medication Refresher class is due two years later. If assigned CPR Skills Demonstration, complete First Aid first and bring the certificate. Recipient Rights begins with a Zoom orientation, followed by a refresher test one year later and annually thereafter.";
CONTENT.clues = [
  ["Care plan","Alex sets the time for personal care. Offer the shower later in the visit. If Alex declines, record it and tell the next caregiver who will follow up. Changing medication doses is outside these visit tasks."],
  ["Safety checklist","Check the walking path before care. Keep Alex safely away from the spill. Look for used supplies beside the dishes. Follow approved precautions, disposal and cleaning procedures, and wash your hands."],
  ["Contact instructions","Sam is approved for scheduling only. Jamie is not listed. Share care updates privately with authorized staff."],
  ["Visit record","Record the action actually taken, actual clock times, unfinished work, and the person responsible for follow-up."],
  ["Practice phone","Use the office line from a safe place. Use Alex’s fictional phone and your demo employee number for clock practice."]
];
CONTENT.visits[0].steps[2].choices.unshift({
  text:"Ask if the shower works now, and offer to stop at any point.",
  reaction:"Alex declines today but appreciates being asked.",
  good:true,
  effect:{shower:"pending; client declined today; Taylor to follow up"}
});
CONTENT.visits[0].steps[2].choices[2].effect = {record:"incorrectly marked complete"};
CONTENT.visits[0].questions[4] = {text:"How can you de-escalate when Alex pulls back?", options:["Give space, acknowledge Alex’s concern, and offer a choice","Repeat the demand louder","Argue about the schedule"], correct:0, explanation:"Calmly acknowledging the concern and returning control can reduce tension."};

CONTENT.services = "In-home care · Private duty nursing · Respite care · Door-to-door non-emergency medical rides · Adult day services at Elizabeth’s Place Adult Care & Wellness Center";
CONTENT.supervision = "Policy 1.70 assigns the Manager/Administrator responsibility for designating supervisory coverage, protecting client and staff confidentiality, and maintaining staff training records. Taylor Reed represents a designated supervisor in this practice. During a real visit, use JWR’s approved contact process for care-plan questions and follow-up.";
CONTENT.clues[2][1] += " For a care-plan question, contact the designated supervisor through JWR’s approved process. Taylor is the fictional contact in this practice.";
