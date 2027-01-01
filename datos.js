// ===== PÁGINA DE ENLACES DE LA ICU: TODO LO QUE SE PUEDE CAMBIAR =====
// Para quitar un botón, borra su línea. Para agregar uno, copia una línea y cambia los textos.
const ICU = {
  titulo: ['Bienvenido', 'a la casa de Dios'],
  paises: 'Chile, Argentina y Brasil',
  lema: 'Un Señor, una fe, un bautismo',
  cita: 'Efesios 4:5',

  // Botones. icono: youtube, instagram, tiktok, facebook, whatsapp, llama, revista, radio, ofrenda, spotify, musica
  // hasta (opcional): después de esa fecha el botón desaparece solo.
  redes: [
    { icono: 'youtube', nombre: 'YouTube', detalle: 'Cultos en vivo, prédicas e himnos', enlace: 'https://www.youtube.com/@IglesiaCristianaUnida' },
    { icono: 'instagram', nombre: 'Instagram', detalle: '@iglesiacristianaunida', enlace: 'https://www.instagram.com/iglesiacristianaunida/' },
    { icono: 'tiktok', nombre: 'TikTok', detalle: '@iglesia.cristiana.unida', enlace: 'https://www.tiktok.com/@iglesia.cristiana.unida' },
    { icono: 'whatsapp', nombre: 'Reuniones ICU', detalle: 'Recibe los enlaces por WhatsApp', enlace: 'https://chat.whatsapp.com/BrXdJy1jLdu8UIdoXruIOt' },
    { icono: 'whatsapp', nombre: 'Peticiones de oración', detalle: 'Queremos orar por ti', enlace: '#oracion' },
    { icono: 'ofrenda', nombre: 'Ofrendas y aportes', detalle: 'Datos para transferir', enlace: '#ofrendas' },
  ],
  mas: [
    { icono: 'llama', nombre: 'Asamblea General 2027', detalle: '14, 15 y 16 de enero', enlace: 'https://gamalielplagges.github.io/asamblea-general-icu/', hasta: '2027-01-17' },
    { icono: 'revista', nombre: 'Revista Unidos', detalle: 'Léela en tu celular', enlace: 'https://gamalielplagges.github.io/revista-unidos/' },
  ],

  // Próximas fechas importantes. Cada aviso se borra solo cuando pasa su día. Si no queda ninguno, la sección se oculta.
  fechas: {
    titulo: 'Próximas fechas',
    avisos: [
      { fecha: '2027-01-03', hora: '10:00', nombre: 'Escuela Dominical General', lugar: 'Desde ICU Michaihue' },
      { fecha: '2027-01-10', hora: '10:00', nombre: 'Escuela Dominical General', lugar: 'Desde ICU Monte Patria' },
      { fecha: '2027-01-14', hora: '19:30', nombre: 'Asamblea General: Apertura y Santa Cena', lugar: 'ICU Michaihue' },
      { fecha: '2027-01-15', hora: '19:30', nombre: 'Asamblea General: Mujeres de Fe', lugar: 'ICU Michaihue' },
      { fecha: '2027-01-16', hora: '18:30', nombre: 'Asamblea General: Clausura y Ordenación Ministerial', lugar: 'ICU Michaihue' },
    ],
  },

  // Dirección de la página: va en el texto que se comparte con el versículo del día
  direccion: 'https://iglesia-cristiana-unida.github.io/',

  // «¿Necesitas oración?». mensaje: lo que aparece ya escrito en WhatsApp
  oracion: {
    titulo: '¿Necesitas oración?',
    versiculo: 'Echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros.', cita: '1 Pedro 5:7',
    texto: 'Escríbenos tu petición y oraremos por ti.',
    boton: 'Pedir oración por WhatsApp', mensaje: 'Hola, quisiera pedir oración por: ',
  },

  // «Conoce a Jesús»: el evangelio en cuatro pasos, según los Artículos de Fe 1, 2, 3, 7, 9 y 20
  jesus: {
    titulo: 'Conoce a Jesús',
    pasos: [
      { nombre: 'Dios te ama', versiculo: 'Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.', cita: 'Juan 3:16' },
      { nombre: 'El pecado nos apartó de Dios', versiculo: 'Por cuanto todos pecaron, y están destituidos de la gloria de Dios.', cita: 'Romanos 3:23' },
      { nombre: 'Cristo murió y resucitó por ti', versiculo: 'Cristo murió por nuestros pecados, conforme a las Escrituras; y que fue sepultado, y que resucitó al tercer día, conforme a las Escrituras.', cita: '1 Corintios 15:3-4' },
      { nombre: 'La salvación es por gracia, por la fe', versiculo: 'Porque por gracia sois salvos por medio de la fe; y esto no de vosotros, pues es don de Dios; no por obras, para que nadie se gloríe.', cita: 'Efesios 2:8-9' },
    ],
    boton: 'Quiero conocer más de Jesús', mensaje: 'Hola, quiero conocer más de Jesús.',
  },

  // «Lo que creemos»: frases textuales de los Artículos de Fe del Estatuto de la ICU (Título Cuarto).
  // No cambiar las palabras: es la confesión oficial de la iglesia.
  creemos: {
    titulo: 'Lo que creemos',
    texto: 'Somos una iglesia cristiana evangélica, de tradición pentecostal y origen metodista, heredera del avivamiento de 1909 en Chile.',
    puntos: [
      { nombre: 'La Biblia', texto: 'Las Sagradas Escrituras contienen todas las cosas necesarias para la salvación.' },
      { nombre: 'Un solo Dios', texto: 'Hay un solo Dios, vivo y verdadero, eterno […]. Y en la unidad de esta Deidad, hay tres personas, de una misma substancia, poder y eternidad: el Padre, el Hijo y el Espíritu Santo.' },
      { nombre: 'Jesucristo', texto: 'Un solo Cristo, verdadero Dios y verdadero hombre, que realmente padeció, fue crucificado, muerto y sepultado […]. Cristo verdaderamente resucitó de entre los muertos.' },
      { nombre: 'La salvación', texto: 'Se nos tiene por justos delante de Dios, sólo por los méritos de Nuestro Señor y el Salvador Jesucristo —por la fe, y no por nuestras propias obras o merecimientos.' },
      { nombre: 'El Espíritu Santo', texto: 'El Señor puede conceder a sus hijos una experiencia consciente y especial de la plenitud y poder del Espíritu Santo, destinada a fortalecer la fe, renovar el gozo espiritual y capacitar para el testimonio y el servicio cristiano.' },
      { nombre: 'Los dones espirituales', texto: 'El Espíritu Santo distribuye dones espirituales a los creyentes para la edificación de la Iglesia y el cumplimiento de su misión.' },
      { nombre: 'La vida en santidad', texto: 'La gracia de Dios no solo justifica al creyente, sino que lo llama a una vida de santidad creciente.' },
      { nombre: 'El Bautismo y la Santa Cena', texto: 'Los sacramentos instituidos por Cristo nuestro Señor, en el Evangelio, son dos: a saber, el Bautismo y la Cena del Señor.' },
      { nombre: 'La esperanza cristiana', texto: 'Creemos en la segunda venida personal y visible de nuestro Señor Jesucristo, en la resurrección de los muertos y en el juicio final.' },
    ],
  },

  // «Dónde estamos». bandera: cl, ar o br
  donde: {
    titulo: 'Dónde estamos',
    paises: [
      { nombre: 'Chile', bandera: 'cl', lugares: ['Las Compañías', 'Monte Patria', 'Salamanca', 'San Miguel', 'Isla de Maipo', 'Paine', 'San Carlos', 'Tomé', 'San Pedro de la Paz', 'Cárcel Biobío', 'Pucón', 'Villarrica'] },
      { nombre: 'Argentina', bandera: 'ar', lugares: ['Mendoza', 'Cipolletti'] },
      { nombre: 'Brasil', bandera: 'br', lugares: ['Atibaia'] },
    ],
    // Invitación a abrir una obra nueva
    obra: {
      titulo: '¿Quieres una obra en tu ciudad?',
      texto: 'También estamos en muchas otras ciudades y pueblos, y vamos donde se pida abrir una obra. Contáctanos por teléfono o por correo.',
      boton: 'Escribir por WhatsApp', mensaje: 'Hola, quisiera pedir que se abra una obra de la ICU en mi ciudad: ',
      correo: 'secretariageneral.icu@gmail.com',
    },
  },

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
    { dia: 3, hora: '20:00', nombre: 'Estudio Bíblico Semanal' },
    { dia: 4, hora: '20:00', nombre: 'Reunión General', envivo: true },
    { dia: 5, hora: '23:00', nombre: 'Oración de toda la ICU, hasta las 24:00' },
    { dia: 0, hora: '10:00', nombre: 'Escuela Dominical', envivo: true },
    { dia: 0, hora: '18:00', nombre: 'Reunión General', envivo: true },
  ],
  // Grupo de WhatsApp donde se envían los enlaces de las reuniones
  grupo: { boton: 'Unirme al grupo Reuniones ICU', enlace: 'https://chat.whatsapp.com/BrXdJy1jLdu8UIdoXruIOt' },
  // Cultos especiales con transmisión. Ese día reemplazan a la reunión normal en el aviso de arriba.
  especiales: [
    { fecha: '2027-01-14', hora: '19:30', nombre: 'Asamblea: culto de apertura y Santa Cena' },
    { fecha: '2027-01-15', hora: '19:30', nombre: 'Asamblea: culto de Mujeres de Fe' },
    { fecha: '2027-01-16', hora: '18:30', nombre: 'Asamblea: culto de clausura y ordenación ministerial' },
  ],
  minutosEnVivo: 120, // tiempo que dice «Estamos en vivo» desde que empieza el culto
  enVivo: 'https://www.youtube.com/@IglesiaCristianaUnida/streams',

  contacto: '+56 9 5647 0732', // WhatsApp
};
