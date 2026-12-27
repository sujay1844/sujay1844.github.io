const repo = name => `https://github.com/sujay1844/${name}`;

export const me = {
  name: 'Sujay R',
  headline: 'I build products end to end, and take ordinary things apart to see how they work.',
  about: 'I’m a software engineer in Bengaluru. At Loop AI, I was one of two engineers behind a marketing product that launched 100,000+ campaigns for restaurants this year. I’m looking for my next team.',
  email: 'sujay1844@gmail.com',
  github: 'https://github.com/sujay1844',
  linkedin: 'https://www.linkedin.com/in/sujay1844/',
  resume: '/sujay-r-resume.pdf',
};

export const work = [
  {
    id: 'afterimage', name: 'Afterimage', featured: true,
    line: 'Find where a visitor got stuck, replay it, and turn it into a Playwright test.',
    medium: 'TypeScript, SQLite and a 7.8 KB recorder',
    alt: 'A customer presses Pay now in a coffee shop’s checkout and nothing happens. Afterimage then replays the visit and shows the error.',
    colors: { bg: '#12201c', ink: '#f1f8f3', soft: '#74d6ae' },
    code: repo('afterimage'),
  },
  {
    id: 'select-linux', name: 'SELECT linux', featured: true,
    line: 'Linux booting inside Postgres on a RISC-V CPU written in PL/pgSQL.',
    medium: 'RV32IMA with virtual memory, no C extensions',
    alt: 'A terminal where SELECT * FROM linux prints a kernel log and a shell prompt, then a deleted folder comes back after ROLLBACK.',
    colors: { bg: '#0b0f14', ink: '#eef3f1', soft: '#7fcfa3' },
    demo: ['Get linux.sql', `${repo('select-linux')}/releases/latest`, 'download'], code: repo('select-linux'),
  },
  {
    id: 'one-click', name: 'One click', featured: true,
    line: 'What happens when you press Buy, from frontend to backend and back.',
    medium: 'TypeScript, thirteen working layers',
    alt: 'A product page for a lamp. Someone presses Buy, the lamp comes on, and the view moves inside the mouse switch.',
    colors: { bg: '#cfd4d6', ink: '#12161b', soft: '#3b444b' },
    demo: ['Try it live', 'https://one-click-neon.vercel.app', 'out'], code: repo('one-click'),
  },
  {
    id: 'all-the-way-down', name: 'All the way down',
    line: 'A handheld game you can zoom into until you reach the transistors running it.',
    medium: '27,840 NAND gates, WebAssembly, WebGL and Rust',
    alt: 'A handheld console playing a falling blocks game. The camera zooms through its screen and chip down to one transistor.',
    colors: { bg: '#0f6b66', ink: '#fff6e8', soft: '#cfe5dc' },
    demo: ['Try it live', 'https://all-the-way-down-nine.vercel.app', 'out'], code: repo('all-the-way-down'),
  },
  {
    id: 'pagejam', name: 'Pagejam',
    line: 'Write documents and design websites together, live.',
    medium: 'Elixir, Phoenix and SQLite',
    alt: 'Two people edit the same website side by side and see each other’s changes, then the finished site is shown on a computer and a phone.',
    colors: { bg: '#162336', ink: '#f3f6fb', soft: '#a9bddb' },
    code: repo('pagejam'),
  },
  {
    id: 'palimpsest', name: 'Palimpsest',
    line: 'A planet grown from one word, with 6,000 years of history you can question.',
    medium: 'TypeScript and three.js, with no image, model or data files',
    alt: 'A planet seen from space. The camera flies down through the clouds to a walled city on a river.',
    colors: { bg: '#07080b', ink: '#f4efe4', soft: '#d9b768' },
    demo: ['Try it live', 'https://palimpsest-delta.vercel.app', 'out'], code: repo('palimpsest'),
  },
  {
    id: 'doodle-derby', name: 'Doodle Derby',
    line: 'Draw a creature, watch it learn to walk, then race it.',
    medium: 'JavaScript, with no libraries',
    alt: 'Someone draws a purple creature. It falls over, learns to walk, then wins a hurdles race.',
    colors: { bg: '#1b3f92', ink: '#ffffff', soft: '#ffd84d' },
    demo: ['Play it', 'https://doodle-derby-livid.vercel.app', 'out'], code: repo('doodle-derby'),
  },
  {
    id: 'aux-party', name: 'Aux',
    line: 'One song, playing in time on every phone at the party.',
    medium: 'TypeScript and WebRTC, with no server to run',
    alt: 'A laptop and two phones play the same song, a few milliseconds apart.',
    colors: { bg: '#fad36e', ink: '#12231f', soft: '#3f4a2c' },
    demo: ['Try it live', 'https://playaux.vercel.app', 'out'], code: repo('aux-party'),
  },
  {
    id: 'topped-up', name: 'Topped Up',
    line: 'Shows me which phone in my family needs charging.',
    medium: 'Android, Java and Firebase',
    alt: 'A dashboard of four phones, with the lowest battery first. One is plugged in and its status changes.',
    colors: { bg: '#fffdf6', ink: '#1b1608', soft: '#6b6245' },
    demo: ['Get the app', `${repo('topped-up')}/releases/latest`, 'download'], code: repo('topped-up'),
  },
];

export const experience = [
  ['Loop AI', 'Software Engineer', 'May 2025 to December 2026', [
    ['A marketing product for restaurants', 'Owned a marketing automation product across frontend, backend and data, as one of two engineers. It launched 100,000+ campaigns for 150+ restaurant brands in 2026.'],
    ['A redesign shaped by customer calls', 'Led a redesign of the product’s most used screens. Studied 40+ customer calls, PostHog behaviour and support tickets to decide what to change, then built the new pages in React.', '/loop-redesign.html'],
    ['Company settings, run by an AI agent', 'Took company settings from prototype to production, built around an AI agent with an eval suite. Customers set up fiscal calendars, store rules and marketing events by chatting or uploading PDFs, screenshots and CSVs.'],
    ['Preferences for every brand and location', 'Led a redesign of marketing preferences across the database, API and React UI, with brand-wide defaults, location overrides, role-based permissions and an audit log.'],
  ]],
  ['Edunova', 'Co-founder', 'December 2023 to February 2025', '[Placeholder: who it was for, and what I learned.]'],
  ['Research', 'First author', 'August 2024', 'A paper on <a href="https://arxiv.org/abs/2408.12850">predicting how hard a question is</a> within its subject. We scored each question in four ways, using topic modelling, knowledge graphs and information retrieval, then trained a model on those scores to predict its difficulty.'],
];

export const story = {
  title: 'A redesign shaped by customer calls',
  line: 'Restaurants use this page at Loop AI to check whether their marketing worked. The layout was good. Using it was hard.',
  parts: [
    ['What people struggled with', `<p>The page compares two date ranges. It called them the “reference period” and the “evaluation period”. In 40+ recorded calls, no customer used those words unprompted. They said “before and after”.</p>
      <p>Usage data agreed. People kept changing the dates, and most never opened the numbers for each location.</p>`],
    ['What I changed my mind about', `<p>My first design replaced the side-by-side numbers with cards, a chart and a written summary. A stakeholder told me the old layout was one of the cleanest views in the product, and asked whether the real problem was speed.</p>
      <p>They were right about the layout. The next day I shared a version that kept it and fixed how you use it.</p>`],
    ['What shipped', `<ul>
      <li>The ranges became “before” and “current”, with one click for the previous 28 days or the same dates last year.</li>
      <li>The numbers for each location are always on the page, not behind a switch.</li>
      <li>A warning shows when the ranges overlap or differ in length.</li>
      <li>Locations missing from either range are listed, and one checkbox leaves them out.</li>
      <li>Load time went from about 10 seconds to 4.</li>
      </ul>`],
    ['What I got wrong', `<p>I also dropped the organic sales figure. On launch day, a colleague came out of a demo asking where it went. The fix was merged 18 minutes later.</p>
      <p>Usage data had shown me what people clicked, not which numbers they relied on. Now I’d ask the people who present a page before removing anything from it.</p>`],
  ],
};

export const education = [
  ['PES University', 'B.Tech in Computer Science', '2022 to 2026', 'AI and machine learning, with a CGPA of 8.70. I led the machine learning club’s technical team, and won the IEEE PES Hackathon and the IEEE NITK Capture the Flag.'],
];

export const how = 'Most of these side projects were built with Claude Code over Christmas 2026. The code is public, commit history included, so you can see how each one came together.';
