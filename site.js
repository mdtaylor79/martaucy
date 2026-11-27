{
  // Footer year
  for (const y of document.querySelectorAll('[data-year]')) y.textContent = String(new Date().getFullYear());

  // Work page filters
  const fbtns = document.querySelectorAll('.filters button');
  const pieces = document.querySelectorAll('.pc[data-cat]');
  const count = document.querySelector('.count');
  const labels = { all: 'all', branding: 'identity', web: 'web', print: 'large format', apparel: 'apparel', promo: 'promo' };
  const apply = (cat) => {
    let n = 0;
    fbtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === cat)));
    pieces.forEach((p) => {
      const show = cat === 'all' || p.dataset.cat.split(' ').includes(cat);
      p.hidden = !show;
      if (show) n++;
    });
    if (count) count.textContent = cat === 'all' ? `Showing all ${n} pieces` : `Showing ${n} ${labels[cat]} piece${n === 1 ? '' : 's'}`;
  };
  fbtns.forEach((b) => b.addEventListener('click', () => {
    apply(b.dataset.f);
    try { localStorage.setItem('md-work-filter', b.dataset.f); } catch (e) {}
  }));
  if (fbtns.length) {
    let saved = 'all';
    try { saved = localStorage.getItem('md-work-filter') || 'all'; } catch (e) {}
    apply(saved);
  }

  // Contact page: preselect the job from the link (contact.html#web) and handle the form
  const form = document.getElementById('quote');
  if (form) {
    const want = location.hash.replace('#', '');
    const pick = want && form.querySelector(`input[name="job"][value="${CSS.escape(want)}"]`);
    if (pick) pick.checked = true;

    const msg = form.querySelector('.msg');
    const show = (t) => { msg.hidden = false; msg.textContent = t; };
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      // Set data-endpoint on the form to a form service (Formspree, Netlify Forms, Basin) to receive submissions.
      const endpoint = form.dataset.endpoint;
      if (!endpoint) {
        show('The online form is not connected yet. Please call (972) 292-8016 or email mdtaylor@martaucydesigns.biz and you will hear back within one business day.');
        return;
      }
      show('Sending your job ticket…');
      try {
        const r = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error('bad status');
        form.reset();
        show('Job ticket received. Marcus will reply within one business day.');
      } catch (e) {
        show('The form could not be sent. Please call (972) 292-8016 or email mdtaylor@martaucydesigns.biz.');
      }
    });
  }
}
