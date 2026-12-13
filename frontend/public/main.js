const $ = (s) => document.querySelector(s);
const toggle = $('#toggle');
const menu = $('nav');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menu.classList.toggle('open', open);
}
toggle.onclick = () => setMenu(toggle.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', (e) => {
  if (!toggle.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('focusin', (e) => {
  if (!e.target.closest('header')) setMenu(false);
});
if ($('#about')) {
  const links = [...menu.querySelectorAll('a')];
  const sections = [...document.querySelectorAll('main > section')];
  const update = () => {
    const active = sections.filter((s) => s.getBoundingClientRect().top <= 145).at(-1);
    for (const link of links) {
      if (link.hash === '#' + active?.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
  $('.filters').hidden = false;
  const filters = [...document.querySelectorAll('[data-filter]')];
  function select(type) {
    for (const b of filters) b.setAttribute('aria-pressed', String(b.dataset.filter === type));
    for (const card of document.querySelectorAll('.case'))
      card.hidden = type !== '0' && card.dataset.type !== type;
  }
  for (const b of filters)
    b.onclick = () => {
      select(b.dataset.filter);
      history.replaceState({ type: b.dataset.filter }, '');
    };
  select(history.state?.type || '0');
  const copy = $('[data-copy]');
  let timer;
  copy.onclick = async () => {
    const label = $('[role=status]');
    try {
      await navigator.clipboard.writeText(copy.dataset.copy);
      label.textContent = 'Email copied';
    } catch {
      label.textContent = 'Select the email address to copy it.';
    }
    clearTimeout(timer);
    timer = setTimeout(() => (label.textContent = ''), 3000);
  };
}
// Activity is progressive enhancement. Source links above it always work.
const activity = $('#activity');
if (activity) {
  const { api, project } = activity.dataset;
  fetch(api + '/api/activity/' + project, { signal: AbortSignal.timeout(45000) })
    .then((r) => {
      if (r.ok) return r.json();
      throw Error();
    })
    .then(({ url, date, sha }) => {
      const dest = new URL(url);
      if (dest.origin !== 'https://github.com' || !dest.pathname.startsWith('/Shashank123-wq-tech/'))
        return;
      const a = document.createElement('a');
      a.href = dest.href;
      a.textContent = sha;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      const when = new Date(date).toLocaleDateString('en-GB', { dateStyle: 'medium' });
      activity.append('Latest commit on GitHub · ', a, ' · ', when);
      activity.hidden = false;
    })
    .catch(() => {});
}
