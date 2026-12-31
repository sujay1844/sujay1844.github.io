import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { me, work, experience, story, education, how } from './src/content.js';
import { icons } from './src/icons.js';
import { branded, logosIn } from './src/logos.js';

const site = 'https://sujay1844.github.io'; // link previews need full addresses

const page = ({ title, description, path, picture, body, className = '', style = '' }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>${title}</title>
<meta name="description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${me.name}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${site}${path}">
${picture ? `<meta property="og:image" content="${site}/media/${picture.id}.jpg">
<meta property="og:image:alt" content="${picture.alt}">
<meta name="twitter:card" content="summary_large_image">` : '<meta name="twitter:card" content="summary">'}
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='7' fill='%23161616'/><rect x='8' y='8' width='16' height='16' fill='%23f7f7f5'/></svg>">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..700&display=swap">
<link rel="stylesheet" href="/style.css">
<script src="/clips.js" defer></script>
</head>
<body class="${className}" style="${style}">
${body}
</body>
</html>`;

const listed = work.filter(p => !p.unlisted); // the rest keep their pages, but nothing links to them
const clip = p => `<video class="clip" style="view-transition-name:${p.id}" src="/media/${p.id}.mp4" poster="/media/${p.id}.jpg" width="1600" height="900" muted loop playsinline preload="none" aria-label="${p.alt}"></video>`;

const medium = p => `<p class="medium"><span class="brand">${logosIn(`${p.line} ${p.medium}`)}</span>${p.medium}</p>`;

const piece = (p, h) => `
      <a class="piece" href="/work/${p.id}.html">
        ${clip(p)}
        <div class="label"><${h}>${p.name}${icons.next}</${h}><p>${p.line}</p>${medium(p)}</div>
      </a>`;

const job = ([place, role, when, details]) => `<div class="job"><header><h3>${branded(place)}</h3><p>${role}</p><p class="medium">${when}</p></header>${Array.isArray(details)
  ? `<ul class="points">${details.map(([title, text, href]) => `<li><h4>${title}</h4><p>${text}</p>${href ? `<a class="read" href="${href}">Read the story${icons.next}</a>` : ''}</li>`).join('')}</ul>`
  : `<p>${details}</p>`}</div>`;

const contact = `<footer>
  <h2>Get in touch</h2>
  <a class="email" href="mailto:${me.email}">${me.email}</a>
  <nav aria-label="Elsewhere"><a href="${me.resume}">${icons.resume}Resume</a><a href="${me.github}">${icons.github}GitHub</a><a href="${me.linkedin}">${icons.linkedin}LinkedIn</a></nav>
</footer>`;

const home = page({
  title: `${me.name}, software engineer`,
  description: me.headline,
  path: '/',
  picture: work.find(p => p.id === 'select-linux'), // its still is the easiest to read when small
  body: `<header class="top">
  <a class="name" href="/">${me.name}</a>
  <nav aria-label="Main"><a class="quick" href="${me.resume}">${icons.resume}<span>Resume</span></a><a class="quick" href="${me.github}">${icons.github}<span>GitHub</span></a><a class="quick" href="${me.linkedin}">${icons.linkedin}<span>LinkedIn</span></a><a class="quick" href="mailto:${me.email}">${icons.email}<span>Email</span></a></nav>
</header>
<main>
  <section class="intro"><h1>${me.headline}</h1><div><p>${me.about}</p><a class="read" href="${me.read[1]}">${me.read[0].replace(/\S+$/, last => `<span class="brand">${last}${icons.next}</span>`)}</a></div></section>
  <section id="work" aria-label="Selected work">
    <div class="wall">${listed.filter(p => p.featured).map(p => piece(p, 'h2')).join('')}
    </div>
  </section>
  <h2 class="peek" id="experience-title"><a href="#experience">Experience${icons.down}</a></h2>
  <section id="experience" aria-labelledby="experience-title">
    ${experience.map(job).join('\n    ')}
    <h2>Education</h2>
    ${education.map(job).join('\n    ')}
  </section>
  <section id="more" aria-labelledby="more-title">
    <div class="head"><h2 id="more-title">More experiments</h2><div class="arrows" hidden><button type="button" aria-label="Back">${icons.back}</button><button type="button" aria-label="Forward">${icons.next}</button></div></div>
    <div class="carousel">${listed.filter(p => !p.featured).map(p => piece(p, 'h3')).join('')}
    </div>
    <p class="how medium">${how}</p>
  </section>
</main>
${contact}`,
});

const slug = title => title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const project = p => {
  const i = listed.indexOf(p), previous = listed.at(i - 1), next = listed[(i + 1) % listed.length];
  return page({
    title: `${p.name}, by ${me.name}`,
    description: p.line,
    path: `/work/${p.id}.html`,
    picture: p,
    className: 'project',
    style: Object.entries(p.colors).map(([k, v]) => `--${k}:${v}`).join(';'),
    body: `<header class="top"><a class="name" href="/">${me.name}</a><nav aria-label="Projects"><a href="/#work">All projects</a><a class="step" href="/work/${previous.id}.html">${icons.back}<span>${previous.name}</span></a><a class="step" href="/work/${next.id}.html"><span>${next.name}</span>${icons.next}</a></nav></header>
<main>
  <div class="hero">
    <div class="pitch">
      <h1>${p.name}</h1>
      <p>${p.line}</p>
      <div class="actions">${[p.demo, ['View the code', p.code, 'github']].filter(Boolean).map(([label, href, icon]) => `<a href="${href}">${icons[icon]}${label}</a>`).join('')}</div>
      <nav class="contents" aria-label="On this page">${p.notes.map(([title]) => `<a href="#${slug(title)}">${icons.down}${title}</a>`).join('')}</nav>
    </div>
    <div class="show">${clip(p)}${medium(p)}<button class="toggle" type="button" hidden>${icons.play}${icons.pause}<span></span></button></div>
  </div>
  ${p.notes.map(([title, text, exhibit]) => `<section class="note" id="${slug(title)}"><div><h2>${title}</h2><p>${text}</p></div>${exhibit}</section>`).join('\n  ')}
  <div class="actions">${p.writeup ? `<a href="${p.writeup}">Read how it works</a>` : `<a href="${p.code}#readme">Read more on GitHub</a>`}</div>
</main>
<footer><a href="/work/${previous.id}.html">${icons.back}Previous: ${previous.name}</a><a href="/work/${next.id}.html">Next: ${next.name}${icons.next}</a></footer>`,
  });
};

const redesign = page({
  title: `${story.title}, by ${me.name}`,
  description: story.line,
  path: me.read[1],
  body: `<header class="top"><a class="name" href="/">${me.name}</a><nav aria-label="Main"><a href="/#experience">${icons.back}Experience</a></nav></header>
<main>
  <section class="intro"><h1>${story.title}</h1><p>${story.line}</p></section>
  ${story.parts.map(([title, text, exhibit = '']) => `<section class="job story"><h2>${title}</h2><div>${text}</div>${exhibit}</section>`).join('\n  ')}
</main>
${contact}`,
});

const out = new URL('dist/', import.meta.url);
rmSync(out, { recursive: true, force: true });
cpSync(new URL('public/', import.meta.url), out, { recursive: true });
mkdirSync(new URL('work/', out));
writeFileSync(new URL('index.html', out), home);
writeFileSync(new URL('work/index.html', out), '<!doctype html><title>Work</title><meta http-equiv="refresh" content="0; url=/#work">');
writeFileSync(new URL('loop-redesign.html', out), redesign);
work.forEach(p => writeFileSync(new URL(`work/${p.id}.html`, out), project(p)));
