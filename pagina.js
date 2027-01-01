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

  /* El nombre, letra a letra (quien usa lector de pantalla oye el nombre entero) */
  var h1 = $('#titulo');
  if (!calma.matches) { var nom = h1.textContent; h1.setAttribute('aria-label', nom); h1.textContent = ''; nom.split('').forEach(function (l, i) { var s = document.createElement('span'); s.textContent = l; s.setAttribute('aria-hidden', 'true'); s.style.setProperty('--i', i); h1.appendChild(s); }); }

  /* Canción: el reproductor de YouTube solo se carga al tocar el botón */
  var C = A.cancion || {}, bm = $('#musica'), tocador = $('#tocador'), yt, son = { va: false, t: 0, en: 0, pulso: 0, antes: 0 };
  function ahora() { return son.va ? son.t + (performance.now() - son.en) / 1000 : son.t; }
  function marca() { if (yt && yt.getCurrentTime) { son.t = yt.getCurrentTime() || 0; son.en = performance.now(); } }
  function estado(e) {
    son.va = e.data === 1; marca(); bm.classList.toggle('suena', son.va); bm.lastElementChild.textContent = son.va ? 'Pausar ' + C.nombre : 'Poner ' + C.nombre;
    if (e.data === 0) { yt.seekTo(C.desde || 0, true); yt.pauseVideo(); }
    if (!son.va) quieto();
  }
  function abreMusica() {
    tocador.hidden = false; bm.setAttribute('aria-expanded', 'true');
    if (yt && yt.playVideo) { if (son.va) yt.pauseVideo(); else yt.playVideo(); return; }
    if (yt) return; yt = {}; bm.lastElementChild.textContent = 'Cargando…';
    window.onYouTubeIframeAPIReady = function () {
      yt = new YT.Player('yt', { host: 'https://www.youtube-nocookie.com', width: '100%', height: '100%', videoId: C.id, playerVars: { autoplay: 1, playsinline: 1, rel: 0, start: Math.floor(C.desde || 0) },
        events: { onReady: function (e) { e.target.playVideo(); if (!son.va) bm.lastElementChild.textContent = 'Poner ' + C.nombre; }, onStateChange: estado, onError: fallo } });
    };
    var s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = fallo; document.head.appendChild(s);
  }
  function fallo() { tocador.hidden = true; yt = null; bm.lastElementChild.textContent = 'Abrir ' + C.nombre + ' en YouTube'; bm.onclick = function () { location.href = 'https://www.youtube.com/watch?v=' + C.id + '&t=' + Math.floor(C.desde || 0) + 's'; }; }
  if (C.id) { bm.hidden = false; bm.lastElementChild.textContent = 'Poner ' + C.nombre; bm.onclick = abreMusica; setInterval(function () { if (son.va) marca(); }, 2000); }
  var alas = $('.alas'), halo = $('.halo'), luz = $('.luz');
  function quieto() { [alas, halo, luz].forEach(function (x) { x.style.scale = ''; }); luz.style.opacity = ''; son.pulso = 0; }
  /* Las alas baten cada dos pulsos y el halo late con cada uno */
  function baila() {
    var t = ahora(), b = (t * (C.ppm || 120) / 60), uno = Math.exp(-4 * (b % 1)), dos = Math.exp(-2.2 * (b / 2 % 1)), fuerte = t >= C.golpe ? 1 : .45;
    son.pulso = uno * fuerte; alas.style.scale = 1 + .075 * dos * fuerte + ' ' + (1 + .035 * dos * fuerte); halo.style.scale = 1 + .05 * uno * fuerte; luz.style.scale = 1 + .22 * dos * fuerte;
    if (son.antes < C.golpe && t >= C.golpe && t - son.antes < 1) { destello(80); alas.animate([{ transform: 'translate(-50%, -69%) scale(.72, .86)' }, { transform: 'translate(-50%, -69%) scale(1.22)', offset: .3 }, { transform: 'translate(-50%, -69%)' }], { duration: 1100, easing: 'cubic-bezier(.23, 1, .32, 1)' }); }
    son.antes = t;
  }

  /* Notificación cuando hay directo */
  var V = A.avisos || {}, ba = $('#avisos'), pista = $('#pista'), ua = navigator.userAgent, suscrito = null;
  var iphone = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), instalada = navigator.standalone || window.matchMedia('(display-mode: standalone)').matches;
  function di(t) { pista.innerHTML = t; pista.hidden = false; }
  function pintaAviso(s) { suscrito = s; ba.classList.toggle('listo', !!s); ba.lastElementChild.textContent = s ? 'Avisos activados' : 'Avísame del directo'; }
  function manda(ruta, s) { return fetch(V.url + ruta, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ endpoint: s.endpoint }) }).then(function (r) { if (!r.ok) throw new Error(r.status); }); }
  function llave(t) { var b = atob(t.replace(/-/g, '+').replace(/_/g, '/')), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  if (/^https:/.test(V.url || '') && V.clave_publica) {
    ba.hidden = false; var puede = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
    if (puede) navigator.serviceWorker.register('sw.js').then(function (r) { return r.pushManager.getSubscription(); }).then(function (s) { pintaAviso(s && Notification.permission === 'granted' ? s : null); }).catch(function () { });
    ba.addEventListener('click', function () {
      if (!puede) {
        di(iphone && !instalada ? (/musical_ly|bytedance|tiktok|instagram|FBAN|FBAV/i.test(ua) ? 'Primero abre esta página en <b>Safari</b>. ' : '') + 'En iPhone toca <b>Compartir</b>, luego <b>Agregar a inicio</b>, y abre la página desde ese icono para activar los avisos.' : 'Este navegador no deja activar avisos. Abre la página en <b>Chrome</b> y vuelve a tocar el botón.'); return;
      }
      if (ba.disabled) return;
      if (suscrito) { ba.disabled = true; var v = suscrito; manda('/baja', v).catch(function () { }).then(function () { return v.unsubscribe(); }).then(function () { pintaAviso(null); di('Listo, ya no te llegarán avisos.'); }, function () { }).then(function () { ba.disabled = false; }); return; }
      Notification.requestPermission().then(function (p) {
        if (p !== 'granted') { di('Los avisos están bloqueados para esta página. Permítelos en los ajustes del navegador y vuelve a tocar el botón.'); return; }
        ba.disabled = true; ba.lastElementChild.textContent = 'Activando…'; var nuevo;
        return navigator.serviceWorker.ready.then(function (r) { return r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: llave(V.clave_publica) }); })
          .then(function (s) { nuevo = s; return manda('/alta', s); }).then(function () { pintaAviso(nuevo); destello(50); di('Te llegará una notificación cuando empiece el directo.'); })
          .catch(function () { if (nuevo) nuevo.unsubscribe(); pintaAviso(null); di('No se pudo activar. Revisa tu conexión y vuelve a tocar el botón.'); }).then(function () { ba.disabled = false; });
      });
    });
  }

  /* Alas grandes detrás del usuario: se abren según se baja */
  var portal = $('#portal'), aI = portal.children[0], aD = portal.children[1], portalVisto = false, pidePortal = 0;
  function abrePortal() {
    pidePortal = 0; var r = portal.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight * 1.02 - r.top) / (innerHeight * .62))); p = calma.matches ? 1 : 1 - Math.pow(1 - p, 2.2);
    var g = (1 - p) * 62, s = .62 + .38 * p; aI.style.transform = 'rotate(' + -g + 'deg) scale(' + s + ')'; aD.style.transform = 'rotate(' + g + 'deg) scale(' + s + ')';
  }
  function alBajar() { if (portalVisto && !pidePortal) pidePortal = requestAnimationFrame(abrePortal); }
  if (window.IntersectionObserver) new IntersectionObserver(function (l) { portalVisto = l[0].isIntersecting; alBajar(); }, { rootMargin: '40% 0px' }).observe($('.usuario')); else portalVisto = true;
  if (window.IntersectionObserver && !calma.matches) {
    var filas = new IntersectionObserver(function (l) { l.forEach(function (e, i) { if (!e.isIntersecting) return; filas.unobserve(e.target); setTimeout(function () { e.target.classList.remove('espera'); }, i * 80); }); }, { rootMargin: '0px 0px -12% 0px' });
    $$('.turnos li').forEach(function (li) { if (li.getBoundingClientRect().top > innerHeight) { li.classList.add('espera'); filas.observe(li); } });
  }
  window.addEventListener('scroll', alBajar, { passive: true }); window.addEventListener('resize', alBajar); abrePortal();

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
    if (!corre) return; corre = requestAnimationFrame(cuadro); if (son.va) baila(); var dt = Math.min(.05, (t - antes) / 1000 || 0); antes = t; cx.setTransform(D, 0, 0, D, 0, 0); cx.clearRect(0, 0, W, H);
    for (var i = 0; i < N.length; i++) {
      var p = N[i]; p.f += dt; p.y += p.vy * dt * (1 + son.pulso * 2.4); var x = p.x + Math.sin(p.f * .9) * (p.pl ? 26 : 8) + raton.x * p.z * 10, orilla = Math.min(1, p.y / 60, (H - p.y) / 160); if (p.pl ? p.y > H : p.y < 0) { nueva(p, true); continue; } if (orilla <= 0) continue;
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
