/* Project stories. Every image lives on this site, so nobody has to open Figma. */
window.STORIES = {
  depth: {
   "title": "DEPTH GUIDES",
   "chip": "XR interaction research · Unity · 2026",
   "world": "#111111",
   "ink": "#FFFFFF",
   "accent": "#F26A1B",
   "wide": true,
   "line": "Can one simple visual cue help people judge depth in 3D, especially people meeting 3D for the first time? I designed, built and ran this study on my own.",
   "facts": [
    [
     "Role",
     "Solo: research, design, development"
    ],
    [
     "Timeline",
     "November 2026, ongoing"
    ],
    [
     "Tools",
     "Unity 6, C#, WebGL, Python"
    ],
    [
     "Result",
     "96% less depth error with guides"
    ]
   ],
   "links": [
    [
     "▶ Play the experiment",
     "https://mmeso-iconic.github.io/depth-guides/"
    ],
    [
     "Code & data ↗",
     "https://github.com/Mmeso-iconic/depth-guides"
    ]
   ],
   "cover": [
    "depth/title.webp",
    "depth/guides-on.webp",
    "depth/guides-move.webp"
   ],
   "chapters": [
    {
     "kicker": "The problem",
     "title": "Near and far, you have to guess.",
     "text": "On a flat screen, you can see left, right, up and down directly. Near and far you have to guess, from clues like size, perspective and shadows. People who grew up with 3D games read those clues without thinking. People who didn't, often can't. I've never been taught to draw, and I still taught myself to model a 3D character in Blender. I've also taught girls in Kano who had never touched a laptop. If XR and 3D tools ever reach people like them, they will meet this problem with no training at all, in tools designed by people who already think in 3D. So I built a tiny experiment to ask one question.",
     "type": "quote",
     "quote": "Can a simple visual cue close that gap?"
    },
    {
     "kicker": "What I'm testing",
     "title": "Four hypotheses, updated as results arrive.",
     "text": "It builds on research showing that simple, non-intrusive visual guides help people draw more accurately in VR, whatever their spatial ability.",
     "type": "cards",
     "cards": [
      [
       "H1 · Supported so far",
       "Depth (near/far) is harder to judge than side or height."
      ],
      [
       "H2 · Supported so far",
       "Guides reduce depth error."
      ],
      [
       "H3 · Mixed",
       "Guides help people without 3D experience more."
      ],
      [
       "H4 · Mixed",
       "Further targets are harder."
      ]
     ]
    },
    {
     "kicker": "The task",
     "title": "Move the orange cube to the teal ball.",
     "text": "Players move an orange cube to the exact spot of a teal ball in a furnished room, then press PLACE. Two rounds of five targets. One simple action isolates depth judgement from everything else. The guides are a thin pole from each object to the floor and a matching shadow disc underneath. They turn a hard depth question into an easy floor-position question, without blocking the view.",
     "type": "image",
     "image": "depth/guides-on.webp"
    },
    {
     "kicker": "Design decisions",
     "title": "Is it fair, and can anyone take part?",
     "text": "Every design decision had to answer those two questions.",
     "type": "cards",
     "cards": [
      [
       "No real shadows",
       "Shadows are themselves a depth cue. Leaving them on would quietly help the no-guides round."
      ],
      [
       "Fixed targets",
       "Everyone gets the same ten positions, so differences come from the person and the condition, not luck."
      ],
      [
       "Balanced round order",
       "People improve with practice, so half start with guides and half without."
      ],
      [
       "Error split three ways",
       "Depth, side and height recorded separately, plus time and distance. One total would hide where people go wrong."
      ],
      [
       "Phone-first",
       "A web build with on-screen buttons and no install. The people I care about most are less likely to own a headset."
      ],
      [
       "How it felt",
       "Players say which round felt easier. Comparing feelings with numbers often reveals the most interesting design problems."
      ]
     ]
    },
    {
     "kicker": "How it evolved",
     "title": "Four versions and one pink screen.",
     "text": "The study got better each time something went wrong.",
     "type": "cards",
     "cards": [
      [
       "v1 · A bare prototype",
       "A cube, a sphere and a floor. It worked, but felt like an exercise with nobody in it."
      ],
      [
       "v2 · A real place",
       "A warm room with furniture, a small character who cheers good placements, and touch buttons for phones."
      ],
      [
       "v3 · An actual experiment",
       "Fixed targets, counterbalanced order, per-axis error, experience questions and a results screen."
      ],
      [
       "v4 · A coin that always landed the same way",
       "The first four players all started without guides. The web build's random coin flip gave the same result on every load. I now seed it from the clock, and the link sets the order."
      ],
      [
       "Fix · The pink screen",
       "On the first phone test everything rendered pink: the build had stripped a shader. Linking a real material asset kept it in."
      ]
     ]
    },
    {
     "kicker": "Who took part",
     "title": "Eleven people, on their own phones.",
     "text": "Participants open the link, play both rounds (about five minutes), then send back a screenshot of their results with a short voice note on what made it hard. Six had 3D experience and five did not. Names are replaced with IDs (P1, P2…).",
     "type": "image",
     "image": "depth/title.webp"
    },
    {
     "kicker": "What I found",
     "title": "Depth is the hard direction, and the guides nearly erased it.",
     "text": "Without guides, the experienced players were far more wrong about near and far than about left, right, up or down. With guides on, depth error fell by 90% or more for five of the six experienced players, including P5, who played the guides round first, so practice alone cannot explain it. Height error did not always follow, which suggests the pole shows where an object is better than how high it is.",
     "type": "image",
     "image": "depth/chart.webp"
    },
    {
     "kicker": "The surprise",
     "title": "Nobody felt the difference.",
     "text": "Eight of the eleven participants said both rounds felt about the same, despite very different accuracy. Without guides, people don't know they're wrong. For design, that matters: if users can't feel an error, they won't ask for help. And experience may not be the real story: speed is. Across players, the fastest placements were the ones that went wrong.",
     "type": "quote",
     "quote": "If users can't feel an error, they won't ask for help."
    },
    {
     "kicker": "In their words",
     "title": "What players told me.",
     "text": "From the voice notes participants sent after playing.",
     "type": "cards",
     "cards": [
      [
       "P4",
       "“The pole and the floor shadow really helped. I was able to easily identify the position of the ball in 3D.”"
      ],
      [
       "P8",
       "“There wasn't any difference for me with the pole or without.”"
      ],
      [
       "P4",
       "“I first tried aligning them horizontally, then vertically, and later realised they had to be aligned on all three axes at the same time.”"
      ],
      [
       "P9",
       "“Once you move past the welcome screen, it's a pretty decent game.”"
      ]
     ]
    },
    {
     "kicker": "Honest limits",
     "title": "Early trends, not proof.",
     "text": "This is design research for learning, without formal ethics approval, so the results won't be published as a study.",
     "type": "cards",
     "cards": [
      [
       "Tiny sample",
       "Eleven people. These are trends, not proof."
      ],
      [
       "Order effect",
       "P1 to P4 all started without guides because of the coin bug, so practice may explain part of their improvement."
      ],
      [
       "Different targets and phones",
       "Each round has its own targets, and screen size and touch accuracy vary."
      ],
      [
       "Learning the controls",
       "Several players made their worst placements early. A practice round would separate learning the game from the effect of the guides."
      ]
     ]
    },
    {
     "kicker": "What's next",
     "title": "More first-timers, then a headset.",
     "text": "Anyone can take part, whatever their age, background or experience with 3D, and every new person makes the picture clearer. It takes about five minutes on a phone held sideways.",
     "type": "cards",
     "cards": [
      [
       "More first-timers",
       "Run it with Tech Sis Diaries girls and older adults, the people this question is really about."
      ],
      [
       "Show people their error",
       "Test whether instant feedback (\"you were 2 m too close\") changes how people judge depth."
      ],
      [
       "Compare cues",
       "A floor grid, a depth number and a soft glow against the pole and shadow."
      ],
      [
       "Bring it into VR",
       "The same task in a headset, where stereo vision adds another depth cue."
      ]
     ]
    },
    {
     "kicker": "Next",
     "title": "Thanks for reading.",
     "text": "Play the experiment yourself, then see the rest of my work.",
     "type": "end"
    }
   ]
  },
  vitdaa: {
    title: 'VITDAA', chip: 'UX & UI · Collaboration · Live product', world: '#E30613', ink: '#FFFFFF', accent: '#FFD1D4', live: 'https://www.vitdaa.com/',
    line: 'An African super-app for food, luxury and travel, designed with John Oyebamiji. I did most of the wireframing and UX thinking and about half of the high-fidelity screens.',
    facts: [['My part', 'UX, wireframes, half the UI'], ['Team', 'With John Oyebamiji'], ['Year', '2026'], ['Status', 'Live product']],
    cover: ['vitdaa/onboard-1.webp', 'vitdaa/splash-2.webp', 'vitdaa/onboard-3.webp'],
    chapters: [
      { kicker: 'The brief', title: 'One app, many services, no friction.',
        text: 'Vitdaa brings food ordering, luxury and travel into one place. The challenge was making a big product feel simple from the first screen, for people who may never have used an app like it.',
        type: 'quote', quote: 'Removing friction, bringing flow.' },
      { kicker: 'The first impression', title: 'Onboarding that sells a feeling.',
        text: 'Full-bleed photography, one line each, one clear button. Press play to step through it the way a new user would.',
        type: 'flipbook', frames: ['vitdaa/splash.webp', 'vitdaa/splash-2.webp', 'vitdaa/onboard-1.webp', 'vitdaa/onboard-2.webp', 'vitdaa/onboard-3.webp', 'vitdaa/onboard-4.webp'] },
      { kicker: 'The flows', title: 'Sign in, sign up, set up a profile.',
        text: 'Most of my work was here: the thinking behind each step and the wireframes, then high-fidelity screens for half of them. Sign in, account creation, your bio, a photo, your location, done.',
        type: 'image', image: 'vitdaa/flows.webp' },
      { kicker: 'Working together', title: 'Two designers, one product.',
        text: 'John and I split the product between us. I focused on the UX structure and wireframes and shared the high-fidelity design with him, which meant agreeing on one system and reviewing each other\'s screens.',
        type: 'compare-list', lt: 'What I led', left: ['UX thinking and structure', 'Most of the wireframes', 'About half of the high-fidelity screens'], rt: 'What we shared', right: ['One visual system', 'Reviews of each other\'s work', 'A product that went live'] },
      { kicker: 'The web side', title: 'The same system, on the web.',
        text: 'The ecosystem also needed websites: Vitdaa itself, VitRide for riders, drivers and fleet partners, and the services and careers pages. Drag across to see the pages John and I designed in the same red, white and navy system.',
        type: 'pan', image: 'vitdaa/web-pages.webp' },
      { kicker: 'It shipped', title: 'Now a live product.',
        text: 'Vitdaa is live today. The site below is the real thing, not a mock-up.',
        type: 'image', image: 'vitdaa/live-home.webp' },
      { kicker: 'What I learned', title: 'Collaboration is a design skill.',
        text: 'Designing half of something means your half has to fit the other half perfectly. I learned to name components clearly, explain decisions early and let the product, not my ego, decide.',
        type: 'end' }
    ]
  },

  enginemart: {
    title: 'ENGINE MART', chip: 'Wireframes · Collaboration', world: '#2A2A2A', ink: '#FFFFFF', accent: '#F26A1B',
    line: 'A marketplace for finding and booking services, designed with John Oyebamiji. The live product is for members only, so the wireframes tell the story.',
    facts: [['My part', 'Structure, wireframes'], ['Team', 'With John Oyebamiji'], ['Platform', 'Desktop website'], ['Status', 'Live, members only']],
    cover: ['enginemart/wireframes.webp', 'enginemart/wireframes.webp', 'enginemart/wireframes.webp'],
    chapters: [
      { kicker: 'The brief', title: 'Help people find the right service, fast.',
        text: 'A marketplace has two jobs: help people find what they need, and help them trust who they are booking. The homepage had to do both before anyone scrolled far.',
        type: 'quote', quote: 'Search first. Trust second. Book third.' },
      { kicker: 'The structure', title: 'A homepage that answers questions in order.',
        text: 'Hero with search by location and type, then categories, featured and popular services, online services, a support section, and a join-us call. Drag around the wireframes.',
        type: 'pan', image: 'enginemart/wireframes.webp' },
      { kicker: 'What I learned', title: 'Wireframes are where arguments are cheap.',
        text: 'Keeping it grey let John and me disagree about order and content before anyone spent time on colour. The live product grew from this structure.',
        type: 'end' }
    ]
  },

  elevateher: {
    title: 'ELEVATEHER', chip: 'Shipped website · Front-end', world: '#5B2A86', ink: '#FFFFFF', accent: '#7FD3F7', live: 'https://www.elevateherspace.com/',
    line: 'The website for ElevateHER Innovation Space in Kano, where I worked as a front-end developer. My designs became the guides and templates for the live site.',
    facts: [['My part', 'UI design, front-end'], ['Built with', 'React'], ['Year', '2025'], ['Status', 'Live website']],
    cover: ['elevateher/live-home.webp', 'elevateher/live-pathways.webp', 'elevateher/live-home.webp'],
    chapters: [
      { kicker: 'The brief', title: 'A home for women learning tech.',
        text: 'ElevateHER trains women in Kano in web development, AI and DevOps. The site had to feel welcoming and show real faces, real programmes and a clear next step.',
        type: 'quote', quote: 'Empowering women in tech, starting with the homepage.' },
      { kicker: 'From design to live', title: 'My designs became the template.',
        text: 'I designed the interface, and those designs became the guide the team built from. I then built parts of it myself in React. This is the live homepage.',
        type: 'image', image: 'elevateher/live-home.webp' },
      { kicker: 'Learning pathways', title: 'Three clear paths in.',
        text: 'Numbered cards make the choice simple: web development, artificial intelligence or DevOps.',
        type: 'image', image: 'elevateher/live-pathways.webp' },
      { kicker: 'What I learned', title: 'Shipping changes how you design.',
        text: 'Designing for a site I also had to build taught me to design things that can actually be built, and to teach the interns who built them with me.',
        type: 'end' }
    ]
  },

  plenty: {
    title: 'PLENTYWAKA', chip: 'UX case study · Internship research · 2022', world: '#F5BC1B', ink: '#111111', accent: '#111111',
    line: 'A research-led case study for a transport startup during my product design internship at Digital Dreams. The startup never fully launched, but the research and flows did.',
    facts: [['My part', 'Research, flows, UI'], ['Where', 'Digital Dreams internship'], ['Year', '2022'], ['Tools', 'Figma, FigJam']],
    cover: ['plenty/home.webp', 'plenty/vehicle-found.webp', 'plenty/schedule-intra.webp'],
    chapters: [
      { kicker: 'The problem', title: 'Public transport is a struggle.',
        text: 'Commuters told the same story: unstable prices, delays, discomfort and not knowing when a bus will come. People paid more for rides like Uber and Bolt just to avoid it.',
        type: 'quote', quote: 'Fluid and easy commutes, at a price you can plan for.' },
      { kicker: 'The research', title: 'From problems, to goals, to questions.',
        text: 'I turned each problem into an objective, and each objective into questions to ask real commuters. Drag around the map.',
        type: 'pan', image: 'plenty/research-tree.webp' },
      { kicker: 'Booking a ride', title: 'Where to, what ride, what price.',
        text: 'Pick a destination, choose a bus, keke or sedan, see the price before you commit, then track it. Drag along the path.',
        type: 'path', screens: [['plenty/home.webp', 'Home'], ['plenty/where-to.webp', 'Where to'], ['plenty/vehicle-found.webp', 'Choose a ride'], ['plenty/price.webp', 'See the price'], ['plenty/vehicle-details.webp', 'Details'], ['plenty/waiting.webp', 'Waiting'], ['plenty/tracking.webp', 'Tracking']] },
      { kicker: 'Planning ahead', title: 'Schedule a trip, keep the slip.',
        text: 'For longer trips, people schedule within or between states, get a reminder, and print a slip to show at the park.',
        type: 'path', screens: [['plenty/schedule-intra.webp', 'Within a state'], ['plenty/schedule-inter.webp', 'Between states'], ['plenty/scheduled.webp', 'Vehicle scheduled'], ['plenty/reminder.webp', 'Set a reminder'], ['plenty/print.webp', 'Print slip'], ['plenty/done.webp', 'Done']] },
      { kicker: 'Where I started', title: 'My first real case study.',
        text: 'This was 2022, my first product design internship. Looking back, I would test the price screen with real commuters, since price was their biggest fear.',
        type: 'end' }
    ]
  },

  connect: {
    title: 'CONNECT', chip: 'Wireframes & low fidelity · 2025', world: '#23286B', ink: '#FFFFFF', accent: '#9AA2FF',
    line: 'A hiring platform where people prove their skills instead of just listing them. The client asked me for wireframes and a low-fidelity design, and that was my contribution.',
    facts: [['Asked for', 'Wireframes & low fidelity'], ['My part', 'Research, flows, wireframes'], ['Time', 'About 4 weeks'], ['Tools', 'Figma']],
    cover: ['connect/goal.webp', 'connect/c-dna.webp', 'connect/e-matches.webp'],
    chapters: [
      { kicker: 'The brief', title: 'Upload a CV, take a test, get hired.',
        text: 'The first ask was simple: people upload their CV, take a short quiz to prove what they claim, and employers hire from the verified results. Within weeks the idea grew into timed skill "sprints", skill profiles and an employer search. I kept designing as it moved.',
        type: 'quote', quote: 'Candidates show proof. Employers stop guessing.' },
      { kicker: 'What I researched', title: 'Who already checks skills, and where do they fall short?',
        text: 'I studied platforms that already take CVs or test people, including Rivara and Runway, which help people work out what jobs suit them. They were good at collecting CVs and weak at proving skill. That gap became the product.',
        type: 'compare-list', left: ['Collect CVs', 'Match by keywords', 'Trust what people claim'], right: ['Short timed skill sprints', 'A visual "skill DNA" profile', 'Employers see the work, not just the CV'], lt: 'What exists', rt: 'What Connect would do' },
      { kicker: 'One question splits the app', title: '"What is your primary goal?"',
        text: 'The very first screen asks one question, and the whole product forks from it. Prove you are job-ready, or verify a candidate. Switch sides to see both journeys.',
        type: 'fork', start: 'connect/goal.webp',
        lanes: { 'Candidate': ['connect/c-hired.webp', 'connect/c-sprint.webp', 'connect/c-proof.webp', 'connect/c-signup.webp'],
                 'Employer': ['connect/e-matters.webp', 'connect/e-verify.webp', 'connect/e-screening.webp', 'connect/e-signup.webp'] } },
      { kicker: 'The candidate journey', title: 'From lobby to results, one sprint.',
        text: 'A candidate enters a sprint lobby, reads the rules, works against a timer, explains their reasoning, and gets a result they can show. Drag along the path.',
        type: 'path', screens: [['connect/c-path.webp', 'Choose a path'], ['connect/c-dna.webp', 'Skill DNA'], ['connect/c-lobby.webp', 'Sprint lobby'], ['connect/c-rules.webp', 'Rules'], ['connect/c-timer.webp', 'Timed sprint'], ['connect/c-reasoning.webp', 'Explain reasoning'], ['connect/c-reviews.webp', 'Reviews'], ['connect/c-results.webp', 'Results']] },
      { kicker: 'The employer journey', title: 'Search a role, see the best matches.',
        text: 'Employers do not scroll CVs. They search a role and see candidates ranked by what they actually did in sprints.',
        type: 'path', screens: [['connect/e-search.webp', 'Search a role'], ['connect/e-matches.webp', 'Best matches'], ['connect/c-results2.webp', 'A candidate\'s proof']] },
      { kicker: 'What I delivered', title: 'Wireframes and low fidelity, both sides.',
        text: 'The client asked for wireframes and a low-fidelity design, and that is what I handed over: two complete journeys, candidate and employer, from first question to results. The idea kept evolving after that. If I picked it up again, I would test the sprint flow with real job seekers before anyone added colour.',
        type: 'end' }
    ]
  },

  soup: {
    title: 'JUST SOUP', chip: 'UX case study · School project', world: '#1F5135', ink: '#FFFFFF', accent: '#F4A62A',
    line: 'An app for ordering Nigerian soups, taken from user flow to wireframe to final screen.',
    facts: [['Role', 'Flow, wireframes, UI'], ['Type', 'School project'], ['Tools', 'Figma'], ['Status', 'Partly high fidelity']],
    cover: ['soup/onboarding.webp', 'soup/home.webp', 'soup/wf-food.webp'],
    chapters: [
      { kicker: 'The brief', title: 'Make ordering soup feel easy, and a little bit fun.',
        text: 'A school project: design a food-ordering app. I chose soups, the meals people around me order most, and asked what makes ordering them slow: deciding, waiting, and not knowing when food will arrive.',
        type: 'quote', quote: 'Decide fast. Pre-order or deliver. Know exactly when it arrives.' },
      { kicker: 'The flow first', title: 'Every path before any pixel.',
        text: 'I mapped the whole journey first: onboarding, sign in or sign up, then the big decision, pre-order or delivery, and an option to add a personal recipe. Drag the map to explore it.',
        type: 'pan', image: 'soup/userflow.webp' },
      { kicker: 'Wireframes', title: 'Boxes, lines and scribbles.',
        text: 'Low fidelity on purpose, so I could change my mind cheaply. Menu, food detail, tray and receipt.',
        type: 'path', screens: [['soup/wf-menu.webp', 'Menu'], ['soup/wf-food.webp', 'Food detail'], ['soup/wf-tray.webp', 'Tray'], ['soup/wf-receipt.webp', 'Receipt']] },
      { kicker: 'A small design system', title: 'Orange for appetite, green for fresh.',
        text: 'Raleway for type, one button style, icons with an empty and a filled state, and a light and dark mode toggle.',
        type: 'image', image: 'soup/design-system.webp' },
      { kicker: 'High fidelity', title: 'Where it came to life.',
        text: 'Onboarding and the home screen reached full design. Drag the slider to compare a wireframe with its finished screen.',
        type: 'compare', before: 'soup/wf-food.webp', after: 'soup/home.webp', extra: ['soup/onboarding.webp', 'Onboarding'] },
      { kicker: 'What I would do differently', title: 'Finish the journey, then test it.',
        text: 'Only some screens reached high fidelity. Next time I would finish one complete path, menu to receipt, and test it with five people before polishing anything else.',
        type: 'end' }
    ]
  },

  yochat: {
    title: 'YO! CHAT', chip: 'UI design · Pitch, not selected', world: '#6C5CE7', ink: '#FFFFFF', accent: '#D9D2FF',
    line: 'A pitch to rebrand a chat-and-payments app so it feels safe from the very first screen. They chose another designer.',
    facts: [['Role', 'Brand, UI, motion idea'], ['Type', 'Client pitch'], ['Tools', 'Figma'], ['Status', 'Not selected']],
    cover: ['yochat/splash-final.webp', 'yochat/onboarding.webp', 'yochat/signin.webp'],
    chapters: [
      { kicker: 'The brief', title: 'Talk and transact, without the fear.',
        text: 'People will chat anywhere, but they hesitate to send money. The client wanted the app to feel modern, fast and, above all, trustworthy.',
        type: 'quote', quote: 'If it looks careless, nobody trusts it with money.' },
      { kicker: 'The first second', title: 'A logo that assembles itself.',
        text: 'Trust starts at the splash screen. I designed the logo to come together in three beats before the brand appears. Press play.',
        type: 'flipbook', frames: ['yochat/splash-1.webp', 'yochat/splash-2.webp', 'yochat/splash-3.webp', 'yochat/splash-final.webp'] },
      { kicker: 'Onboarding', title: 'Connect. Fast. Secure.',
        text: 'Three words, one promise. Then sign up or sign in, with Google and phone options so nobody gets stuck.',
        type: 'path', screens: [['yochat/onboarding.webp', 'Welcome'], ['yochat/signup.webp', 'Create account'], ['yochat/signin.webp', 'Welcome back']] },
      { kicker: 'In the hand', title: 'How it would feel.',
        text: 'A soft purple gradient, calm white space and big clear buttons.',
        type: 'image', image: 'yochat/mockup.webp' },
      { kicker: 'What I learned', title: 'A pitch is a story, not a gallery.',
        text: 'They chose someone else. Looking back, I showed screens when I should have shown the reasoning behind them. That lesson is why this page tells a story.',
        type: 'end' }
    ]
  }
};
