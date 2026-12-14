// Mustaka site: hero typing, footer tile pop, shared by every page
  // phones: draw each hub diagram as a tidy flow (root, spine, branches, children as chips) from its own spec
  (() => {
    const css = document.querySelector('link[href*="site.css"]');
    const base = css ? new URL('icons/', css.href).href : 'assets/icons/';
    const icon = (id) => id ? `<img src="${base}${id.replace(':', '-')}.svg" alt="">` : '';
    const esc = (t) => String(t).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
    document.querySelectorAll('.dg[data-diagram]').forEach((dg) => {
      let spec; try { spec = JSON.parse(dg.getAttribute('data-diagram')); } catch (e) { return; }
      if (!spec || spec.layout !== 'hub' || !spec.center || !spec.spokes) return;
      const frame = dg.closest('.frame') || dg;
      const kids = (s) => s.children && s.children.length
        ? `<ul class="mflow__kids">${s.children.map((c) => `<li>${icon(c.icon)}${esc(c.label)}</li>`).join('')}</ul>` : '';
      const list = `<ul class="mflow__list">${spec.spokes.map((s) => `<li class="mflow__br"><span class="mflow__node">${icon(s.icon)}${esc(s.label)}</span>${kids(s)}</li>`).join('')}</ul>`;
      const el = document.createElement('div');
      el.className = 'mflow'; el.setAttribute('role', 'img'); el.setAttribute('aria-label', spec.alt || '');
      el.innerHTML = `<span class="mflow__root">${icon(spec.center.icon)}${esc(spec.center.label)}</span>${list}`;
      // preset and sector pages: the flow replaces the hub inside its frame at every width; the home page keeps its hub above a phone
      if (frame.classList.contains('preset-frame')) frame.append(el); else frame.after(el);
    });
  })();

  // the hero line types once, letter by letter, after the mark pops; the text is in the page from the start
  (() => {
    const type = document.querySelector('.hero--stage .type');
    if (!type || !document.documentElement.classList.contains('hero-anim')) return;
    const chars = [];
    type.querySelectorAll('[data-type]').forEach((line) => {
      const text = line.textContent; line.textContent = '';
      for (const c of text) { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c; line.append(s); chars.push(s); }
    });
    type.setAttribute('data-typing', '');
    let i = 0;
    setTimeout(function tick() {
      if (i) chars[i - 1].classList.remove('is-cur');
      if (i >= chars.length) return;
      chars[i].classList.add('is-on', 'is-cur'); i++;
      setTimeout(tick, chars[i - 1].textContent === ' ' ? 20 : 38);
    }, 1150);
  })();


  // [data-pop] boxes: their children pop in one by one the first time each box comes into view
  (() => {
    if (!document.documentElement.classList.contains('hero-anim')) return;
    const order = [4, 0, 7, 2, 9, 5, 1, 8, 3, 6];
    document.querySelectorAll('[data-pop]').forEach((box) => {
      [...box.children].forEach((t, i) => t.style.setProperty('--d', (order[i] ?? i) * 70 + 'ms'));
      const io = new IntersectionObserver((es) => {
        if (es.some((e) => e.isIntersecting)) { box.classList.add('is-in'); io.disconnect(); }
      }, { rootMargin: '0px 0px -25% 0px' });   // by position, not ratio: a marquee row is far wider than the screen
      io.observe(box);
    });
  })();

  // catalogue status filter: all, available, planned; empty groups hide
  document.querySelectorAll('[data-filter-for]').forEach((seg) => {
    const scope = document.querySelector(seg.dataset.filterFor);
    seg.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-filter]');
      if (!b || !scope) return;
      seg.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const f = b.dataset.filter;
      scope.querySelectorAll('.frows li').forEach((li) => { li.hidden = f !== 'all' && li.dataset.status !== f; });
      scope.querySelectorAll('.fgroup').forEach((g) => { g.hidden = !g.querySelector('.frows li:not([hidden])'); });
    });
  });

  // on-scroll reveal for every page: blocks below the hero come in once as they enter the screen
  (() => {
    if (!document.documentElement.classList.contains('hero-anim') || !('IntersectionObserver' in window)) return;
    const groups = [
      // [selector, stagger in ms] ; children of one parent share a stagger
      ['main > section:not(.hero) :is(.center-head, .section-head) > *', 70],
      ['.probs > li', 90], ['#cara-kerja .card', 90], ['.cmp > [role="row"]', 35],
      ['#akses .grid > *', 120], ['#preset .grid > *', 100], ['.plans > .plan', 110],
      ['.faq-side > *', 70], ['.acc > .acc__item', 45], ['.page-hero__card .center-head > *', 70],
      ['.cat-bar', 0], ['.fgroup', 0], ['.split-pair > *', 120], ['.steps3 > li', 100],
      ['.claims > li', 70], ['#operasional .grid > *', 120], ['.pipe > li', 60],
      ['.board-top > *', 120], ['.closing__links', 0], ['.preset-side > *', 70], ['.sector-side > *', 60],
      ['.sector-list > li', 70], ['.others > .other', 90], ['.mflow__br', 70], ['.mflow', 0],
    ];
    const scaled = ['.demo', '.int-board', '.frame--dots', '.pipe-card', '.preset-frame'];
    window.addEventListener('beforeprint', () => document.querySelectorAll('.rv').forEach((e) => e.classList.add('rv--in')));
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('rv--in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    const tag = (el, delay) => {
      if (el.classList.contains('rv') || el.closest('.hero')) return;
      el.classList.add('rv'); el.style.setProperty('--rd', delay + 'ms'); io.observe(el);
    };
    groups.forEach(([sel, step]) => {
      const byParent = new Map();
      document.querySelectorAll(sel).forEach((el) => {
        const k = byParent.get(el.parentNode) || 0; byParent.set(el.parentNode, k + 1); tag(el, Math.min(k * step, 600));
      });
    });
    scaled.forEach((sel) => document.querySelectorAll(sel).forEach((el) => { el.classList.add('rv--scale'); tag(el, 80); }));
  })();
