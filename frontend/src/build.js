import { mkdirSync, cpSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { projects, github, email, linkedin } from './projects.js';
import { art } from './art.js';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('..', import.meta.url)));

const api = process.env.PORTFOLIO_API_URL?.trim();
if (api && (!/^https?:\/\//.test(api) || new URL(api).origin !== api.replace(/\/$/, '')))
  throw Error('Use a plain API origin, e.g. https://example.onrender.com');
const write = (path, content) => writeFileSync('dist/' + path, content);
rmSync('dist', { recursive: true, force: true });
cpSync('public', 'dist', { recursive: true });
const icon = (name) =>
  readFileSync('src/icons/' + name + '.svg', 'utf8')
    .replace('<svg', '<svg aria-hidden="true"')
    .replace('stroke-width="2"', 'stroke-width="1.8"');
const newTab = 'target="_blank" rel="noopener noreferrer"';
const diag = icon('arrow-up-right');
const nav = ['About', 'Projects', 'Skills', 'Approach', 'Journey', 'Achievements'];
const logo =
  '<a class="brand" href="/#about"><img src="/mark.svg" width="33" height="33" alt="">Shashank Dixit</a>';
const social = `<div class="social"><a href="${github}" ${newTab} aria-label="GitHub">${icon('github')}</a><a href="${linkedin}" ${newTab} aria-label="LinkedIn">${icon('linkedin')}</a><a href="mailto:${email}" aria-label="Email Shashank">${icon('mail')}</a></div>`;
const tags = (items) => `<ul class="tags">${items.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const section = (id, title, content, aside = '') =>
  `<section class="block" id="${id}"><div class="wrap"><div class="heading"><h2>${title}</h2>${aside}</div>${content}</div></section>`;
const resume = '/Shashank-Dixit-Resume.pdf';
const pdfButton = `<a href="${resume}" ${newTab} class="btn secondary">${icon('file-text')} View résumé ${diag}</a>`;
function layout(title, description, content, project = false) {
  return `<!doctype html><html lang="en"><head>
 <meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${title} · Shashank Dixit</title><meta name="description" content="${description}">
 <meta name="theme-color" content="#ffffff"><meta property="og:title" content="${title} · Shashank Dixit"><meta property="og:description" content="${description}">
 <link rel="icon" href="/mark.svg"><link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
 <link rel="stylesheet" href="/style.css"><script src="/main.js" defer></script>${project ? '' : '<script src="/knot.js" defer></script>'}
 </head><body><a class="skip" href="#main">Skip to content</a>
 <header><div class="wrap bar">${logo}
 <nav id="main-nav" aria-label="Portfolio">${nav.map((n) => `<a href="/#${n.toLowerCase()}" ${n === (project ? 'Projects' : 'About') ? 'aria-current="location"' : ''}>${n}</a>`).join('')}</nav>
 <a href="/#contact" class="btn touch">Get in touch ${diag}</a>
 <button id="toggle" aria-label="Open navigation" aria-controls="main-nav" aria-expanded="false">${icon('menu')}${icon('x')}</button>
 </div></header>
 <main id="main">${content}</main>
 <footer><div class="wrap"><span>© 2026 Shashank Dixit</span><a href="#main">Back to top ${icon('arrow-up')}</a></div></footer></body></html>`;
}
const about = `<section id="about"><div class="wrap hero">
 <div class="intro"><div class="location">${icon('map-pin')} Gwalior, India</div>
 <h1>Shashank Dixit<span>.</span><em>AI Engineer</em></h1>
 <p>
  I’m <strong>Shashank Dixit</strong>, an Aspiring AI Engineer pursuing an
  M.S. in Data Science and Artificial Intelligence at
  <strong>IIIT Gwalior</strong>.
  My background in Mathematics, Statistics, and Computer Science
  provides a strong foundation for developing data-driven solutions.
</p>

<p>
  My technical interests span Machine Learning, Deep Learning,
  NLP, Generative AI, and Multi-Agent Systems.
  I build end-to-end AI applications, with a particular focus on
  retrieval-augmented generation, intelligent automation,
  and predictive modeling.
</p>

<p>
  My engineering approach is grounded in
  <strong>first-principles thinking</strong>, systematic experimentation,
  and rigorous evaluation.
  I’m particularly interested in translating emerging AI research
  into reliable, measurable, and scalable applications.
  I aspire to contribute to the development of intelligent systems
  that address complex challenges across industries.
</p>
 <div class="actions"><a class="btn primary" href="#projects">View projects ${icon('arrow-down')}</a><a class="btn secondary" href="${resume}" download>${icon('download')} Download résumé</a></div>
 ${social}</div>
 <div class="figure">
 <i></i><i></i><i></i><i></i>
 <canvas id="sculpture" tabindex="0" aria-label="Interactive trefoil point cloud. Drag or use arrow keys to rotate. Press Enter or double-click to reset.">A blue trefoil made of thousands of points.</canvas>
 <div class="hint">${icon('rotate-3d')} Drag to rotate</div>
 </div></div></section>`;
const route = (p) => '/projects/' + p.slug + '/';
const image = (p) => `<img class="illustration" width="600" height="300" alt="" src="/${p.slug}.svg">`;
const categories = ['All', 'Machine learning', 'Generative AI', 'NLP'];
const filters = `<div class="filters" role="group" aria-label="Filter projects" hidden>${categories.map((t, i) => `<button data-filter="${i}" aria-pressed="${i === 0}">${t}</button>`).join('')}</div>`;
const work = section(
  'projects',
  'Selected projects',
  `<div class="cards">${projects
    .map(
      (p, i) => `
 <a class="case" data-type="${[1, 2, 3, 2, 2, 1][i]}" href="${route(p)}">
 <div class="cover">${image(p)}</div><div class="summary"><div class="label">${p.category}</div>
 <h3>${p.name} ${diag}</h3><p>${p.intro}</p>${tags(p.stack.slice(0, 3))}</div></a>`,
    )
    .join('')}</div>`,
  filters,
);
const skills = [
  ['braces', 'Programming & foundations', 'Python • SQL • C++ • Data structures & algorithms'],
  [
    'brain-circuit',
    'Machine learning',
    'Machine learning • Deep learning • NLP • LightGBM • XGBoost • Transformers',
  ],
  ['network', 'Generative AI', 'LLMs • RAG • Agentic AI • Prompt engineering • LangChain • LangGraph'],
  ['layers', 'Frameworks & APIs', 'FastAPI • Streamlit • OpenAI API • Groq API • DeepEval'],
  ['database', 'Databases & search', 'PostgreSQL • SQLite • MongoDB • Milvus • Qdrant'],
  ['workflow', 'Tools & deployment', 'Git • GitHub • Docker • GitHub Actions • Hugging Face • Vercel'],
];
const toolkit = section(
  'skills',
  'Technical skills',
  `<div class="skills">${skills.map(([i, t, list]) => `<article>${icon(i)}<h3>${t}</h3>${tags(list.split(' • '))}</article>`).join('')}</div>`,
  pdfButton,
);
const flow = (steps) =>
  `<ol class="flow">${steps.map(([t, d], i) => `<li><span>0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>`;
const approach = section(
  'approach',
  'How I solve problems',
  `<p class="lead">I start with first principles. What decision will the system support, what can I observe, and what would prove my approach wrong?</p>
${flow([
  ['Define the decision', 'Name the user, the action they need to take and the cost of a wrong answer.'],
  [
    'Check the evidence',
    'Trace the data back to its source. Check what would actually be available at prediction time.',
  ],
  [
    'Build a baseline',
    'Start with a simple rule or model. Add a component only when it addresses a specific failure.',
  ],
  [
    'Test the change',
    'Compare against the baseline on the same cases. Look at errors by group and track what changes after release.',
  ],
])}
<div class="example"><div><h3>Why does a demand forecast miss Diwali?</h3><p>A festival moves on the calendar. I compared its demand with nearby weekdays and used past dips to adjust the forecast. Festival-day error fell from 12.2% to 2.9%.</p></div><a href="/projects/grid-sentinel/" class="inline">See Grid Sentinel ${icon('arrow-right')}</a></div>`,
);
const timeline = (title, rows) =>
  `<div class="timeline"><h3>${title}</h3><ol>${rows.map(([year, t, d, grade]) => `<li><small>${year}</small><h4>${t}</h4><p>${d}</p>${grade ? `<strong>${grade}</strong>` : ''}</li>`).join('')}</ol></div>`;
const journey = section(
  'journey',
  'My journey',
  `<div class="journey">${timeline('Learning journey', [
    [
      '2022 – 2025',
      'Mathematics, statistics & Python',
      'During my bachelor’s degree, I connected probability and statistics with programming. Python gave me a way to explore datasets and test the ideas I learned in class.',
    ],
    [
      '2025 – 2026',
      'Machine learning, deep learning & NLP',
      'I studied with my professors and followed lessons from Andrew Ng and CampusX. I applied these ideas to classification, entity extraction and sentiment analysis.',
    ],
    [
      '2026 – Present',
      'Generative AI & agentic systems',
      'I explored language models, retrieval and multi-agent workflows through Papeer, LocaleLive and my coding assistant. I now evaluate retrieval separately from generation.',
    ],
    [
      'November 2026',
      'Advanced RAG · CampusX',
      'I completed practical training in retrieval-augmented generation and LLM applications.',
    ],
  ])}${timeline('Academic background', [
    [
      '2025 – 2027 · In progress',
      'M.S. in Data Science & Artificial Intelligence',
      'ABV–Indian Institute of Information Technology and Management, Gwalior',
      'Current CGPA 7.26',
    ],
    [
      '2022 – 2025',
      'B.Sc. in Mathematics, Statistics & Computer Science',
      'Bundelkhand University, Jhansi, Uttar Pradesh',
      'CGPA 7.04',
    ],
    ['2020 – 2022', 'Class XII', 'Central Board of Secondary Education (CBSE)', '83.2%'],
    ['2018 – 2020', 'Class X', 'Central Board of Secondary Education (CBSE)', '79.16%'],
  ])}</div>`,
);
const awards = section(
  'achievements',
  'Achievements',
  `<div class="awards"><article>${icon('medal')}<div><small>2025</small><h3>IIT JAM · All India Rank 279</h3><p>Joint Admission Test for Masters</p></div></article>
 <article>${icon('trophy')}<div><small>2026</small><h3>Gwalior AI Summit · Third place</h3><p>My team presented a computer vision project in the Group Project Presentation Competition.</p></div></article></div>`,
);
const contact = `<section class="block" id="contact"><div class="wrap contact"><div><h2>Get in <em>touch</em></h2><p>I’d love to hear about AI engineering roles, research ideas or projects we could build together.</p></div>
 <div class="links"><div><a href="mailto:${email}">${icon('mail')}${email}</a><button aria-label="Copy email address" data-copy="${email}" title="Copy email">${icon('copy')}</button><span role="status"></span></div>
 <a href="${github}" ${newTab}>${icon('github')}GitHub ${diag}</a><a href="${linkedin}" ${newTab}>${icon('linkedin')}LinkedIn ${diag}</a></div></div></section>`;
write(
  'index.html',
  layout(
    'AI Engineer',
    'Shashank Dixit, AI engineer based in Gwalior. Explore my work in machine learning, language models, retrieval and forecasting.',
    about + work + toolkit + approach + journey + awards + contact,
  ),
);

projects.forEach((p, i) => {
  const next = projects[(i + 1) % projects.length],
    repo = github + '/' + p.repo;
  const code = p.sources
    .map(
      ([t, file]) =>
        `<a href="${repo}/blob/${p.revision}/${file}" ${newTab}>${icon('code-xml')}${t}${diag}</a>`,
    )
    .join('');
  const content = `<article class="detail wrap">
 <a href="/#projects" class="inline back">${icon('arrow-left')} All projects</a>
 <div class="overview"><div><div class="label">${p.category} &nbsp; / &nbsp; 2026</div><h1>${p.name}</h1><p>${p.intro}</p>
 <div class="actions"><a class="btn primary" href="${p.live}" ${newTab}>Live demo ${diag}</a><a class="btn secondary" href="${repo}" ${newTab}>${icon('github')} GitHub</a></div>
 </div>${image(p)}</div>${tags(p.stack)}
 <div class="story"><div><small>STAR case study</small><h2>${p.question}</h2></div>
 <dl>${p.star.map((s, i) => `<dt>${['Situation', 'Task', 'Action', 'Result'][i]}</dt><dd>${s}</dd>`).join('')}</dl></div>
 <div class="detail-block"><h2>System architecture</h2>${flow(p.flow)}
 <h3>First principles</h3><p>${p.lesson}</p></div>
 <div class="detail-block"><h2>Results &amp; limitations</h2><div class="metrics">${p.metrics.map(([val, t]) => `<div><strong>${val}</strong><span>${t}</span></div>`).join('')}</div><p>${p.note}</p></div>
 <div class="detail-block"><h2>Explore the code</h2><div class="links">${code}</div>
 ${api ? `<p id="activity" data-api="${new URL(api).origin}" data-project="${p.slug}" hidden></p>` : ''}</div>
 <a class="next" href="${route(next)}"><small>Next project</small><h2>${next.name} ${icon('arrow-right')}</h2></a></article>`;
  mkdirSync('dist/projects/' + p.slug, { recursive: true });
  write(p.slug + '.svg', art(i));
  write('projects/' + p.slug + '/index.html', layout(p.name, p.intro, content, true));
});
write(
  '404.html',
  layout(
    'Page unavailable',
    'Return to the portfolio.',
    '<div class="wrap missing"><h1>Page unavailable</h1><a class="inline" href="/#projects">Browse projects ' +
      diag +
      '</a></div>',
    true,
  ),
);
