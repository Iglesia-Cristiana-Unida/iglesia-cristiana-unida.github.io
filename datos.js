// ===== PÁGINA DE ENLACES DE LA ICU: TODO LO QUE SE PUEDE CAMBIAR =====
// Para quitar un botón, borra su línea. Para agregar uno, copia una línea y cambia los textos.
const ICU = {
  titulo: ['Conéctate', 'con nosotros'],
  paises: 'Chile, Argentina y Brasil',
  lema: 'Un Señor, una fe, un bautismo',
  cita: 'Efesios 4:5',

  // Botones. icono: youtube, instagram, tiktok, facebook, whatsapp, llama, revista, radio, ofrenda, spotify, musica
  // hasta (opcional): después de esa fecha el botón desaparece solo.
  redes: [
    { icono: 'youtube', nombre: 'YouTube', detalle: 'Cultos en vivo, prédicas e himnos', enlace: 'https://www.youtube.com/@IglesiaCristianaUnida' },
    { icono: 'instagram', nombre: 'Instagram', detalle: '@iglesiacristianaunida', enlace: 'https://www.instagram.com/iglesiacristianaunida/' },
    { icono: 'tiktok', nombre: 'TikTok', detalle: '@iglesia.cristiana.unida', enlace: 'https://www.tiktok.com/@iglesia.cristiana.unida' },
    { icono: 'whatsapp', nombre: 'Peticiones de oración', detalle: 'WhatsApp +56 9 5647 0732', enlace: 'https://wa.me/56956470732' },
    { icono: 'ofrenda', nombre: 'Ofrendas y aportes', detalle: 'Datos para transferir', enlace: '#ofrendas' },
  ],
  mas: [
    { icono: 'llama', nombre: 'Asamblea General 2027', detalle: '14, 15 y 16 de enero', enlace: 'https://gamalielplagges.github.io/asamblea-general-icu/', hasta: '2027-01-17' },
    { icono: 'revista', nombre: 'Revista Unidos', detalle: 'Léela en tu celular', enlace: 'https://gamalielplagges.github.io/revista-unidos/' },
  ],

  // Sección del Grupo Redentor
  redentor: {
    titulo: 'Grupo Redentor',
    texto: 'Cuarteto vocal de alabanza a Dios',
    botones: [
      { icono: 'youtube', nombre: 'YouTube', detalle: '@grupo_redentor', enlace: 'https://www.youtube.com/@grupo_redentor' },
      { icono: 'instagram', nombre: 'Instagram', detalle: '@grupo_redentor', enlace: 'https://www.instagram.com/grupo_redentor/' },
      { icono: 'tiktok', nombre: 'TikTok', detalle: '@grupo_redentor', enlace: 'https://www.tiktok.com/@grupo_redentor' },
      { icono: 'spotify', nombre: 'Spotify', detalle: 'Escucha «Días de Elías»', enlace: 'https://open.spotify.com/track/3xihcD24dYy1Fxj87tOFG1' },
    ],
  },

  // Cuenta para ofrendas. «Copiar datos» copia estas líneas tal como están.
  ofrendas: {
    titular: 'Andrés Isaí Plagges Azócar', rut: '12.831.660-4',
    banco: 'BancoEstado', tipo: 'Cuenta corriente', cuenta: '39000013432',
    comprobante: 'https://wa.me/56956470732',
  },

  // Reuniones de cada semana, en hora de Chile. dia: 0 domingo, 1 lunes ... 6 sábado
  reuniones: [
    { dia: 1, hora: '19:00', nombre: 'Mujeres de Fe' },
    { dia: 4, hora: '20:00', nombre: 'Reunión General', envivo: true },
    { dia: 0, hora: '10:00', nombre: 'Escuela Dominical', envivo: true },
    { dia: 0, hora: '18:00', nombre: 'Reunión General', envivo: true },
  ],
  // Cultos especiales con transmisión. Ese día reemplazan a la reunión normal en el aviso de arriba.
  especiales: [
    { fecha: '2027-01-14', hora: '19:30', nombre: 'Asamblea: culto de apertura y Santa Cena' },
    { fecha: '2027-01-15', hora: '19:30', nombre: 'Asamblea: culto de Mujeres de Fe' },
    { fecha: '2027-01-16', hora: '18:30', nombre: 'Asamblea: culto de clausura y ordenación pastoral' },
  ],
  minutosEnVivo: 120, // tiempo que dice «Estamos en vivo» desde que empieza el culto
  enVivo: 'https://www.youtube.com/@IglesiaCristianaUnida/streams',

  contacto: '+56 9 5647 0732', // WhatsApp
};
