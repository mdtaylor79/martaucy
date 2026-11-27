{
  // Mobile menu
  const menu = document.querySelector('.menu');
  const nav = document.getElementById('nav');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
    });
  }

  // Footer year
  for (const y of document.querySelectorAll('[data-year]')) y.textContent = String(new Date().getFullYear());

  // Reveal on scroll
  const rvs = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { threshold: 0.12 });
    rvs.forEach((el) => io.observe(el));
  } else rvs.forEach((el) => el.classList.add('in'));

  // Work filters
  const fbtns = document.querySelectorAll('.filters button');
  const pieces = document.querySelectorAll('.piece[data-cat]');
  const applyFilter = (cat) => {
    fbtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === cat)));
    pieces.forEach((p) => { p.hidden = !(cat === 'all' || p.dataset.cat.split(' ').includes(cat)); });
  };
  fbtns.forEach((b) => b.addEventListener('click', () => {
    applyFilter(b.dataset.f);
    try { localStorage.setItem('md-filter', b.dataset.f); } catch (e) {}
  }));
  if (fbtns.length) {
    let saved = 'all';
    try { saved = localStorage.getItem('md-filter') || 'all'; } catch (e) {}
    applyFilter(saved);
  }

  // Quote form: posts to a form service when data-endpoint is set (Formspree, Netlify, etc.)
  const form = document.getElementById('quote');
  if (form) {
    const msg = form.querySelector('.msg');
    const type = form.querySelector('#need');
    const want = new URLSearchParams(location.search).get('need') || location.hash.replace('#', '');
    if (type && want) for (const o of type.options) if (o.value === want) type.value = want;
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const endpoint = form.dataset.endpoint;
      msg.hidden = false;
      if (!endpoint) {
        msg.textContent = 'This form is not connected yet. Please call (832) 716-0335 or email mdtaylor@martaucydesigns.biz and we will reply within one business day.';
        return;
      }
      msg.textContent = 'Sending…';
      try {
        const r = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error();
        form.reset();
        msg.textContent = 'Thanks. Your request is in, and Marcus will reply within one business day.';
      } catch (e) {
        msg.textContent = 'Something went wrong sending the form. Please call (832) 716-0335 or email mdtaylor@martaucydesigns.biz.';
      }
    });
  }
}
