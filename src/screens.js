// Simplified on purpose: these show the idea of each change, not the real product
const rows = (...all) => `<div class="rows">${all.map(row => Array.isArray(row) ? row.map(cell => `<span>${cell}</span>`).join('') : `<p>${row}</p>`).join('')}</div>`;
const screen = (name, ...parts) => `<div><h3>${name}</h3><div class="screen">${parts.join('')}</div></div>`;
const screens = (label, ...pair) => `<figure class="screens" role="img" aria-label="${label}">${pair.join('')}</figure><p class="medium">A simplified sketch with made-up numbers.</p>`;

const periods = (first, second) => `<p class="periods"><span><b>${first}</b>1 to 28 Apr</span><span><b>${second}</b>29 Apr to 26 May</span></p>`;
const totals = [['Payout', '$31,400', '$34,900', '+11%'], ['Sales', '$48,200', '$52,900', '+10%']];

const base = 130, x = i => 44 + i * 80;
const chart = (ticks, y, marks) => `<svg viewBox="0 0 360 150">${ticks.map(t => `<path class="grid" d="M34 ${y(t)}H360"/><text x="28" y="${y(t) + 4}" text-anchor="end">${t}%</text>`).join('')}${marks}${[1, 2, 3, 4].map((n, i) => `<text x="${x(i) + 28}" y="147" text-anchor="middle">${n}+ orders</text>`).join('')}</svg>`;
const bars = (values, offset, y, className) => values.map((v, i) => `<path class="${className}" d="M${x(i) + offset} ${base}V${y(v)}h26V${base}z"/>`).join('');

const flat = v => base - v * 1.2;
const split = v => v > 20 ? 10 : base - v * 4.8; // skips from 20% to 100%
const yours = [100, 18.4, 6.3, 2.9], industry = [100, 16.9, 5.7, 2.6];

export const results = screens('Old page: a reference period next to an evaluation period, with locations hidden behind a switch. New page: buttons that pick the dates, a previous and a current period, and every location listed.',
  screen('Old results page', periods('Reference period', 'Evaluation period'), rows(...totals), '<p class="switch">Show locations</p>'),
  screen('New results page', '<p class="presets"><b>Previous 28 days</b><span>Last year</span><span>Custom</span></p>', periods('Previous period', 'Current period'), rows(...totals, 'Sales by location', ['Riverside', '$21,000', '$24,100', '+15%'], ['Old Town', '$15,700', '$16,900', '+8%'], ['Harbour', '$11,500', '$11,900', '+3%'])));

export const retention = screens('Old page: a chart from 0 to 100% that is almost flat after the first order, above a table of percentages. New page: two headline numbers, a chart that compares the brand with the industry, and a strong, average or weak label for each location.',
  screen('Old retention page', chart([0, 50, 100], flat, `<path class="area" d="M${yours.map((v, i) => `${x(i) + 28} ${flat(v)}`).join('L')}V${base}H${x(0) + 28}z"/>`), rows(['', '1+', '2+', '3+'], ['Riverside', '100%', '20.9%', '7.1%'], ['Old Town', '100%', '17.9%', '6.2%'], ['Harbour', '100%', '15.1%', '5.0%'])),
  screen('New retention page', '<p class="periods"><span><i>■</i> Your second orders<b>18.4%</b>Up from 17.0%</span><span><i>■</i> Industry<b>16.9%</b>You’re 1.5 points above</span></p>', chart([0, 10, 20, 100], split, `${bars(yours, 0, split, 'yours')}${bars(industry, 28, split, 'industry')}<path class="skip" d="M34 24l326 -5"/>`), rows(['', '2+', 'Change', 'Health'], ['Riverside', '20.9%', '+2.2', 'Strong'], ['Old Town', '17.9%', '+0.9', 'Average'], ['Harbour', '15.1%', '-0.6', 'Weak'])));
