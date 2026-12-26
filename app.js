/* ================================================================
   1) CONFIGURACIÓN — datos generales
   ================================================================ */
const CONFIG = {
  clave: '271224',                 // lo que sale del laberinto (números o palabra, sin espacios)
  ella: 'Yurelys',                 // como se le llama dentro del expediente
  inicio: '2024-12-27',            // fecha en que empezaron
  pistaRegalo: 'El objeto está oculto en el bulto de viaje del agente que te entregó este sobre.',
  misionFinal: 'Agente Yurelys, su misión final: bailar «Si tú no bailas conmigo» con el otro implicado.',
  cancion: '',                     // ruta a tu propio .mp3 (ej. "cancion.mp3"); vacío = sin audio
  mostrarClaveDeEjemplo: false     // ponlo en false antes de entregarle el QR
};

/* ================================================================
   2) EVIDENCIAS — en orden cronológico
   de: 'el' = tú (derecha) · 'ella' = ella (izquierda)
   Tipos: chat · quiz · quien · foto · nota
   Campos opcionales: intro (texto antes), nota (a mano, aparece al resolver), cita (mensaje respondido)
   ================================================================ */
const EVIDENCIAS = [
  { tipo: 'chat', titulo: 'El origen del caso', fecha: '28 dic 2024',
    intro: 'Primer contacto registrado. El sujeto responde a una historia de la agente.',
    mensajes: [
      { de: 'el',   texto: 'y esas bellas' },
      { de: 'el',   texto: 'ya no dan crédito a los camarógrafos' },
      { de: 'ella', cita: 'y esas bellas', texto: 'El fotógrafo sabe destacar bellezas parece' },
      { de: 'ella', cita: 'ya no dan crédito a los camarógrafos', texto: 'Yo pensaba que el camarógrafo se iba a desaparecer' },
      { de: 'el',   texto: 'Wao, tan bajo pensó de mi?' },
      { de: 'ella', texto: 'No que va corazón' },
      { de: 'ella', texto: 'Lo que pasa es que no le vi indicios de eso' },
      { de: 'ella', texto: 'Pero usted es de bien' },
      { de: 'el',   texto: 'No somos ordinarios querida yu' },
      { de: 'el',   texto: 'Ya no sé cuantas veces la he desmentido de mi' },
      { de: 'ella', cita: 'Ya no sé cuantas veces la he desmentido de mi', texto: 'Jajjajajajajjaajaja' },
      { de: 'ella', cita: 'No somos ordinarios querida yu', texto: 'Te creo' },
      { de: 'ella', texto: 'Por esta vez si' }
    ],
    nota: 'Sí, el camarógrafo era yo. Y no pensaba desaparecer.' },

  { tipo: 'quiz', titulo: 'La invitación', fecha: '28 dic 2024',
    intro: 'Ese mismo día, el sujeto hace su primera jugada.',
    mensajes: [
      { de: 'el',   texto: 'Quiere ir al concierto hoy? Tengo la boleta aquí todavía cualquier cosa' },
      { de: 'ella', texto: 'Yo pensaba que era relajando' },
      { de: 'ella', texto: 'Full?' }
    ],
    pregunta: '¿Con qué mensaje aceptaste?',
    opciones: ['Depende, ¿quién más va?', 'Yo no tengo problema en ir dos veces', 'Déjame pensarlo y te aviso'],
    correcta: 1,
    revela: { de: 'ella', texto: 'Yo no tengo problema en ir dos veces' } },

  { tipo: 'chat', titulo: 'La noche del concierto', fecha: 'Concierto de Aventura',
    intro: 'La agente llega sola al lugar. El sujeto la guía por mensajes desde su asiento.',
    mensajes: [
      { de: 'el',   texto: 'Desde que subas que veas las gradas, es a la misma de la izquierda', hora: '8:44 p. m.' },
      { de: 'el',   texto: 'La última fila de arriba', hora: '8:45 p. m.' },
      { de: 'ella', texto: 'Llegué hasta la entrada de b8', hora: '8:55 p. m.' },
      { de: 'ella', texto: 'Pero ya aquí en vdd no se para donde ir', hora: '8:55 p. m.' },
      { de: 'ella', texto: '📷 Foto del letrero «BLOQUE B9»', hora: '8:56 p. m.' }
    ],
    nota: 'Confieso: no te fui a buscar y te dejé llegar sola. Sigo cumpliendo esa condena.' },

  { tipo: 'chat', titulo: 'Descanse, joven', fecha: '29 dic 2024',
    intro: 'Horas después del concierto. Ninguno de los dos se había dormido.',
    mensajes: [
      { de: 'ella', texto: 'Descanse joven', hora: '4:49 a. m.' },
      { de: 'ella', texto: '📷 6 fotos de esa noche', hora: '4:50 a. m.' },
      { de: 'el',   cita: 'Descanse joven', texto: 'Igualmente belleza', hora: '4:54 a. m.' },
      { de: 'ella', texto: 'Ahora fue que me salió la foto', hora: '12:41 p. m.' },
      { de: 'ella', texto: 'Hmmmm son cosas extrañas', hora: '12:41 p. m.' }
    ],
    nota: 'De «joven» y «belleza» a lo que somos hoy.' },

  { tipo: 'quien', titulo: 'El primer «te quiero»', fecha: '23 ene 2025',
    frase: '«Te quiero»',
    correcta: 'el',
    remate: 'Fue él, a las 2:27 de la madrugada.',
    mensajes: [
      { de: 'el',   texto: 'Te quiero mi amor', hora: '2:27 a. m.' },
      { de: 'ella', texto: 'Yo a ti rey', hora: '6:29 a. m.' },
      { de: 'ella', texto: 'Y esa hora tan tarde 😀😀😀', hora: '6:29 a. m.' },
      { de: 'el',   texto: 'No me pude dormir de una vez', hora: '9:23 a. m.' },
      { de: 'el',   texto: 'Y me fui en senti', hora: '9:30 a. m.' }
    ] },

  { tipo: 'quiz', titulo: 'El primer «te amo»', fecha: '20 feb 2025',
    mensajes: [
      { de: 'ella', texto: 'Empiezo en 1 min', hora: '7:29 a. m.' },
      { de: 'el',   texto: 'Te amo mi amor', hora: '7:29 a. m.' }
    ],
    pregunta: '¿Qué fue lo primero que le respondiste?',
    opciones: ['Yo más, mi amor', '¿Y eso tan temprano?', 'Tan bello'],
    correcta: 2,
    revela: { de: 'ella', texto: 'Tan bello', hora: '7:30 a. m.' },
    despues: [
      { de: 'ella', texto: 'Te quiero pa', hora: '7:30 a. m.' },
      { de: 'ella', texto: 'Pásala bien hoy', hora: '7:30 a. m.' }
    ] },

  { tipo: 'chat', titulo: 'Diecisiete regalos', fecha: '6 mar 2025',
    intro: 'La agente reporta desde su salón de clases.',
    mensajes: [
      { de: 'ella', texto: 'Me dieron 17 regalos', hora: '2:15 p. m.' },
      { de: 'ella', texto: 'Amo', hora: '2:15 p. m.' },
      { de: 'ella', texto: 'La más feliz del mundo', hora: '2:15 p. m.' },
      { de: 'ella', texto: '📷 2 fotos con sus estudiantes', hora: '2:15 p. m.' }
    ],
    nota: 'La más feliz del mundo. Así quiero verte siempre.' },

  { tipo: 'quiz', titulo: 'La acusación', fecha: 'abr 2025',
    intro: 'Con kilómetros de por medio, el sujeto se pone poético. La agente sospecha.',
    mensajes: [
      { de: 'ella', texto: 'Y ya luego quiero volver contigo', hora: '10:45 p. m.' },
      { de: 'el',   texto: 'Te abrazaría infinitamente y te abrigara con lo que tuviese mi amor', hora: '10:49 p. m.' },
      { de: 'el',   texto: 'Es normal extrañarnos, sabemos que estamos lejísimo jajaja', hora: '10:52 p. m.' },
      { de: 'el',   texto: 'No me quiero imaginar cuando estés en el crucero que no puedas ni contactarme', hora: '10:53 p. m.' },
      { de: 'el',   texto: 'Nos va a dar una vaina', hora: '10:53 p. m.' },
      { de: 'ella', cita: 'Te abrazaría infinitamente y te abrigara con lo que tuviese mi amor', texto: 'Diab me derrito', hora: '11:11 p. m.' },
      { de: 'ella', texto: 'El es espléndido por chat', hora: '11:11 p. m.' }
    ],
    pregunta: '¿De qué lo acusaste después?',
    opciones: ['Yo toy a pensar que eso tú se lo copias a un poeta', 'Yo toy a pensar que es que tú busca en chat gpt', 'Yo toy a pensar que tú ensayas antes de escribirme'],
    correcta: 1,
    revela: { de: 'ella', texto: 'Yo toy a pensar que es que tú busca en chat gpt', hora: '11:11 p. m.' },
    nota: 'Para que conste en acta: todo eso salió de mí.' },

  { tipo: 'chat', titulo: 'Una joyita', fecha: '15 may 2025',
    mensajes: [
      { de: 'ella', texto: 'Me siento demasiado bien contigo, no lo cambiaría por nada en el mundo, gracias por ser mi lugar seguro, de paz, de mayor confianza, de sostenibilidad. Siempre velaré por cuidar lo nuestro para que perdure por mucho tiempo, lo que somos es una joyita y hay que valorarlo como tal 🥹❤️', hora: '10:54 p. m.' },
      { de: 'ella', texto: 'Just want It to say it', hora: '10:54 p. m.' },
      { de: 'el',   texto: 'Buen día mi corazón', hora: '5:39 a. m.' }
    ],
    nota: 'Lo de «joyita» lo dijiste tú primero. Yo solo lo guardé.' },

  { tipo: 'chat', titulo: 'Me estoy asustando', fecha: '8 sept 2025',
    mensajes: [
      { de: 'el',   texto: 'Estoy de camino a casa ya', hora: '9:25 p. m.' },
      { de: 'ella', texto: 'Eres la persona que más me ha hecho sentir amada en toda mi vida', hora: '9:45 p. m.' },
      { de: 'ella', texto: 'Espero que siempre te quedes con eso', hora: '9:45 p. m.' },
      { de: 'ella', texto: '🤍🤍', hora: '9:45 p. m.' },
      { de: 'el',   texto: 'Dios mio', hora: '9:51 p. m.' },
      { de: 'el',   texto: 'Me estoy asustando', hora: '9:51 p. m.' },
      { de: 'el',   texto: 'Estoy en casa ya', hora: '9:51 p. m.' }
    ],
    nota: 'Sí me asusté. Y sí, me quedé con eso.' },

  { tipo: 'chat', titulo: '«Hasta ahora»', fecha: '3 nov 2025',
    mensajes: [
      { de: 'el',   texto: 'Prefiero quedarme, cenar bien y ver la clase de abacus', hora: '7:38 p. m.' },
      { de: 'ella', texto: 'Eres el amor de mi vida ( hasta ahora ) y estoy segura de decir eso', hora: '7:38 p. m.' },
      { de: 'ella', texto: 'Me daba miedo admitirlo', hora: '7:38 p. m.' },
      { de: 'ella', texto: 'Pero estoy segura de eso', hora: '7:38 p. m.' },
      { de: 'ella', texto: 'Por lo menos de mis 22 años de vida', hora: '7:38 p. m.' },
      { de: 'ella', texto: 'Si lo eres', hora: '7:38 p. m.' },
      { de: 'ella', texto: 'Cada día te amo más', hora: '7:38 p. m.' },
      { de: 'ella', texto: 'En vez de neutralizarte', hora: '7:38 p. m.' },
      { de: 'ella', texto: 'Solo sube mas', hora: '7:38 p. m.' }
    ],
    nota: 'Solicito formalmente eliminar el «hasta ahora» del expediente.' },

  { tipo: 'foto', titulo: 'Fotografía clasificada', fecha: '27 dic 2025',
    foto: 'fotos/aniversario-1.jpg',
    extras: ['fotos/aniversario-2.jpg', 'fotos/aniversario-3.jpg', 'fotos/aniversario-4.jpg'],
    pregunta: '¿Qué estaban celebrando los implicados ese día?',
    opciones: ['El cumpleaños de ella', 'Su primer aniversario', 'La llegada del Año Nuevo'],
    correcta: 1,
    pie: 'Nuestro primer aniversario',
    nota: 'Un año de caso abierto, y ninguno quiso cerrarlo.' },

  { tipo: 'chat', titulo: 'Después de la tormenta', fecha: '17 mar 2026',
    intro: 'La mañana siguiente a una discusión. Ninguno de los dos soltó.',
    mensajes: [
      { de: 'el',   texto: 'Hi', hora: '10:38 a. m.' },
      { de: 'el',   texto: 'Es increible como dormir puede hacerte reflexionar, porque I was so mad at u last night, pero cuando me levanté me entró un rush of love por ti, yo hablándome a mi...ámala que ella está ahí y la tienes, aprovéchala que no cualquiera puede estar agradecido de estar en tu situación, así que siéntete agradecido y ama a esa niña', hora: '10:43 a. m.' },
      { de: 'el',   texto: 'She’s just being a girl, but she loves u back too deeply', hora: '10:44 a. m.' },
      { de: 'el',   texto: 'Me siento soften up', hora: '10:45 a. m.' },
      { de: 'ella', cita: 'Me siento soften up', texto: '🥹🥹🥹', hora: '10:45 a. m.' },
      { de: 'ella', texto: 'Que lindo mi amor', hora: '10:45 a. m.' },
      { de: 'ella', texto: 'Yo te amo y te lo dije antes de dormirte', hora: '10:46 a. m.' },
      { de: 'ella', texto: 'No quiero que nada nos separe', hora: '10:46 a. m.' },
      { de: 'ella', texto: 'Yo quiero estar para toda la vida contigo', hora: '10:46 a. m.' },
      { de: 'ella', texto: 'Yo me voy a quedar contigo no matter what', hora: '10:52 a. m.' },
      { de: 'ella', texto: 'Pero yo no te voy a dejar ir nunca dime o sea', hora: '10:52 a. m.' }
    ],
    nota: 'Ni las peleas pudieron cerrar este caso.' },

  { tipo: 'nota', titulo: 'Declaración del agente', fecha: '27 dic 2026',
    texto: 'Revisé cada mensaje de estos dos años buscando el momento exacto en que me enamoré de ti. No lo encontré, porque no fue uno solo. Fue un «y esas bellas», un «descanse joven», un «te quiero» a las 2:27 de la madrugada. Fueron todos.' }
];

/* ================================================================
   3) MOTOR — no hace falta tocar nada de aquí hacia abajo
   ================================================================ */
const $ = id => document.getElementById(id);
const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;
const N = EVIDENCIAS.length;
// paso: -1 = informe inicial, 0..N-1 = evidencias, N = cierre
let estado = { abierto: false, paso: -1, max: -1, resueltas: {} };
let temporizadores = [];

function h(tag, attrs, ...hijos) {
  const e = document.createElement(tag);
  for (const k in (attrs || {})) {
    const v = attrs[k];
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, '');
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  for (const c of hijos.flat()) if (c != null && c !== false) e.append(c);
  return e;
}
const dos = n => String(n).padStart(2, '0');
const normaliza = s => String(s).replace(/\s+/g, '').toUpperCase();

function diasJuntos() {
  const [a, m, d] = CONFIG.inicio.split('-').map(Number);
  const hoy = new Date();
  const ms = Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()) - Date.UTC(a, m - 1, d);
  return Math.max(0, Math.round(ms / 86400000));
}

/* ---------- portada ---------- */
if (/^\d+$/.test(CONFIG.clave)) $('clave').setAttribute('inputmode', 'numeric');
if (CONFIG.mostrarClaveDeEjemplo) {
  $('clave-muestra').hidden = false;
  $('clave-muestra').textContent = 'Vista de prueba · clave de ejemplo: ' + CONFIG.clave;
}
$('form-clave').addEventListener('submit', ev => {
  ev.preventDefault();
  const campo = $('clave');
  if (normaliza(campo.value) === normaliza(CONFIG.clave)) {
    $('aviso-clave').textContent = '';
    estado.abierto = true;
    abrir();
  } else {
    $('aviso-clave').textContent = 'Clave incorrecta. Revisa el camino del laberinto.';
    campo.classList.remove('mal'); void campo.offsetWidth; campo.classList.add('mal');
    campo.select();
  }
});

function abrir() {
  $('portada').hidden = true;
  $('expediente').hidden = false;
  pinta();
}

/* ---------- navegación ---------- */
function ir(paso) {
  estado.paso = paso;
  estado.max = Math.max(estado.max, paso);
  pinta();
  window.scrollTo({ top: 0, behavior: sinMovimiento ? 'auto' : 'smooth' });
}

function pintaPestanas() {
  const nav = $('pestanas');
  nav.replaceChildren();
  let actual = null;
  const pon = (paso, texto, etiqueta) => {
    const b = h('button', { type: 'button', 'aria-label': etiqueta, 'aria-current': String(estado.paso === paso),
      disabled: paso > estado.max, onclick: () => ir(paso) }, texto);
    if (estado.paso === paso) actual = b;
    nav.append(b);
  };
  pon(-1, 'Inicio', 'Informe inicial');
  EVIDENCIAS.forEach((_, i) => pon(i, dos(i + 1), 'Evidencia ' + (i + 1)));
  pon(N, 'Cierre', 'Cierre del caso');
  if (actual) nav.scrollLeft = Math.max(0, actual.offsetLeft - nav.clientWidth / 2 + actual.offsetWidth / 2);
}

function pinta() {
  temporizadores.forEach(clearTimeout); temporizadores = [];
  pintaPestanas();
  const hoja = $('hoja');
  hoja.replaceChildren();
  if (estado.paso === -1) pintaInforme(hoja);
  else if (estado.paso >= N) pintaCierre(hoja);
  else pintaEvidencia(hoja, EVIDENCIAS[estado.paso], estado.paso);
}

function cabecera(num, titulo, derecha) {
  return h('header', { class: 'cab' },
    h('div', { class: 'num' }, h('span', null, num), h('span', null, derecha || '')),
    h('h2', null, titulo));
}

/* ---------- informe inicial ---------- */
function pintaInforme(hoja) {
  hoja.append(
    cabecera('INFORME INICIAL', 'Acceso concedido, agente ' + CONFIG.ella),
    h('span', { class: 'sello golpe', style: 'align-self:flex-start;font-size:1.05rem' }, 'Acceso concedido'),
    h('p', { class: 'parrafo' }, 'Este expediente lleva abierto ' + diasJuntos() + ' días. Contiene ' + N +
      ' evidencias recuperadas de las conversaciones entre usted y el sujeto investigado.'),
    h('p', { class: 'parrafo' }, 'Su misión: revisarlas una por una, en orden. Algunas tienen partes censuradas que solo usted puede completar. Al final sabrá dónde está escondido lo que busca.'),
    h('p', { class: 'mano' }, 'No vale pedirle ayuda al agente que te entregó el sobre.'),
    h('div', { class: 'acciones' }, h('button', { class: 'btn', type: 'button', onclick: () => ir(0) }, 'Ver la primera evidencia'))
  );
}

/* ---------- evidencias ---------- */
function burbuja(m) {
  return h('div', { class: 'burbuja ' + (m.de === 'el' ? 'el' : 'ella') },
    m.cita ? h('span', { class: 'cita' }, m.cita) : null,
    m.texto,
    m.hora ? h('time', null, m.hora) : null);
}
function nuevoChat(lista) {
  const c = h('div', { class: 'chat' });
  (lista || []).forEach(m => c.append(burbuja(m)));
  return c;
}

// Muestra los mensajes uno a uno; "Mostrar todo" los suelta de golpe.
function reproduce(chat, mensajes, alTerminar, deUna) {
  let i = 0, fin = false;
  const saltar = h('button', { type: 'button', class: 'saltar' }, 'Mostrar todo');
  const todo = () => {
    if (fin) return; fin = true;
    temporizadores.forEach(clearTimeout); temporizadores = [];
    for (; i < mensajes.length; i++) chat.append(burbuja(mensajes[i]));
    saltar.remove();
    alTerminar();
  };
  saltar.addEventListener('click', todo);
  if (sinMovimiento || deUna || mensajes.length < 2) { todo(); return; }
  chat.after(saltar);
  const paso = () => {
    chat.append(burbuja(mensajes[i++]));
    if (i >= mensajes.length) todo();
    else temporizadores.push(setTimeout(paso, 1100));
  };
  temporizadores.push(setTimeout(paso, 450));
}

function pintaEvidencia(hoja, ev, i) {
  const ya = !!estado.resueltas[i];
  const ultimo = i === N - 1;
  const sig = h('button', { class: 'btn', type: 'button', disabled: !ya, onclick: () => ir(i + 1) },
    ultimo ? 'Cerrar el caso' : 'Siguiente evidencia');
  const acciones = h('div', { class: 'acciones' }, sig);
  hoja.append(cabecera('EVIDENCIA ' + dos(i + 1) + ' DE ' + dos(N), ev.titulo, ev.fecha), acciones);
  const antes = (...nodos) => nodos.forEach(x => x && hoja.insertBefore(x, acciones));

  let hecho = false;
  const resuelve = () => {
    if (hecho) return; hecho = true;
    estado.resueltas[i] = true;
    sig.disabled = false;
    if (ev.nota) antes(h('p', { class: 'mano' }, ev.nota));
  };

  if (ev.intro) antes(h('p', { class: 'parrafo' }, ev.intro));

  if (ev.tipo === 'chat') {
    const chat = nuevoChat([]);
    antes(chat);
    reproduce(chat, ev.mensajes, resuelve, ya);
  }

  if (ev.tipo === 'quiz') {
    const chat = nuevoChat(ev.mensajes);
    const hueco = h('div', { class: 'burbuja hueco ' + (ev.revela.de === 'el' ? 'el' : 'ella') }, '[ MENSAJE CENSURADO ]');
    chat.append(hueco);
    const revela = () => {
      hueco.replaceWith(burbuja(ev.revela));
      (ev.despues || []).forEach(m => chat.append(burbuja(m)));
      resuelve();
    };
    antes(chat, h('p', { class: 'pregunta' }, ev.pregunta),
      opciones(ev.opciones, ev.correcta, ya, revela, 'Coincide con el archivo.', 'Esa no fue. Intenta con otra.'));
    if (ya) revela();
  }

  if (ev.tipo === 'quien') {
    const revela = () => { if (ev.mensajes) antes(nuevoChat(ev.mensajes)); resuelve(); };
    antes(h('p', { class: 'frase' }, ev.frase), h('p', { class: 'pregunta' }, '¿Quién lo dijo primero?'),
      opciones(['Él', 'Ella'], ev.correcta === 'el' ? 0 : 1, ya, revela, ev.remate || 'Correcto.', 'El archivo dice otra cosa.'));
    if (ya) revela();
  }

  if (ev.tipo === 'foto') {
    const img = ev.foto ? h('img', { class: 'img', src: ev.foto, alt: 'Foto de un recuerdo de los dos' })
                        : h('div', { class: 'img' }, 'TU FOTO AQUÍ');
    const pie = h('figcaption', null, '¿?');
    const marco = h('figure', { class: 'foto' }, img, pie);
    const revela = () => {
      marco.classList.add('vista');
      pie.textContent = ev.pie || '';
      if (ev.extras && ev.extras.length) antes(h('div', { class: 'extras' },
        ev.extras.map(src => h('img', { src: src, alt: 'Otra foto de ese día' }))));
      resuelve();
    };
    antes(marco, h('p', { class: 'pregunta' }, ev.pregunta),
      opciones(ev.opciones, ev.correcta, ya, revela, 'Foto desclasificada.', 'No fue eso. Intenta con otra.'));
    if (ya) revela();
  }

  if (ev.tipo === 'nota') {
    antes(h('p', { class: 'mano' }, ev.texto));
    resuelve();
  }
}

function opciones(lista, correcta, yaResuelta, alAcertar, textoBien, textoMal) {
  const veredicto = h('p', { class: 'veredicto', role: 'status' }, yaResuelta ? textoBien : '');
  const caja = h('div', { class: 'opciones' });
  lista.forEach((texto, k) => {
    const b = h('button', { type: 'button' }, texto);
    if (yaResuelta) { b.disabled = true; if (k === correcta) b.classList.add('si'); }
    b.addEventListener('click', () => {
      if (k === correcta) {
        b.classList.add('si');
        caja.querySelectorAll('button').forEach(x => x.disabled = true);
        veredicto.textContent = textoBien;
        alAcertar();
      } else {
        b.classList.add('no'); b.disabled = true;
        veredicto.textContent = textoMal;
      }
    });
    caja.append(b);
  });
  return h('div', { style: 'display:flex;flex-direction:column;gap:8px' }, caja, veredicto);
}

/* ---------- cierre ---------- */
function pintaCierre(hoja) {
  const pista = h('div', { class: 'pista-caja', hidden: true },
    h('b', null, 'UBICACIÓN DEL OBJETO'), h('p', { class: 'mano' }, CONFIG.pistaRegalo));
  const mision = h('p', { class: 'parrafo', hidden: true }, CONFIG.misionFinal);
  const audio = CONFIG.cancion ? h('audio', { src: CONFIG.cancion, preload: 'none' }) : null;
  const revelar = h('button', { class: 'btn', type: 'button', onclick: () => {
    pista.hidden = false; mision.hidden = false; revelar.hidden = true;
    if (audio) audio.play().catch(() => {});
  } }, 'Revelar dónde está el regalo');

  hoja.append(
    cabecera('CIERRE DEL CASO', 'Veredicto final'),
    h('span', { class: 'sello golpe cierre-sello' }, 'Caso resuelto'),
    h('p', { class: 'dato' }, String(diasJuntos()), h('small', null, 'DÍAS DE EVIDENCIA ACUMULADA')),
    h('p', { class: 'parrafo' }, 'Conclusión del archivo: los dos implicados son culpables de quererse desde el 27 de diciembre de 2024. No hay atenuantes y ninguno piensa apelar.'),
    pista, mision, audio,
    h('div', { class: 'acciones' }, revelar)
  );
}

/* ---------- conserva el avance si la página se recarga ---------- */
function arranca(guardado) {
  if (guardado && guardado.abierto) {
    estado = Object.assign(estado, guardado);
    estado.paso = Math.min(Math.max(estado.paso, -1), N);
    abrir();
  }
}
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => estado);
if (hot && hot.ready) hot.ready(arranca); else arranca((hot && hot.data) || {});
