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
  // Canción del botón: suena con el reproductor oficial de YouTube. id vacío = sin botón.
  // desde: segundo en que empieza. golpe: segundo del golpe fuerte (ahí se abren las alas). ppm: pulso.
  cancion: { id: 'TS9vKpVqjsc', nombre: 'GLOW', desde: 24, golpe: 27.7, ppm: 138.6 },
  // Notificaciones de directo (servicio propio en Cloudflare). Con esto vacío el botón no aparece.
  avisos: { url: '', clave_publica: '' }
};
