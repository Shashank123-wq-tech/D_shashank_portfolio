// Original scalable line illustrations for the six case studies.
const repeat = (count, fn) => Array.from({ length: count }, (_, i) => fn(i)).join('');
const line = (x, y, X, Y) => `<path d="M${x} ${y}L${X} ${Y}"/>`;
function tower(x, y, s) {
  let body = '';
  for (let j = 0; j < 8; j++) {
    const w = (i) => 7 + Math.max(0, i - 2) ** 1.6 * 1.33;
    const a = w(j),
      b = w(j + 1),
      t = 35 + 23 * j;
    body += `<path d="M-${a} ${t}l${a + b} 23h-${b * 2}l${a + b} -23M-${a} ${t}l${a - b} 23M${a} ${t}l${b - a} 23"/>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${s})" stroke-width="2"><path d="M-7 35 0 0 7 35M-7 35H7"/>${body}
  ${[35, 65, 95].map((t, j) => `<g transform="translate(0 ${t}) scale(${1 + j * 0.18} 1)"><path d="M-39 0 0-16 39 0H-39l15 -6 6 6 11 -11 7 11 7 -11 11 11 6 -6 15 6M-36 0v13M36 0v13"/>${repeat(4, (i) => line(-39, i * 3 + 3, -33, i * 3 + 3) + line(33, i * 3 + 3, 39, i * 3 + 3))}</g>`).join('')}</g>`;
}
const grid = () => `
<circle cx="245" cy="142" r="91" fill="#fff" opacity=".65" stroke="none"/>
${repeat(4, (i) => `<path d="M0 ${145 + i * 25} l56 -18 33 8 49 -20 45 20 41 4 66 30 48 -14 26 6 77 -41 28 8 68 -29 73 18 22 180H0Z" fill="currentColor" stroke="none" opacity="${0.04 + 0.024 * i}"/>`)}
<g opacity=".6">${tower(492, 122, 0.56)}${tower(85, 150, 0.44)}</g>
${repeat(3, (j) => [-1, 1].map((a) => `<path stroke-width="1.5" d="M-10 ${70 + j * 14} Q25 158 ${85 + a * (16 + j * 3)} ${171 + j * 13} Q193 ${209 + j * 18} ${292 + a * (43 + j * 8)} ${84 + j * 36} Q412 ${192 + j * 28} ${492 + a * (20 + j * 3)} ${149 + j * 17} Q555 ${155 + j * 10} 630 ${95 + j * 8}"/>`).join(''))}
${tower(292, 28, 1.18)}
<path d="M0 269 Q280 207 612 264V301H0Z" fill="currentColor" opacity=".18"/>`;
const paper = () => `<g transform="translate(290,151) rotate(-11)" stroke-width="2.4">
${repeat(3, (i) => `<g transform="translate(${16 - i * 17} ${i * -8 + 12}) rotate(${14 - i * 7})"><rect x="-79" y="-98" width="158" height="198" rx="8" fill="var(--bg)"/><rect x="-79" y="-98" width="158" height="198" rx="8" fill="white" opacity="${0.16 + i * 0.26}"/></g>`)}
<path stroke-width="7" d="M-72 -72h57"/><path d="M-72 -54h111M-72 -46h74M-72 -25h52v45h-52zM-64 11l13 -15 9 7 14 -18"/>
${repeat(6, (i) => line(-9, -25 + i * 8, 39 - (i % 2) * 14, -25 + i * 8))}${repeat(5, (i) => line(-72, 37 + i * 9, 15 - i * 3, 37 + i * 9))}
<circle cx="73" cy="52" r="46" fill="var(--bg)" stroke-width="5"/><circle cx="73" cy="52" r="39" fill="white" opacity=".5"/>
<path d="m103 87 33 42" stroke-width="12"/><path d="M52 52h39m-39 -12h24m-24 24h29" stroke-width="3"/></g>`;
const bubble = () => `<g stroke-width="3">
<g transform="rotate(9 372 168)"><path d="M295 105h124q29 0 29 29v56q0 26-26 26h-8v32l-40-32h-79q-28 0-28-28v-55q0-28 28-28Z" fill="var(--bg)"/><path d="M347 152h73m-73 15h52"/></g>
<g transform="rotate(-8 230 135)"><path d="M182 64h132q30 0 30 30v70q0 28-28 28h-80l-44 34v-34h-10q-30 0-30-30V94q0-30 30-30Z" fill="white"/>
${repeat(3, (i) => `<circle cx="${208 + i * 40}" cy="128" r="9" fill="currentColor"/>`)}</g><path d="M373 44v40m-20-20h40m-34-14 28 28m-28 0 28-28"/></g>`;
const map = () =>
  `<g stroke-width="2.5" transform="translate(299 145)"><path d="M-168 37 -82 -35 0 0 101-34 168 45 65 99 -29 65 -97 95Z" fill="white"/><path d="M-82-35 -29 65M0 0 65 99M-132 10 -70 47 101 -34M-120 76 90 -26M-11 4l117 67M-62 20l76 60M48-12l91 68" opacity=".5"/><path d="M0 39Q-108-65-35-103Q0-122 35-103Q108-65 0 39Z" fill="var(--bg)" stroke-width="4"/><circle cy="-53" r="23" fill="white"/><ellipse cy="40" rx="22" ry="9"/></g>`;
const code = () =>
  `<g transform="translate(300 150) rotate(-7)" stroke-width="3"><rect x="-112" y="-70" width="266" height="165" rx="14" fill="var(--bg)"/><rect x="-145" y="-95" width="266" height="165" rx="14" fill="white"/><path d="M-145 -60h266"/>${repeat(3, (i) => `<circle cx="${i * 15 - 125}" cy="-77" r="3" fill="currentColor"/>`)}<path d="M-53 -23 -85 3 -53 29M25 -23 57 3 25 29M-3 -36 -25 42" stroke-width="7"/></g>`;
const fraud = () =>
  `<g stroke-width="3"><g transform="rotate(-13 300 150)"><rect x="137" y="62" width="257" height="158" rx="16" fill="white"/><path d="M137 97H394V119H137Z" fill="currentColor" opacity=".23"/><path d="M161 184h68m14 0h24m-106-25h30" stroke-width="6"/></g><path d="M377 80q28 25 72 30 0 105-72 134-72-29-72-134 44-5 72-30Z" fill="var(--bg)"/><path d="m345 160 23 23 43-48" stroke-width="7"/></g>`;

const colors = [
  ['#dceaff', '#295fbc'],
  ['#eae4ff', '#7255b4'],
  ['#daf3ed', '#168178'],
  ['#fcedd9', '#b96527'],
  ['#e3e8fc', '#435cb2'],
  ['#fbe2e6', '#b24964'],
];
export function art(i) {
  const [bg, ink] = colors[i];
  return `<svg viewBox="0 0 600 300" role="presentation" xmlns="http://www.w3.org/2000/svg" style="--bg:${bg};color:${ink}" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round">
  <defs><pattern id="dots" width="17" height="17" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="1" stroke="none" fill="${ink}" opacity=".27"/></pattern>
  <linearGradient id="fade" x2="1" y2="1"><stop stop-color="white" stop-opacity=".34"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient></defs>
  <path stroke="none" fill="${bg}" d="M0 0h600v300H0z"/><rect width="600" height="300" stroke="none" fill="url(#fade)"/><rect width="600" height="300" stroke="none" fill="url(#dots)"/>
  <g opacity=".23"><circle cx="300" cy="150" r="129" stroke-dasharray="5 7"/><circle cx="300" cy="150" r="170"/><path d="M0 150h600M300 0v300"/>${[76, 524].map((x) => [54, 246].map((y) => `<path d="M${x - 9} ${y}h18m-9 -9v18" stroke-width="2"/>`).join('')).join('')}</g>
  ${[grid, paper, bubble, map, code, fraud][i]()}</svg>`;
}
