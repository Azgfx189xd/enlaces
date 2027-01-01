/* ─────────────────────────────────────────────────────────────
   AQUÍ SE CAMBIAN LOS ENLACES. Es lo único que hay que tocar.
   url:     a dónde lleva el botón
   texto:   la línea pequeña del botón
   visible: false = ese botón no aparece
   (index.html lleva los mismos enlaces escritos para quien abra la
   página sin JavaScript; si cambias uno aquí, cámbialo también allí.)
   ───────────────────────────────────────────────────────────── */
window.ENLACES = {
  discord:        { url: 'https://discord.gg/9z42xTJcpc', texto: 'Comunidad', visible: true },
  // Segundo Discord (servidor "Comunidad @angel_xnkwn"). Si se enciende, poner texto: 'Clan' en el de arriba.
  discord2:       { url: 'https://discord.gg/EYGtxCQK3y', texto: 'Comunidad', visible: false },
  whatsapp_grupo: { url: 'https://chat.whatsapp.com/FQokoeBhTMj3THl9n98tii', texto: 'Grupo', visible: true },
  tiktok:         { url: 'https://www.tiktok.com/@angel_xnkwn', texto: 'Principal', visible: true },
  whatsapp_canal: { url: 'https://whatsapp.com/channel/0029Vb91mSB5q08ctCAwgL3S', texto: 'Canal', visible: true },
  tiktok2:        { url: 'https://www.tiktok.com/@angel_xnkwn2', texto: 'Cuenta 2', visible: true },
  kick:           { url: 'https://kick.com/angel-xnkwn', texto: 'Directos', visible: true },
  instagram:      { url: 'https://www.instagram.com/angel_xnkws/', texto: 'Fotos', visible: true },
  roblox:         { url: 'https://www.roblox.com/users/7777467288/profile', texto: 'Mi perfil', visible: true }
};
window.AJUSTES = {
  usuario_roblox: 'angel_xnkwn',
  kick_en_vivo: 'angel-xnkwn',   // canal que se revisa para el aviso "En vivo"; '' lo apaga
  cambiar_avatar_seg: 11,        // cada cuánto cambia el avatar; 0 = solo al tocarlo
  // Canción: suena en la propia página con el audio oficial de Apple Music (30 segundos que se repiten sin corte).
  // vuelta: segundos entre los que se repite, a compás. volumen: de 0 a 1. audio vacío = sin música.
  cancion: {
    nombre: 'GLOW', autor: 'MXZI', apple: 1893142212, desde: 0, vuelta: [2.88, 23.6603], volumen: 0.7,
    audio: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c3/1a/8c/c31a8c24-f4d2-8fd7-c810-02e0994fbc85/mzaf_8082745145583636022.plus.aac.p.m4a',
    // La subida que suena antes del golpe: empieza en «desde», el golpe cae en «golpe» y en «une» sigue el audio de arriba
    previa: { deezer: 3958420431, desde: 0, golpe: 13.86, une: 28, desfase: 16.1485 },
    ficha: 'https://music.apple.com/co/album/glow-ultra-slowed/1893142014?i=1893142212'
  },
  // Notificaciones de directo (servicio propio en Cloudflare). Con esto vacío el botón no aparece.
  avisos: { url: 'https://avisos.angel-xnkwn.workers.dev' }
};
