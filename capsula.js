// capsula.js — Cápsula mayorista por volumen (02/12/2026, pedido de César).
// Bencho hace SOLO dos cosas: saluda/da la bienvenida y pasa el link del simulador
// (c-ventas.web.app/simulador_capsula.html), donde el cliente arma el pedido y ve cuánto le sale.
// Entrada: el cliente escribe «pedido» (link del mensaje con el flyer).
const VERSION_CAPSULA = '02/12 capsula v4 link';
const LINK = 'https://c-ventas.web.app/simulador_capsula.html';
// MODO PRUEBA: mientras tenga números, solo responde a esos. Para abrirlo a todos: [].
const SOLO_PRUEBA = ['5493624856124', '543624856124'];

function limpio(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(); }
function esTrigger(t) { return /\bpedido\b/.test(limpio(t)); }

async function responder(d, numero, texto, nombrePerfil) {
  if (SOLO_PRUEBA.length && !SOLO_PRUEBA.includes(String(numero))) return false;
  if (!esTrigger(texto)) return false;
  console.log('bencho ' + VERSION_CAPSULA);
  const nombre = String(nombrePerfil || '').trim().split(' ')[0];
  d.enviarMensaje(numero,
    '¡Hola' + (nombre ? ' ' + nombre : '') + '! 👋 Soy Bencho, el asistente de *C-Ventas*.\n' +
    'Bienvenido a la *cápsula por volumen* 📦\n\n' +
    '👉 *Simulá tu pedido acá:*\n' + LINK + '\n\n' +
    'Elegí equipos y cantidades y vas viendo al instante cuánto te sale. Al terminar, tocás *Enviar mi pedido a César* y él te lo confirma.');
  try {
    await d.addDoc(d.collection(d.db, 'bot_interesados'), {
      tipo: 'capsula_link', numero, nombre: String(nombrePerfil || ''), segmento: 'mayorista', producto: 'Cápsula por volumen',
      mensaje_recibido: String(texto || ''), fecha: d.serverTimestamp(), atendido: false
    });
  } catch (x) { console.log('capsula registrar: ' + x.message); }
  return true;
}

module.exports = { responder, esTrigger };
