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
    id: 'select-linux', name: 'SELECT linux', featured: true,
    line: 'Unmodified Linux 6.12, booting inside Postgres on a RISC-V CPU written in PL/pgSQL.',
    medium: 'RV32IMA with virtual memory, no C extensions',
    alt: 'A terminal where SELECT * FROM linux prints a kernel log and a shell prompt, then a deleted folder comes back after ROLLBACK.',
    colors: { bg: '#0b0f14', ink: '#eef3f1', soft: '#7fcfa3' },
    code: repo('select-linux'),
    story: [
      ['What it is', 'The processor is one PL/pgSQL function and the memory is a table. Because it all lives in a database, you can delete every program on the machine, run ROLLBACK and get them back. Processes are rows, so DELETE kills them.'],
      ['The hard part', 'A PL/pgSQL statement costs about 330 machine instructions before it does any work. So each kind of processor instruction became one enormous expression, and a compiler written in SQL turns the busiest paths into code of their own.'],
      ['What went wrong', 'The first boot took 20 seconds and 44 million instructions. It now takes 2.3 seconds and 9.8 million. Making each instruction faster helped, but the bigger win was finding out what Linux does while nobody is watching. It was spending 7 million instructions testing its own hash function.'],
      ['How I know it works', 'There is a second version of the same machine, in C, and it exists only to disagree with the first. A test compares every register along the way and all 32 MB of memory at the end. Every push runs it, and tests PostgreSQL 14 to 19.'],
      ['Its limits', 'One processor, 32 MB of memory, no network. It is roughly a thousand times slower than your computer.'],
    ],
  },
  {
    id: 'afterimage', name: 'Afterimage', featured: true,
    line: 'Session replay, written from scratch to find out how tools like PostHog work.',
    medium: 'TypeScript, SQLite and a 7.8 KB recorder',
    alt: 'A customer presses Pay now in a coffee shop’s checkout and nothing happens. Afterimage then replays the visit and shows the error.',
    colors: { bg: '#12201c', ink: '#f1f8f3', soft: '#74d6ae' },
    code: repo('afterimage'),
    story: [
      ['What it is', 'It records what happens on a web page and plays it back, so you can see what went wrong for someone. A replay isn’t a video. The recorder sends the page once, then every change to it, and the player builds the page again. A 20-second visit takes about 30 KB.'],
      ['The hard part', 'A browser will tell you that something was added or moved, but by then it may have moved again, or gone. Replaying those notes one by one goes wrong in dozens of small ways. So the recorder uses them only to learn what was touched, then asks the page where each thing ended up.'],
      ['What you can do with it', 'Search for “payment failed” and jump to the second someone saw it. Or turn a visit into a Playwright test, which fails while the bug is there and passes once it’s fixed.'],
      ['Next to the real thing', 'rrweb is the library behind PostHog’s replay, and it does more than this. On what both can do, this recorder is 7.8 KB against 57.8 KB, and shuffling 1,000 rows sends 9 KB against 80 KB. rrweb is faster when a page makes many tiny changes.'],
      ['How I know it works', 'Tests edit pages at random, replay the changes in a browser and on the server, and compare every node. Another test kills the server three times while data is coming in, then checks that everything it had confirmed is still there.'],
      ['Its limits', 'It doesn’t record canvas or video, and it has only been tested in Chrome.'],
    ],
  },
  {
    id: 'one-click', name: 'One click', featured: true,
    line: 'What happens when you press Buy, from frontend to backend and back.',
    medium: 'TypeScript, thirteen working layers',
    alt: 'A product page for a lamp. Someone presses Buy, the lamp comes on, and the view moves inside the mouse switch.',
    colors: { bg: '#cfd4d6', ink: '#12161b', soft: '#3b444b' },
    live: 'https://one-click-neon.vercel.app', code: repo('one-click'),
    story: [
      ['What it is', 'Buying the lamp takes 416 milliseconds. Slowed down a million times, that is almost five days. You scroll through all of it: the mouse, the browser, the ocean floor, the database, the drive and back to your screen. A receipt adds up where the time went.'],
      ['The hard part', 'Every layer runs working code, and your choices carry through. Scroll position is the only clock, so everything also plays backward. A worn mouse switch in the first layer can sell you two lamps in the last one.'],
      ['How I know it works', 'The web address lookup and the network messages are checked against the examples in the standards that define them. The undersea cable model stays within 30% of the real figure on seven routes.'],
      ['What is not real', 'Nothing leaves your machine, and the timings are a model built from published measurements. Where I couldn’t find one, the page says it’s an assumption.'],
    ],
  },
  {
    id: 'all-the-way-down', name: 'All the way down',
    line: 'A handheld game you can zoom into until you reach the transistors running it.',
    medium: '27,840 NAND gates, WebAssembly, WebGL and Rust',
    alt: 'A handheld console playing a falling blocks game. The camera zooms through its screen and chip down to one transistor.',
    colors: { bg: '#0f6b66', ink: '#fff6e8', soft: '#cfe5dc' },
    live: 'https://all-the-way-down-nine.vercel.app', code: repo('all-the-way-down'),
    story: [
      ['What it is', 'Play a game, then scroll in. You pass the screen, the memory, the processor and its wires, and end at one NAND gate made of four transistors. It is a single picture, and all of it is running the game you were just playing.'],
      ['The hard part', 'Simulating every gate is slow, and a game has to be playable. The page turns the chip’s logic into WebAssembly in which a pair of instructions works out up to 32 gates at once. That gives about two million clocks a second, with every logic gate evaluated on every clock.'],
      ['What you can break', 'Pick any wire inside the processor and hold it at 0 or 1. The page builds a new WebAssembly module for the damaged chip and the game carries on, sometimes badly. Rewind undoes the damage.'],
      ['How I know it works', 'A separate program reads the circuit back from 1.17 million bare rectangles, with no names to help it, and the result matches the design wire for wire. Remove one of the 144,471 connections between layers and the check fails.'],
      ['What is simplified', 'Memory is an ordinary array drawn as a grid of bytes. It isn’t built from gates.'],
    ],
  },
  {
    id: 'palimpsest', name: 'Palimpsest',
    line: 'A planet grown from one word, with 6,000 years of history you can question.',
    medium: 'TypeScript and three.js, with no image, model or data files',
    alt: 'A planet seen from space. The camera flies down through the clouds to a walled city on a river.',
    colors: { bg: '#07080b', ink: '#f4efe4', soft: '#d9b768' },
    live: 'https://palimpsest-delta.vercel.app', code: repo('palimpsest'),
    story: [
      ['What it is', 'Type a word and it grows a world. Continents drift, mountains rise and wear down, rivers find the sea, and people spread, trade, build and burn. You can fly from orbit down to a street, and the same word always grows the same world.'],
      ['The hard part', 'Click any town and ask why it’s there. Every event has to name the earlier events that caused it, and the code refuses one that can’t. So each answer rests on an older one, all the way down to the birth of the planet.'],
      ['A detail I like', 'Town names have meanings. Each people has a language, and its sounds shift over the centuries, so a town’s name changes along with the people who say it.'],
      ['Worth knowing', 'A new world takes ten to fifteen seconds to grow, and it needs a browser with WebGL 2.'],
    ],
  },
];

export const loop = [
  ['A marketing product for restaurants', 'I was one of two engineers who owned it, across frontend, backend and data. It launched 100,000+ campaigns for 150+ brands in 2026. I also led the redesign of its most used screens, after studying 40+ customer calls, usage data and support tickets.'],
  ['Company settings, run by an AI agent', 'I took this from prototype to production, with an eval suite behind the agent. Customers set up fiscal calendars, store rules and marketing events by chatting, or by uploading a PDF, a screenshot or a CSV.'],
  ['Customer onboarding', 'I led the automation. A Temporal workflow loads 13 data sources, and the ops team approves the key steps in a React dashboard. It has run for 200+ customers.'],
  ['Making things cheaper and safer', 'I cut one BigQuery query from 308 GB to 40 MB, and another from 122 GB to 12 GB a call. I also built the pull request sandboxes where engineers test a change across the whole product, away from production.'],
];

export const earlier = [
  ['Edunova', 'Co-founder', 'December 2023 to February 2025', 'An AI startup that writes question papers. I built the agents that turn a set of requirements into a paper, and the Go backend.'],
  ['Research', 'First author', 'August 2024', 'A paper on <a href="https://arxiv.org/abs/2408.12850">predicting how hard a question is</a>, presented at a conference in London.'],
  ['PES University', 'B.Tech in Computer Science', '2022 to 2026', 'AI and machine learning, with a CGPA of 8.70. I led the machine learning club’s technical team, and won the IEEE PES Hackathon and the IEEE NITK Capture the Flag.'],
];

const own = id => {
  const { name, line } = work.find(p => p.id === id);
  return [id, name, line, `/work/${id}.html`, 'Open', 'next'];
};

export const more = [
  own('all-the-way-down'),
  ['pagejam', 'Pagejam', 'Write documents and design websites together, live.', repo('pagejam'), 'Code', 'github'],
  own('palimpsest'),
  ['doodle-derby', 'Doodle Derby', 'Draw a creature, watch it learn to walk, then race it.', 'https://doodle-derby-livid.vercel.app', 'Play', 'out'],
  ['aux-party', 'Aux', 'One song, playing in time on every phone at the party.', 'https://playaux.vercel.app', 'Try it', 'out'],
  ['topped-up', 'Topped Up', 'Shows me which phone in my family needs charging.', repo('topped-up'), 'Code', 'github'],
];

export const how = 'Most of these side projects were built with Claude Code over Christmas 2026. The code is public, commit history included, so you can see how each one came together.';
