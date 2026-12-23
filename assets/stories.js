/* Project stories. Every image lives on this site, so nobody has to open Figma. */
window.STORIES = {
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
