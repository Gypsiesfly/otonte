(async function () {
  const mount = document.getElementById('work-cards');
  if (!mount) return;
  const projects = await (await fetch('work-data.json')).json();
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
  const count = p => p.tabs.reduce((n, t) => n + t.items.length, 0);

  // Lay items out in a Figma-style canvas: frames side by side, wrapping into rows.
  function layout(items, rowW, gap, targetH) {
    let x = 0, y = 0, rowH = 0, out = [], lastSection = null;
    items.forEach(it => {
      const sec = it.section || null;
      if (sec !== lastSection && out.length) { x = 0; y += rowH + gap + 40; rowH = 0; }
      lastSection = sec;
      const s = Math.min(targetH / it.h, 1.6);
      const w = Math.round(it.w * s), h = Math.round(it.h * s);
      if (x && x + w > rowW) { x = 0; y += rowH + gap + 28; rowH = 0; }
      out.push({ it, x, y, w, h, r: it.radius ? Math.round(it.radius * s) : 0 });
      x += w + gap; rowH = Math.max(rowH, h);
    });
    return { frames: out, W: rowW, H: y + rowH };
  }
  function frameHTML(f, lazy) {
    return '<figure class="fr" style="left:' + f.x + 'px;top:' + f.y + 'px;width:' + f.w + 'px;height:' + f.h + 'px' + (f.r ? ';border-radius:' + f.r + 'px' : '') + '"><figcaption>' + esc(f.it.name) + '</figcaption><img src="' + esc(f.it.src) + '" alt="' + esc(f.it.name) + '"' + (f.r ? ' style="border-radius:' + f.r + 'px"' : '') + ' width="' + f.it.w + '" height="' + f.it.h + '"' + (lazy ? ' loading="lazy" decoding="async"' : '') + '></figure>';
  }

  // ---------- Cards ----------
  mount.innerHTML = '';
  projects.forEach((p, i) => {
    const all = p.tabs.flatMap(t => t.items);
    const preview = all.slice(0, 12);
    const L = layout(preview, 1600, 24, 260);
    const card = document.createElement('article');
    card.className = 'fcard';
    card.innerHTML = '<div class="fcard-head"><h3>' + esc(p.name) + '</h3><span>' + count(p) + (count(p) === 1 ? ' frame' : ' frames') + (p.tabs.length > 1 ? ' <b class=\"pg\">' + p.tabs.length + ' pages inside</b>' : '') + '</span></div>' +
      '<div class="fcard-canvas" role="button" tabindex="0" aria-label="Open ' + esc(p.name) + '"><div class="fcard-stage" style="width:' + L.W + 'px;height:' + L.H + 'px">' + L.frames.map(f => frameHTML(f, i > 1)).join('') + '</div>' +
      '<button class="max-btn" type="button" aria-label="Maximize ' + esc(p.name) + '">' + ICON + '</button></div>';
    const canvas = card.querySelector('.fcard-canvas');
    const open = () => openViewer(p);
    canvas.addEventListener('click', open);
    canvas.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    mount.appendChild(card);
  });

  // ---------- Viewer ----------
  let viewer, lastFocus;
  function openViewer(p) {
    lastFocus = document.activeElement;
    viewer = document.createElement('div');
    viewer.className = 'fv';
    viewer.setAttribute('role', 'dialog'); viewer.setAttribute('aria-modal', 'true'); viewer.setAttribute('aria-label', p.name);
    const tabsHTML = p.tabs.length > 1 ? p.tabs.map((t, i) => '<button class="fv-tab" role="tab" data-i="' + i + '">' + esc(t.name) + '<small>' + t.items.length + '</small></button>').join('') : '<button class="fv-tab on" role="tab">' + esc(p.tabs[0].name || p.name) + '</button>';
    viewer.innerHTML = '<div class="fv-bar"><div class="fv-title">' + esc(p.name) + '</div><div class="fv-tabs" role="tablist">' + tabsHTML + '</div><div class="fv-zoom"><button data-z="out" aria-label="Zoom out">−</button><span class="zv">100%</span><button data-z="in" aria-label="Zoom in">+</button><button data-z="fit">Fit</button></div><button class="fv-close" aria-label="Close">✕</button></div>' +
      '<div class="fv-nudge" aria-hidden="true"><span class="ar">↑</span> More pages here. Switch tabs to see them</div><div class="fv-main"><aside class="fv-layers"><div class="fv-lh">Layers</div><ul></ul></aside><div class="fv-vp"><div class="fv-world"></div><div class="fv-hint">Drag to pan · scroll or pinch to zoom · Esc to close</div></div></div>';
    document.body.appendChild(viewer);
    document.documentElement.style.overflow = 'hidden';
    const vp = viewer.querySelector('.fv-vp'), world = viewer.querySelector('.fv-world'), ul = viewer.querySelector('.fv-layers ul'), zv = viewer.querySelector('.zv');
    let tx = 0, ty = 0, sc = 1, size = { W: 1, H: 1 };
    const apply = () => { world.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + sc + ')'; zv.textContent = Math.round(sc * 100) + '%'; };
    const fit = () => {
      const r = vp.getBoundingClientRect();
      sc = Math.min((r.width - 80) / size.W, (r.height - 80) / size.H, 1);
      tx = (r.width - size.W * sc) / 2; ty = Math.max(40, (r.height - size.H * sc) / 2); apply();
    };
    const zoomAt = (f, cx, cy) => {
      const ns = Math.min(4, Math.max(0.05, sc * f));
      tx = cx - (cx - tx) * (ns / sc); ty = cy - (cy - ty) * (ns / sc); sc = ns; apply();
    };
    function show(i) {
      const t = p.tabs[i];
      viewer.querySelectorAll('.fv-tab').forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-selected', k === i); });
      const L = layout(t.items, Math.max(1400, Math.min(2600, Math.sqrt(t.items.length) * 700)), 56, 560);
      size = L;
      // section labels
      let secs = '', seen = {};
      L.frames.forEach(f => { const s = f.it.section; if (s && !seen[s]) { seen[s] = 1; secs += '<div class="fv-sec" style="left:' + f.x + 'px;top:' + (f.y - 58) + 'px">' + esc(s) + '</div>'; } });
      world.style.width = L.W + 'px'; world.style.height = L.H + 'px';
      world.innerHTML = secs + L.frames.map(f => frameHTML(f, true)).join('');
      ul.innerHTML = L.frames.map((f, k) => '<li><button data-k="' + k + '"><span class="ic"></span>' + esc(f.it.name) + '</button></li>').join('');
      ul.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        const f = L.frames[+b.dataset.k], r = vp.getBoundingClientRect();
        sc = Math.min((r.width - 120) / f.w, (r.height - 120) / f.h, 2);
        tx = r.width / 2 - (f.x + f.w / 2) * sc; ty = r.height / 2 - (f.y + f.h / 2) * sc; apply();
      }));
      fit();
    }
    const nudge = viewer.querySelector('.fv-nudge');
    if (p.tabs.length < 2) nudge.remove(); else viewer.querySelectorAll('.fv-tab')[0].classList.add('seen');
    viewer.querySelectorAll('.fv-tab').forEach((b, k) => b.addEventListener('click', () => { if (p.tabs.length > 1) { show(k); b.classList.add('seen'); nudge.classList.add('gone'); } }));
    viewer.querySelectorAll('[data-z]').forEach(b => b.addEventListener('click', () => {
      const r = vp.getBoundingClientRect(), z = b.dataset.z;
      if (z === 'fit') fit(); else zoomAt(z === 'in' ? 1.25 : 0.8, r.width / 2, r.height / 2);
    }));
    vp.addEventListener('wheel', e => {
      e.preventDefault();
      const r = vp.getBoundingClientRect();
      if (e.ctrlKey || e.metaKey) zoomAt(Math.exp(-e.deltaY * 0.01), e.clientX - r.left, e.clientY - r.top);
      else { tx -= e.deltaX; ty -= e.deltaY; apply(); }
    }, { passive: false });
    let drag = null;
    vp.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, tx, ty }; vp.setPointerCapture(e.pointerId); vp.classList.add('grab'); });
    vp.addEventListener('pointermove', e => { if (!drag) return; tx = drag.tx + e.clientX - drag.x; ty = drag.ty + e.clientY - drag.y; apply(); });
    const end = () => { drag = null; vp.classList.remove('grab'); };
    vp.addEventListener('pointerup', end); vp.addEventListener('pointercancel', end);
    const close = () => { viewer.remove(); viewer = null; document.documentElement.style.overflow = ''; document.removeEventListener('keydown', onKey); window.removeEventListener('resize', fit); lastFocus && lastFocus.focus && lastFocus.focus(); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey); window.addEventListener('resize', fit);
    viewer.querySelector('.fv-close').addEventListener('click', close);
    viewer.querySelector('.fv-close').focus();
    show(0);
  }
})();
