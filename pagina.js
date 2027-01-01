(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var E = window.ENLACES || {}, A = window.AJUSTES || {};
  var calma = window.matchMedia('(prefers-reduced-motion: reduce)'), fino = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var raton = { x: 0, y: 0 };

  /* Enlaces: manda enlaces.js */
  var lista = $('.enlaces ul');
  Object.keys(E).forEach(function (k) {
    var a = $('[data-enlace="' + k + '"]'), e = E[k], ve = e.visible !== false && /^https:\/\//.test(e.url || '');
    if (!a && ve && /\d$/.test(k)) {   // una segunda cuenta que no está en index.html: copia el botón de la primera
      var base = $('[data-enlace="' + k.replace(/\d$/, '') + '"]'); if (!base) return;
      var li = base.parentNode.cloneNode(true); a = li.firstElementChild; a.setAttribute('data-enlace', k); lista.insertBefore(li, base.parentNode.nextSibling);
    }
    if (!a) return;
    if (!ve) { lista.removeChild(a.parentNode); return; }
    a.href = e.url; if (e.texto) a.querySelector('small').textContent = e.texto;
  });
  [].forEach.call(lista.children, function (li, i) { li.style.setProperty('--f', i >> 1); });
  if (A.usuario_roblox) $('#nombre').textContent = A.usuario_roblox;

  /* Navegador de dentro de TikTok o Instagram: a veces no deja abrir otras apps */
  if (/musical_ly|bytedance|tiktok|instagram|FBAN|FBAV/i.test(navigator.userAgent)) $('#ayuda').hidden = false;

  /* Copiar, con plan B para navegadores que no dejan usar el portapapeles */
  function copia(t) {
    var viejo = function () {
      var c = document.createElement('textarea'); c.value = t; c.setAttribute('readonly', ''); c.style.cssText = 'position:fixed;top:0;opacity:0;font-size:16px'; document.body.appendChild(c);
      c.select(); c.setSelectionRange(0, t.length); var ok = false; try { ok = document.execCommand('copy'); } catch (e) { } c.remove(); return ok;
    };
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t).then(function () { return true; }, viejo);
    return Promise.resolve(viejo());
  }
  function avisa(b, t, antes) { b.textContent = t; clearTimeout(b._t); b._t = setTimeout(function () { b.textContent = antes; }, 2600); }
  var bc = $('#copiar'), tx = bc.firstElementChild; bc.hidden = false;
  bc.addEventListener('click', function () {
    copia($('#nombre').textContent).then(function (ok) {
      if (!ok) { var r = document.createRange(); r.selectNodeContents($('#nombre')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }
      avisa(tx, ok ? 'Copiado. Pégalo en Roblox' : 'Mantén pulsado el nombre para copiarlo', 'Copiar usuario');
    });
  });
  var bs = $('#compartir'); bs.hidden = false;
  bs.addEventListener('click', function () {
    var u = location.href.split(/[?#]/)[0];
    if (navigator.share) navigator.share({ title: 'angel_xnkwn', url: u }).catch(function () { });
    else copia(u).then(function (ok) { avisa(bs, ok ? 'Enlace copiado' : u, 'Compartir esta página'); });
  });

  /* Los avatares que se turnan; los que no son el primero se cargan después */
  var P = $$('.pj'), cual = 0, listo = false, girando = false, reloj;
  function carga(p) {
    return Promise.all([].map.call(p.querySelectorAll('img[data-src]'), function (i) {
      return new Promise(function (si, no) { i.onload = si; i.onerror = no; i.src = i.getAttribute('data-src'); i.removeAttribute('data-src'); });
    }));
  }
  function cambia() {
    if (!listo || girando) return; var a = P[cual], b = P[cual = (cual + 1) % P.length]; agenda();
    if (calma.matches) { a.classList.remove('activo'); b.classList.add('activo'); return; }
    girando = true; a.classList.add('sale'); destello(40);
    setTimeout(function () { a.classList.remove('activo', 'sale'); b.classList.add('activo', 'entra'); setTimeout(function () { b.classList.remove('entra'); girando = false; }, 430); }, 260);
  }
  function agenda() { clearInterval(reloj); if (A.cambiar_avatar_seg > 0 && !calma.matches) reloj = setInterval(function () { if (!document.hidden && scrollY < 500) cambia(); }, A.cambiar_avatar_seg * 1000); }
  window.addEventListener('load', function () { Promise.all([].slice.call(P, 1).map(carga)).then(function () { listo = true; $('#cambia').hidden = false; agenda(); }, function () { }); });
  $('#cambia').addEventListener('click', cambia);

  /* ¿En vivo en Kick? Si Kick no responde, la página se queda igual */
  var lema = $('#lema'), lemaAntes = lema.textContent, kick = $('[data-enlace="kick"]'), kickAntes = kick && kick.querySelector('small').textContent, enVivo = false;
  function pinta(v) {
    if (v === enVivo) return; enVivo = v; kick.classList.toggle('vivo', v); kick.querySelector('small').textContent = v ? 'En vivo ahora' : kickAntes; lema.textContent = '';
    if (v) { var a = document.createElement('a'); a.href = kick.href; a.textContent = 'En vivo ahora en Kick'; lema.appendChild(a); } else lema.textContent = lemaAntes;
  }
  function mira() {
    if (document.hidden || !A.kick_en_vivo || !window.fetch || !kick) return;
    fetch('https://kick.com/api/v2/channels/' + encodeURIComponent(A.kick_en_vivo) + '/livestream', { credentials: 'omit', referrerPolicy: 'no-referrer' })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); }).then(function (d) { pinta(!!(d && d.data && d.data.id)); }).catch(function () { pinta(false); });
  }
  window.addEventListener('load', mira); setInterval(mira, 90000);

  /* Plumas y polvo de oro */
  var cv = $('#polvo'), cx = cv.getContext('2d'), W = 0, H = 0, D = 1, N = [], chispas = [], corre = 0, antes = 0, aLaVista = true, pluma, grano;
  function dibujos() {
    pluma = document.createElement('canvas'); pluma.width = 80; pluma.height = 30; var c = pluma.getContext('2d'), g = c.createLinearGradient(0, 0, 80, 0);
    g.addColorStop(0, 'rgba(150,158,178,.5)'); g.addColorStop(.5, 'rgba(240,238,230,.95)'); g.addColorStop(1, 'rgba(255,255,255,.9)'); c.fillStyle = g;
    c.beginPath(); c.moveTo(4, 17); c.bezierCurveTo(20, 2, 52, 0, 77, 12); c.bezierCurveTo(60, 27, 28, 30, 4, 17); c.fill();
    c.globalCompositeOperation = 'destination-out'; c.lineWidth = 1.2; [[30, 27, 38, 17], [50, 24, 55, 15], [42, 2, 50, 11]].forEach(function (l) { c.beginPath(); c.moveTo(l[0], l[1]); c.lineTo(l[2], l[3]); c.stroke(); });
    c.globalCompositeOperation = 'source-over'; c.strokeStyle = 'rgba(120,112,95,.7)'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, 18); c.quadraticCurveTo(38, 15, 74, 12); c.stroke();
    grano = document.createElement('canvas'); grano.width = grano.height = 24; c = grano.getContext('2d'); g = c.createRadialGradient(12, 12, 0, 12, 12, 12);
    g.addColorStop(0, 'rgba(255,244,205,1)'); g.addColorStop(.22, 'rgba(255,215,94,.85)'); g.addColorStop(1, 'rgba(255,190,70,0)'); c.fillStyle = g; c.fillRect(0, 0, 24, 24);
  }
  var az = function (a, b) { return a + Math.random() * (b - a); };
  function nueva(p, arriba) {
    p.x = az(0, W); p.y = arriba ? az(-60, -10) : az(0, H); p.f = az(0, 6.28); p.z = az(.45, 1);
    if (p.pl) { p.vy = az(14, 26) * p.z; p.w = az(20, 38) * p.z; p.r = az(0, 6.28); p.o = az(.35, .8) * p.z; } else { p.vy = -az(4, 14); p.w = az(3, 8) * p.z; p.o = az(.25, .8); if (arriba) p.y = H + 10; }
    return p;
  }
  function mide() {
    var w = cv.clientWidth, h = cv.clientHeight; if (!w || (w === W && Math.abs(h - H) < 90)) return;
    W = w; H = h; D = Math.min(window.devicePixelRatio || 1, 1.5); cv.width = W * D; cv.height = H * D; N = [];
    var ancho = W > 900; for (var i = 0; i < (ancho ? 16 : 8); i++) N.push(nueva({ pl: 1 })); for (i = 0; i < (ancho ? 46 : 22); i++) N.push(nueva({}));
  }
  function destello(n, x, y) {
    if (calma.matches || !W) return;
    if (x == null) { var r = $('#angel').getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + scrollY + r.height * .5; }
    for (var i = 0; i < n && chispas.length < 90; i++) { var a = az(0, 6.28), v = az(60, 260); chispas.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 50, t: 0, d: az(.5, 1), w: az(4, 10), pl: i % 7 === 0, r: a }); }
  }
  function cuadro(t) {
    if (!corre) return; corre = requestAnimationFrame(cuadro); var dt = Math.min(.05, (t - antes) / 1000 || 0); antes = t; cx.setTransform(D, 0, 0, D, 0, 0); cx.clearRect(0, 0, W, H);
    for (var i = 0; i < N.length; i++) {
      var p = N[i]; p.f += dt; p.y += p.vy * dt; var x = p.x + Math.sin(p.f * .9) * (p.pl ? 26 : 8) + raton.x * p.z * 10, orilla = Math.min(1, p.y / 60, (H - p.y) / 160); if (p.pl ? p.y > H : p.y < 0) { nueva(p, true); continue; } if (orilla <= 0) continue;
      cx.globalAlpha = p.o * orilla * (p.pl ? 1 : .65 + .35 * Math.sin(p.f * 2.4));
      if (p.pl) { cx.save(); cx.translate(x, p.y); cx.rotate(p.r + Math.sin(p.f * .9 + 1) * .7); cx.scale(1, .72 + .28 * Math.cos(p.f * .7)); cx.drawImage(pluma, -p.w / 2, -p.w * .19, p.w, p.w * .375); cx.restore(); } else cx.drawImage(grano, x - p.w / 2, p.y - p.w / 2, p.w, p.w);
    }
    for (i = chispas.length; i--;) {
      var c = chispas[i]; c.t += dt; if (c.t > c.d) { chispas.splice(i, 1); continue; } var k = 1 - dt * 2.6; c.vx *= k; c.vy = c.vy * k + 70 * dt; c.x += c.vx * dt; c.y += c.vy * dt; cx.globalAlpha = 1 - c.t / c.d;
      if (c.pl) { cx.save(); cx.translate(c.x, c.y); cx.rotate(c.r + c.t * 3); cx.drawImage(pluma, -13, -5, 26, 10); cx.restore(); } else cx.drawImage(grano, c.x - c.w / 2, c.y - c.w / 2, c.w, c.w);
    }
    cx.globalAlpha = 1;
  }
  function decide() {
    var va = !document.hidden && aLaVista && !calma.matches; document.body.classList.toggle('dormida', document.hidden);
    if (va && !corre) { antes = performance.now(); corre = requestAnimationFrame(cuadro); } else if (!va && corre) { cancelAnimationFrame(corre); corre = 0; }
  }
  if (cx) {
    dibujos(); mide(); window.addEventListener('resize', mide); document.addEventListener('visibilitychange', function () { decide(); if (!document.hidden) mira(); }); window.addEventListener('pageshow', decide);
    if (window.IntersectionObserver) new IntersectionObserver(function (l) { aLaVista = l[0].isIntersecting; decide(); }).observe(cv);
    if (calma.addEventListener) calma.addEventListener('change', decide); decide();
  }
  $$('.enlaces a, .copiar').forEach(function (a) { a.addEventListener('pointerdown', function (e) { destello(14, e.pageX, e.pageY); }, { passive: true }); });

  /* Solo con ratón: los botones se dejan atraer y el ángel mira hacia el cursor */
  if (fino && !calma.matches) {
    $$('.enlaces a').forEach(function (a) {
      a.addEventListener('pointermove', function (e) { var r = a.getBoundingClientRect(); a.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5) * 12 + 'px'); a.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5) * 10 + 'px'); });
      a.addEventListener('pointerleave', function () { a.style.removeProperty('--mx'); a.style.removeProperty('--my'); });
    });
    var capas = [[$('.alas'), 9], [$('.halo'), -14]], pide = 0;
    window.addEventListener('pointermove', function (e) {
      raton.x = e.clientX / innerWidth - .5; raton.y = e.clientY / innerHeight - .5; if (pide || scrollY > innerHeight) return;
      pide = requestAnimationFrame(function () { pide = 0; capas.forEach(function (c) { c[0].style.translate = raton.x * -c[1] + 'px ' + raton.y * -c[1] + 'px'; }); });
    }, { passive: true });
  }
})();
