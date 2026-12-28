import { results, retention } from './screens.js';

const repo = name => `https://github.com/sujay1844/${name}`;
const shot = (file, width, height, alt, className = '') => `<img class="${className}" src="/media/${file}.webp" alt="${alt}" width="${width}" height="${height}" loading="lazy">`;
const phones = (width, height, ...files) => `<div class="phones">${files.map(([file, alt]) => shot(file, width, height, alt)).join('')}</div>`;
const code = text => `<pre tabindex="0"><code>${text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')}</code></pre>`;
const table = (head, ...rows) => `<table><thead><tr>${head.map(h => h ? `<th scope="col">${h}</th>` : '<td></td>').join('')}</tr></thead><tbody>${rows.map(([first, ...rest]) => `<tr><th scope="row">${first}</th>${rest.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table>`.replace(/(\d) (ms|KB)/g, '$1&nbsp;$2');

export const me = {
  name: 'Sujay R',
  headline: 'I build products end to end, and take ordinary things apart to see how they work.',
  about: 'I’m a software engineer in Bengaluru. At Loop AI, I was one of two engineers behind a marketing product that launched 100,000+ campaigns for restaurants in 2026. I’m looking for my next team.',
  read: ['How 40+ customer calls shaped a redesign', '/loop-redesign.html'],
  email: 'sujay1844@gmail.com',
  github: 'https://github.com/sujay1844',
  linkedin: 'https://www.linkedin.com/in/sujay1844/',
  resume: '/sujay-r-resume.pdf',
};

export const work = [
  {
    id: 'afterimage', name: 'Afterimage', featured: true,
    line: 'Find where a visitor got stuck, replay it, and turn it into a Playwright test.',
    medium: 'TypeScript, SQLite and a 7.8\u00a0KB recorder',
    alt: 'A customer presses Pay now in a coffee shop’s checkout and nothing happens. Afterimage then replays the visit and shows the error.',
    colors: { bg: '#12201c', ink: '#f1f8f3', soft: '#74d6ae' },
    code: repo('afterimage'),
    writeup: `${repo('afterimage')}/blob/main/docs/how-it-works.md`,
    notes: [
      ['The page itself, not a video', 'The recorder copies the page once, then sends only what changes. The player builds the page again from that. A 20-second visit is about 30 KB, and because it’s data, you can search for anything a visitor saw.', shot('afterimage-player', 1440, 911, 'The player showing a checkout page, with a timeline below and a list of what the visitor did beside it.')],
      ['A bug report that runs', 'Any visit can become a Playwright test that repeats what the visitor did, up to the first error. It fails while the bug is there and passes once it’s fixed.', shot('afterimage-test', 1440, 810, 'A generated Playwright test that adds coffee to a cart, fills in the checkout and presses Pay now.')],
      ['The hard part was knowing what changed', 'The browser reports changes late, when a node may already have moved again. So I use its reports only to learn which nodes were touched, then ask the page where each one ended up. rrweb, the library behind PostHog’s replay, records more kinds of content and is still faster at many tiny edits.', table(['', 'Afterimage', 'rrweb'], ['Recorder, gzipped', '7.8 KB', '57.8 KB'], ['Shuffle 1,000 rows', '9.2 KB sent', '80.3 KB sent'], ['Jump within ten minutes', '21 ms', '42 ms'], ['Change 3,000 texts', '5.1 ms', '3.7 ms'])],
    ],
  },
  {
    id: 'select-linux', name: 'SELECT linux', featured: true,
    line: 'Linux booting inside Postgres on a RISC-\u2060V CPU written in PL/pgSQL.',
    medium: 'RV32IMA with virtual memory, no C extensions',
    alt: 'A terminal where SELECT * FROM linux prints a kernel log and a shell prompt, then a deleted folder comes back after ROLLBACK.',
    colors: { bg: '#0b0f14', ink: '#eef3f1', soft: '#7fcfa3' },
    demo: ['Get linux.sql', `${repo('select-linux')}/releases/latest`, 'download'], code: repo('select-linux'),
    writeup: `${repo('select-linux')}/blob/main/docs/how-it-works.md`,
    notes: [
      ['You can undo rm -rf', 'The CPU’s registers and the RAM are rows, so ROLLBACK brings back deleted files. Every command is also a moment you can return to, even after COMMIT.', shot('select-linux-rollback', 1440, 824, 'Inside a transaction, rm -rf deletes /bin and /etc. After ROLLBACK, the files are back.')],
      ['DELETE is kill -9', 'Processes and files are views that follow the kernel’s own structures through the RAM table. They work while the machine is stopped, and on a read replica.', shot('select-linux-processes', 1440, 824, 'A SELECT lists the running processes. A DELETE removes the row for sleep, and the process is gone.')],
      ['The hard part was speed', 'The first boot took 20 seconds. I wrote a compiler in SQL that turns the busiest machine code into PL/pgSQL, like this loop that finds the end of a string. Then I looked at what Linux was doing, and found it spent 7 million instructions testing its own hash function. It now boots in 2.3 seconds.', code(`LOOP
  x14 := ((mem[(x15 >> 2)::int4 + ur[(x15 >> 12)::int4]]
           >> ((x15 & 3) << 3)::int4) & 255);
  x15 := ((x15 + 1) & 4294967295);
  IF x14 = 0::int8 THEN
    n := n + 3; t := 101; CONTINUE run;
  END IF;
  n := n + 3; EXIT WHEN n >= deadline;
END LOOP;`)],
    ],
  },
  {
    id: 'one-click', name: 'One click', featured: true,
    line: 'What happens when you press Buy, from frontend to backend and back.',
    medium: 'TypeScript, thirteen working layers',
    alt: 'A product page for a lamp. Someone presses Buy, the lamp comes on, and the view moves inside the mouse switch.',
    colors: { bg: '#cfd4d6', ink: '#12161b', soft: '#3b444b' },
    demo: ['Try it live', 'https://one-click-neon.vercel.app', 'out'], code: repo('one-click'),
    notes: [
      ['Pull the plug', 'The order goes into a working write-ahead log with checksums. Cut the power at any moment, and it recovers whatever had reached the drive.', shot('one-click-power-cut', 1440, 900, 'The order as bytes in memory and on a drive, above a button that says Pull the plug.')],
      ['Your choices carry through', 'Metal bounces inside a mouse switch before it settles. Set the filter too low and one press counts as several, which can sell you two lamps by the last scene.', shot('one-click-switch', 1440, 900, 'A metal contact bouncing inside a mouse switch, with its voltage drawn below.', 'edge')],
      ['What’s real and what isn’t', 'The encryption is real, so changing one bit means the order won’t open. But nothing leaves your machine, and the timings are a model built on published measurements. Where I couldn’t find one, the page says it’s an assumption.', shot('one-click-ocean', 1440, 900, 'A map with the order part of the way along a cable from Bangalore to Singapore.')],
    ],
  },
  {
    id: 'all-the-way-down', name: 'All the way down',
    line: 'A handheld game you can zoom into until you reach the transistors running it.',
    medium: '27,840 NAND gates, WebAssembly, WebGL and Rust',
    alt: 'A handheld console playing a falling blocks game. The camera zooms through its screen and chip down to one transistor.',
    colors: { bg: '#0f6b66', ink: '#fff6e8', soft: '#cfe5dc' },
    demo: ['Try it live', 'https://all-the-way-down-nine.vercel.app', 'out'], code: repo('all-the-way-down'),
    notes: [
      ['Follow a key press', 'Press a button and the camera follows it along a wire, through a gate and its transistors, to the pixel it changed. The page finds that path by running the game twice, with and without your press, until the pictures differ.', shot('all-the-way-down-transistor', 1440, 810, 'Four transistors in one NAND gate, with the wire carrying the key press lit up.')],
      ['Break a wire', 'The page works out every logic gate on every clock, about two million clocks a second. Hold a wire at 0 or 1 and the game carries on, on a chip that really is damaged. Rewind to undo it.', shot('all-the-way-down-wire', 1440, 810, 'The processor’s 27,840 gates, coloured by job, with one wire held at 1.')],
    ],
  },
  {
    id: 'pagejam', name: 'Pagejam',
    line: 'Write documents and design websites together, live.',
    medium: 'Elixir, Phoenix and SQLite',
    alt: 'Two people edit the same website side by side and see each other’s changes, then the finished site is shown on a computer and a phone.',
    colors: { bg: '#162336', ink: '#f3f6fb', soft: '#a9bddb' },
    code: repo('pagejam'),
    notes: [
      ['Everyone ends up with the same page', 'Two people can type in the same place at once. The server adjusts each edit to fit the ones before it, a method called operational transformation. The tests let simulated people edit over bad connections, then check that their documents match.', shot('pagejam-document', 1440, 810, 'A shared document with two other people’s cursors in it.')],
      ['From a design to a website', 'Publishing turns a design into a page with no scripts. The browser and the server each have their own code for drawing a layer, so a test compares the two.', shot('pagejam-website', 1440, 810, 'A published website for a keyboard workshop.')],
    ],
  },
  {
    id: 'palimpsest', name: 'Palimpsest', unlisted: true,
    line: 'A planet grown from one word, with 6,000 years of history you can question.',
    medium: 'TypeScript and three.js, with no image, model or data files',
    alt: 'A planet seen from space. The camera flies down through the clouds to a walled city on a river.',
    colors: { bg: '#07080b', ink: '#f4efe4', soft: '#d9b768' },
    demo: ['Try it live', 'https://palimpsest-delta.vercel.app', 'out'], code: repo('palimpsest'),
    writeup: `${repo('palimpsest')}/blob/main/docs/world.md`,
    notes: [
      ['Ask any place why', 'Nothing in this world may happen without a cause. Every event has to point to the earlier ones behind it. Ask why a city exists and the answers lead back through a river, a mountain range and two colliding continents, to the birth of the planet.', shot('palimpsest-why', 1280, 800, 'The planet from space, beside a panel that explains why the city of Kechrau exists.')],
      ['Towns need a reason too', 'Settlers look for river mouths, mountain passes, sheltered bays or gold. Trade then decides which towns grow into cities, and inventions travel along the same roads and ships.', shot('palimpsest-city', 1280, 800, 'A walled city on a river, surrounded by fields.')],
    ],
  },
  {
    id: 'doodle-derby', name: 'Doodle Derby', unlisted: true,
    line: 'Draw a creature, watch it learn to walk, then race it.',
    medium: 'JavaScript, with no libraries',
    alt: 'Someone draws a purple creature. It falls over, learns to walk, then wins a hurdles race.',
    colors: { bg: '#1b3f92', ink: '#ffffff', soft: '#ffd84d' },
    demo: ['Play it', 'https://doodle-derby-livid.vercel.app', 'out'], code: repo('doodle-derby'),
    writeup: 'https://doodle-derby-livid.vercel.app/how.html',
    notes: [
      ['Finding bones in a drawing', 'The game fills in your strokes and measures how far each point is from an edge. Then it walks from the farthest tips back to the middle. Those paths become limbs, with up to 14 joints.', shot('doodle-derby-draw', 960, 540, 'A purple creature with two orange legs, drawn on a sheet of paper.')],
      ['Nobody shows it how to walk', 'A creature with ten joints has a brain of 131 numbers. The game tries 48 slightly different brains, moves towards the best 24, and repeats. The start surprised me. Of 960 random brains, about 1 in 13 staggered the whole 40 metres.', shot('doodle-derby-learn', 960, 540, 'The creature on its 1,104th attempt, with a graph of its best speeds.')],
    ],
  },
  {
    id: 'aux-party', name: 'Aux',
    line: 'One song, playing in time on every phone at the party.',
    medium: 'TypeScript and WebRTC, with no server to run',
    alt: 'A laptop and two phones play the same song, a few milliseconds apart.',
    colors: { bg: '#fad36e', ink: '#12231f', soft: '#3f4a2c' },
    demo: ['Try it live', 'https://playaux.vercel.app', 'out'], code: repo('aux-party'),
    writeup: `${repo('aux-party')}/blob/main/docs/how-it-works.md`,
    notes: [
      ['No app and no accounts', 'Guests join with a five-letter code, add songs and vote. The host’s browser is the server. It keeps the queue and the clock, and every phone connects straight to it.', phones(640, 1332, ['aux-party-join', 'Joining a party with a room code'], ['aux-party-vote', 'Voting on the next song'], ['aux-party-host', 'Hosting from a phone'])],
      ['The hard part was staying in time', 'YouTube’s player can only be steered from outside, and every correction loses some time. So each device measures what its own corrections cost and allows for it. Three Chrome windows on one Mac stayed 3 to 4 ms apart. I haven’t measured it on real phones yet.', table(['How far off', 'What it does'], ['Under 12 ms', 'Nothing'], ['Up to 300 ms', 'Plays 5% faster or slower for a moment'], ['Over 300 ms', 'Jumps, aiming ahead by its usual delay'])],
    ],
  },
  {
    id: 'topped-up', name: 'Topped Up',
    line: 'Shows me which phone in my family needs charging.',
    medium: 'Android, Java and Firebase',
    alt: 'A dashboard of four phones, with the lowest battery first. One is plugged in and its status changes.',
    colors: { bg: '#fffdf6', ink: '#1b1608', soft: '#6b6245' },
    demo: ['Get the app', `${repo('topped-up')}/releases/latest`, 'download'], code: repo('topped-up'),
    notes: [
      ['Why I made it', 'My parents, the older people in the family and the kids all use Android phones. I wanted to be sure every phone was charged without going round and checking each one.', phones(910, 1856, ['topped-up-dashboard', 'Four phones, lowest battery first'], ['topped-up-check-now', 'Heat, memory and storage for each phone'])],
      ['Private, with no server at home', 'Everyone else types in a family code once. Each phone encrypts its status with a key made from that code, and the code is never sent. Whoever runs the database can see when a status arrives, but not what it says.', phones(910, 1856, ['topped-up-add-a-phone', 'The family code for adding a phone'], ['topped-up-keep-it-running', 'Steps that keep the app running on a Samsung phone'])],
    ],
  },
];

export const experience = [
  ['Loop AI', 'Software Engineer, intern until June 2026', 'May 2025 to December 2026', [
    ['A marketing product for restaurants', 'Owned a marketing automation product across frontend, backend and data, as one of two engineers. It launched 100,000+ campaigns for 150+ restaurant brands in 2026.'],
    ['A redesign shaped by customer calls', 'Led a redesign of the product’s most used screens. Studied 40+ customer calls, PostHog behaviour and support tickets to decide what to change, then built the new pages in React.', '/loop-redesign.html'],
    ['Company settings, run by an AI agent', 'Took company settings from prototype to production, built around an AI agent with an eval suite. Customers can set up fiscal calendars, store rules and marketing events by chatting or uploading PDFs, screenshots and CSVs.'],
    ['Preferences for every brand and location', 'Led a redesign of marketing preferences across the database, API and React UI, with brand-wide defaults, location overrides, role-based permissions and an audit log.'],
  ]],
  ['Edunova', 'Co-founder', 'December 2023 to February 2025', 'Still thinking about how to word this one...'],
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
      <li>The ranges became the “previous” and “current” periods, with one click for the previous 28 days or the same dates last year.</li>
      <li>The lists of campaigns came off the page, and the summary at the top got shorter.</li>
      <li>The numbers for each location are always on the page, not behind a switch.</li>
      <li>A warning shows when the ranges overlap or differ in length.</li>
      <li>Locations missing from either range are listed, and one checkbox leaves them out.</li>
      </ul>`, results],
    ['How it got faster', `<p>Load time went from about 10 seconds to 2.5. No single fix did it. I removed redundant API calls and combined others, moved queries from BigQuery to ClickHouse, and optimized the Postgres reads and the React hooks.</p>`],
    ['What I got wrong', `<p>I dropped the organic sales figure. On launch day, a colleague came out of a demo asking where it went. The fix was merged 18 minutes later.</p>
      <p>Usage data had shown me what people clicked, not which numbers they relied on. Now I’d ask the people who present a page before removing anything from it.</p>`],
    ['The next page', `<p>Customer retention had a different problem. It shows how many customers come back for a second or third order. The chart ran from 0 to 100%, so everything after the first order sat flat along the bottom, and nothing said whether a number was good.</p>
      <p>The new page starts with that answer. It compares a brand with its previous period and with the industry, and shows which locations are weak. The chart skips from 20% to 100%, so the small numbers are easy to read.</p>`, retention],
  ],
};

export const education = [
  ['PES University', 'B.Tech in Computer Science', '2022 to 2026', 'AI and machine learning, with a CGPA of 8.70. I led the machine learning club’s technical team, and won the IEEE PES Hackathon and the IEEE NITK Capture the Flag.'],
];

export const how = 'I’m not shy about using AI agents to take on things I’d never have had time to try. I still decide what’s worth building and when it’s good enough. The code is public, commit history included.';
