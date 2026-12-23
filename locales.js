(function (root) {
'use strict';

/* Franco IA — países, idiomas y precios.
   Cada país tiene su carpeta (/co/, /uk/, /it/…) y usa los textos de su idioma (UI). */

var CONFIG = {
  brand: 'Franco IA',
  domain: 'https://francoia.com',
  whatsappNumber: '573106272323',
  email: 'admin@francoia.com',
  seller: 'Carlos Mario Ramírez Franco',
  defaultCountry: 'intl',
  order: ['co', 'mx', 'uy', 'cr', 'pa', 'latam', 'us', 'us-es', 'intl'],
  // Chile, Argentina y Brasil: cerrados por el costo de Meta o el idioma (dic 2026).
  // Aún no vendemos donde la ley exige un representante legal local (UE/EEE por el RGPD art. 27, Reino Unido, Suiza y Perú) ni en Venezuela.
  blockedRegions: ['cl', 'ar', 'br', 'pe', 've', 'ni', 'cu', 'gb', 'ie', 'es', 'it', 'fr', 'de', 'pt', 'nl', 'be', 'at', 'ch', 'se', 'dk', 'fi', 'no', 'is', 'li', 'lu', 'pl', 'cz', 'sk', 'hu', 'ro', 'bg', 'gr', 'hr', 'si', 'ee', 'lv', 'lt', 'mt', 'cy'],
  nicheOrder: ['barberia', 'unas', 'belleza', 'relajacion'],
  nicheMeta: {
    barberia: { color: '#2B3A55', icon: 'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12' },
    unas: { color: '#8C4A5A', icon: 'M9 2h6v5H9zM8 7h8l-1 5H9zM10 12v7a2 2 0 0 0 4 0v-7' },
    belleza: { color: '#7A5A2E', icon: 'M12 3l1.9 5.8L20 10.5l-6.1 1.7L12 18l-1.9-5.8L4 10.5l6.1-1.7zM19 3v4M17 5h4' },
    relajacion: { color: '#4E6E55', icon: 'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10zM2 21c0-3 1.9-5.4 5.2-6.1C9.6 14.4 12 13 13 12' }
  },
  timezones: {
    co: ['America/Bogota'],
    mx: ['America/Mexico_City', 'America/Cancun', 'America/Merida', 'America/Monterrey', 'America/Matamoros', 'America/Mazatlan', 'America/Chihuahua', 'America/Ojinaga', 'America/Hermosillo', 'America/Tijuana', 'America/Bahia_Banderas', 'America/Ciudad_Juarez'],
    uy: ['America/Montevideo'],
    cr: ['America/Costa_Rica'],
    pa: ['America/Panama'],
    latam: ['America/Guayaquil', 'Pacific/Galapagos', 'America/La_Paz', 'America/Asuncion', 'America/Guatemala', 'America/Tegucigalpa', 'America/El_Salvador', 'America/Santo_Domingo'],
    'us-es': ['America/Puerto_Rico'],
    us: ['America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'America/Phoenix', 'America/Anchorage', 'Pacific/Honolulu', 'America/Detroit', 'America/Indiana/Indianapolis', 'America/Kentucky/Louisville', 'America/Boise', 'America/Juneau', 'America/Adak', 'America/Indiana/Knox', 'America/Menominee', 'America/North_Dakota/Center']
  },
  legal: {
    es: { terms: '/terminos.html', privacy: '/politica-datos.html', refunds: '/reembolsos.html', deletion: '/eliminar-datos.html' },
    en: { terms: '/en/terms.html', privacy: '/en/privacy.html', refunds: '/en/refunds.html', deletion: '/en/data-deletion.html' }
  }
};

/* ---------- Textos de la página, por idioma ---------- */
var UI = {
  es: {
    legal: 'es',
    nav: { demo: 'Demo', plans: 'Planes', faq: 'Preguntas', pay: 'Pagar', login: 'Iniciar sesión', contact: 'Escríbenos', country: 'Seleccionar país' },
    logoAlt: 'Logo de Franco IA',
    h1: 'Tu WhatsApp, atendiendo solo.',
    heroSub: 'Mismo número. Responde, agenda y confirma citas mientras tú trabajas.',
    idealFor: 'Ideal para:',
    from: 'Desde',
    seePlans: 'Ver los planes ›',
    demoCta: 'Mira la demo con tu negocio',
    advisor: 'Hablar con un asesor ›',
    chatDemo: 'Chatea con el asistente ›',
    small: 'Configuración incluida · Primer mes gratis con el servicio completo · Sin permanencia · API oficial de WhatsApp Business',
    featuresTitle: 'Atiende por ti.',
    featuresTitle2: 'Sin que mires el {phone}.',
    f1t: 'Responde al instante.', f1p: 'Precios, horarios, ubicación y servicios, a cualquier hora. Solo dice lo que tú escribiste: no inventa precios ni horarios.',
    f2t: 'Agenda en tu calendario.', f2p: 'Ofrece solo horarios libres de tu Google Calendar, crea la cita y se la confirma al cliente.',
    f3t: 'Tú sigues al mando.', f3p: 'Tu WhatsApp sigue en tu {phone}. Contestas cuando quieras y el asistente se hace a un lado.',
    stepsTitle: 'Listo en tres pasos.',
    s1t: 'Conectas tu WhatsApp.', s1p: 'El mismo número que ya conocen tus clientes.',
    s2t: 'Conectas tu calendario.', s2p: 'Entras con tu cuenta de Google. Nada más.',
    s3t: 'Llenas un formulario corto.', s3p: 'Servicios, precios y horario en una página web, en pocos minutos. Tu asistente queda listo al instante.',
    necesitasT: 'Ten esto a la mano:',
    necesitas: ['WhatsApp Business en tu celular', 'Tu cuenta de Facebook, solo para conectar el número', 'Tu cuenta de Google, para el calendario', 'Tus servicios con precio y duración'],
    ayudaCta: 'Prefiero que me ayuden a configurarlo ›',
    vistaT: 'Así se ve.', vistaT2: 'Pantallas reales, con un negocio de ejemplo.',
    vista: [
      ['chat', 'Tu cliente escribe.', 'El asistente le responde al momento con el botón para agendar.'],
      ['citas', 'Elige y confirma.', 'Uno o varios servicios, día y hora libre. También puede cambiar la cita, cancelarla o avisar que va tarde.'],
      ['panel', 'Tú lo ves todo.', 'Tus citas del día, y botones para agendar o cerrar horas desde tu celular.']
    ],
    plansTitle: 'Dos planes. Sin permanencia.',
    basic: 'Básico', pro: 'Pro', setup: 'Configuración incluida', annual: 'Pago anual',
    basicFeatures: ['Atención en tu mismo número', 'Página de citas con tu nombre: tus clientes agendan, cambian o cancelan solos', 'Citas en tu Google Calendar', 'Un profesional o agenda', 'Panel web: promociones, días y horas cerradas', 'Sin cobros aparte por mensajes', 'Cancelas cuando quieras'],
    proFeatures: ['Todo lo del plan Básico', 'Hasta 5 profesionales, cada uno con su agenda', 'Recordatorios de cita a tus clientes', 'Si cierras un día, les avisa a los clientes que tenían cita', 'Reporte mensual de citas y servicios'],
    wantBasic: 'Quiero el plan Básico', wantPro: 'Quiero el plan Pro',
    refundNote: 'Reembolso completo si lo pides dentro de los 14 días siguientes a cualquier pago.',
    faqTitle: 'Preguntas frecuentes.',
    faq: [
      ['¿Tengo que cambiar de número?', 'No es necesario. Lo importante es que uses WhatsApp Business, ya sea en tu número personal, el de tu negocio o una línea nueva. Lo sigues manejando desde tu {phone}.', ['Cómo pasarte sin perder tus chats ›', '/ayuda/whatsapp-business/']],
      ['¿Puedo atender personalmente a un cliente?', 'Sí. Cuando respondes desde tu WhatsApp, el asistente pausa sus respuestas en esa conversación para que la atiendas tú, sin interrupciones.'],
      ['¿Necesito Facebook?', 'Solo para conectar tu WhatsApp, una vez: Meta pide entrar con el Facebook que ya usas para confirmar que el número es tuyo. Si no tienes, te acompañamos.'],
      ['¿Cambia algo en mi WhatsApp?', 'Tus chats siguen en tu celular y usas la misma aplicación. Mientras esté conectado, WhatsApp apaga las listas de difusión, los mensajes temporales, los de ver una sola vez y la ubicación en vivo, y te pide volver a vincular WhatsApp Web. El asistente no responde en grupos.'],
      ['¿Entiende audios y fotos?', 'Todavía no. Si un cliente envía uno, el asistente se lo dice y le ofrece agendar o hablar contigo.'],
      ['¿Cómo pago?', '{pay}'],
      ['¿Cómo cierro uno o varios días?', 'Desde tu panel web, en «Días cerrados», eliges las fechas (o solo unas horas) y el asistente no agenda en ese tiempo.'],
      ['¿Y si no me convence?', 'Tu primer mes es gratis, con el servicio completo, antes de pagar. Y después de cada pago, te devolvemos el 100 % si lo pides dentro de los 14 días siguientes, sin preguntas.'],
      ['¿Puedo cancelar?', 'Cuando quieras. No hay permanencia ni multas.'],
      ['¿Quién está detrás de Franco IA?', 'Carlos Mario Ramírez Franco, desde Medellín, Colombia. Si tienes una duda, le escribes por WhatsApp al +57 310 627 2323.']
    ],
    ctaTitle: 'Tu negocio no debería depender de que estés pegado al {phone}.',
    ctaWrite: 'Escríbenos por WhatsApp', ctaDemo: 'Mira la demo ›',
    footer: { terms: 'Términos y condiciones', privacy: 'Política de datos', refunds: 'Reembolsos', deletion: 'Eliminar mis datos' },
    wa: { info: 'Hola, quiero información de Franco IA para mi negocio en {country}', basic: 'Hola, quiero el plan Básico de Franco IA ({country})', pro: 'Hola, quiero el plan Pro de Franco IA ({country})', demo: 'Hola, quiero el asistente de WhatsApp para {name} ({country})', ayuda: 'Hola, quiero que me ayuden a configurar Franco IA en mi negocio ({country})' },
    taxNote: 'Los impuestos locales aplicables se calculan automáticamente al pagar, según tu país.',
    demo: {
      title: 'Demo', kicker: 'Demostración', h1: 'Mira cómo atendería tu negocio.',
      sub: 'Elige el tipo de negocio, escribe su nombre y mira una conversación de principio a fin.',
      type: '1. Tipo de negocio', name: '2. Nombre del negocio', example: 'Ej.: ',
      start: 'Ver cómo atiende', again: 'Repetir demostración', empty: 'Elige tu tipo de negocio y toca “Ver cómo atiende”.',
      online: 'en línea', typing: 'escribiendo…', back: 'Volver al inicio', country: 'Seleccionar país de la demo',
      done: 'Todo esto pasó sin que nadie tocara el {phone}.', want: 'Quiero esto para {name}',
      prices: 'Ver precios', location: 'Ubicación', ready: 'Listo. Tu cita de {service} {done}'
    }
  },

  'en-US': {
    legal: 'en',
    nav: { demo: 'Demo', plans: 'Pricing', faq: 'FAQ', pay: 'Pay', login: 'Sign in', contact: 'Message us', country: 'Choose your country' },
    logoAlt: 'Franco IA logo',
    h1: 'Your WhatsApp, on autopilot.',
    heroSub: 'Same number. It answers, books and confirms appointments while you work.',
    idealFor: 'Built for:',
    from: 'From',
    seePlans: 'See pricing ›',
    demoCta: 'Try the demo with your business',
    advisor: 'Talk to us ›',
    small: 'Setup included · First month free with the full service · No contract · Official WhatsApp Business API',
    featuresTitle: 'It handles your customers.',
    featuresTitle2: 'You don’t have to check your {phone}.',
    f1t: 'Instant replies.', f1p: 'Prices, hours, location and services, day or night. It only says what you wrote: it never makes up prices or hours.',
    f2t: 'Books into your calendar.', f2p: 'It only offers open times from your Google Calendar, books the appointment and confirms it with the customer.',
    f3t: 'You stay in charge.', f3p: 'WhatsApp stays on your {phone}. Jump into any chat and the assistant steps aside.',
    stepsTitle: 'Live in three steps.',
    s1t: 'Connect your WhatsApp.', s1p: 'The same number your customers already know.',
    s2t: 'Connect your calendar.', s2p: 'Sign in with your Google account. That’s it.',
    s3t: 'Fill out a short form.', s3p: 'Services, prices and hours on a web page, in a few minutes. Your assistant is ready right away.',
    necesitasT: 'Have these ready:',
    necesitas: ['WhatsApp Business on your phone', 'Your Facebook account, only to connect the number', 'Your Google account, for the calendar', 'Your services with prices and durations'],
    ayudaCta: 'I’d rather have help setting it up ›',
    vistaT: 'What it looks like.', vistaT2: 'Real screens, with a sample business.',
    vista: [
      ['chat', 'Your customer writes.', 'The assistant replies right away with a button to book.'],
      ['citas', 'They pick and confirm.', 'One or more services, a day and an open time. They can also change it, cancel it or say they’re running late.'],
      ['panel', 'You see it all.', 'Today’s appointments, plus buttons to book or close hours from your phone.']
    ],
    plansTitle: 'Two plans. No contract.',
    basic: 'Basic', pro: 'Pro', setup: 'Setup included', annual: 'Pay yearly',
    basicFeatures: ['Works on your existing number', 'Booking page with your name: customers book, change or cancel on their own', 'Appointments in Google Calendar', 'One staff member or calendar', 'Web panel: promos, days and hours off', 'No extra charges per message', 'Cancel anytime'],
    proFeatures: ['Everything in Basic', 'Up to 5 staff, each with their own calendar', 'Appointment reminders for your customers', 'If you close a day, it tells the customers who were booked', 'Monthly report of appointments and services'],
    wantBasic: 'Get the Basic plan', wantPro: 'Get the Pro plan',
    refundNote: 'Full refund if you ask within 14 days of any payment.',
    faqTitle: 'Frequently asked questions.',
    faq: [
      ['Do I need a new number?', 'No. All you need is WhatsApp Business — on your personal number, your business line or a new one. You keep using it on your {phone}.', ['How to switch and keep your chats ›', '/ayuda/whatsapp-business/?lang=en']],
      ['Can I still answer customers myself?', 'Yes. As soon as you reply from your WhatsApp, the assistant pauses in that chat so you can take over without interruptions.'],
      ['Do I need Facebook?', 'Only once, to connect WhatsApp: Meta asks you to log in with the Facebook account you already use to confirm the number is yours. No account? We’ll walk you through it.'],
      ['Does anything change in my WhatsApp?', 'Your chats stay on your phone and you use the same app. While it’s connected, WhatsApp turns off broadcast lists, disappearing messages, view-once messages and live location, and asks you to link WhatsApp Web again. The assistant doesn’t reply in groups.'],
      ['Does it understand voice notes and photos?', 'Not yet. If a customer sends one, the assistant says so and offers to book or to talk to you.'],
      ['How do I pay?', '{pay}'],
      ['How do I close for a day or more?', 'From your web panel, open “Closed days”, pick the dates (or just a few hours) and the assistant won’t book anything then.'],
      ['What if it’s not for me?', 'Your first month is free, with the full service, before you pay anything. And after each payment, we refund 100% if you ask within 14 days. No questions asked.'],
      ['Can I cancel?', 'Anytime. No contract, no cancellation fees.'],
      ['Who is behind Franco IA?', 'Carlos Mario Ramírez Franco, from Medellín, Colombia. Any questions? Message him on WhatsApp at +57 310 627 2323.']
    ],
    ctaTitle: 'Your business shouldn’t depend on you being glued to your {phone}.',
    ctaWrite: 'Message us on WhatsApp', ctaDemo: 'Watch the demo ›',
    footer: { terms: 'Terms of Service', privacy: 'Privacy Policy', refunds: 'Refund Policy', deletion: 'Delete my data' },
    wa: { info: 'Hi, I’d like to learn more about Franco IA for my business in {country}', basic: 'Hi, I’d like the Franco IA Basic plan ({country})', pro: 'Hi, I’d like the Franco IA Pro plan ({country})', demo: 'Hi, I’d like the WhatsApp assistant for {name} ({country})', ayuda: 'Hi, I’d like help setting up Franco IA for my business ({country})' },
    taxNote: 'Applicable sales tax is calculated at checkout based on your location.',
    demo: {
      title: 'Demo', kicker: 'Demo', h1: 'See how it would handle your business.',
      sub: 'Pick your type of business, type its name and watch a full conversation from start to finish.',
      type: '1. Type of business', name: '2. Business name', example: 'e.g. ',
      start: 'See it in action', again: 'Replay demo', empty: 'Pick your type of business and tap “See it in action”.',
      online: 'online', typing: 'typing…', back: 'Back to home', country: 'Choose demo country',
      done: 'All of this happened without anyone touching a {phone}.', want: 'I want this for {name}',
      prices: 'See prices', location: 'Location', ready: 'All set. Your {service} {done}'
    }
  }
};

/* ---------- Precios ---------- */
function plan(price, period, sub, annualPrice, annualFull, annualLabel) {
  return { price: price, period: period, sub: sub, annualPrice: annualPrice, annualFull: annualFull, annualLabel: annualLabel };
}
function latamUSD() {
  return { currency: 'USD', extra: '$5 USD', amounts: { basico: 15, pro: 25 }, heroFrom: '$15 USD', heroUnit: 'al mes + impuestos', heroDia: 'Medio dólar al día', heroSub: 'Plan Básico: $15 USD · Plan Pro: $25 USD (+ impuestos)',
    basico: plan('$15 USD', 'al mes + impuestos', 'para un profesional o agenda', '$165 USD', '$180 USD', '1 mes gratis'),
    pro: plan('$25 USD', 'al mes + impuestos', 'para negocios con equipo', '$275 USD', '$300 USD', '1 mes gratis') };
}
function usUSDes() {
  return { currency: 'USD', extra: '$5 USD', amounts: { basico: 17, pro: 27 }, heroFrom: '$17 USD', heroUnit: 'al mes + impuestos', heroDia: 'Menos de 60 centavos de dólar al día', heroSub: 'Plan Básico: $17 USD · Plan Pro: $27 USD (+ impuestos)',
    basico: plan('$17 USD', 'al mes + impuestos', 'para un profesional o agenda', '$187 USD', '$204 USD', '1 mes gratis'),
    pro: plan('$27 USD', 'al mes + impuestos', 'para negocios con equipo', '$297 USD', '$324 USD', '1 mes gratis') };
}
function usUSDen() {
  return { currency: 'USD', extra: '$5', amounts: { basico: 17, pro: 27 }, heroFrom: '$17', heroUnit: 'a month + tax', heroDia: 'Less than 60¢ a day', heroSub: 'Basic: $17/mo · Pro: $27/mo (plus sales tax)',
    basico: plan('$17', 'per month + tax', 'for one staff member or calendar', '$187', '$204', '1 month free'),
    pro: plan('$27', 'per month + tax', 'for businesses with a team', '$297', '$324', '1 month free') };
}

/* ---------- Pagos ---------- */
var PADDLE = {
  es: { gateway: 'Paddle', title: 'Pagos seguros con Paddle', description: 'Pagas el primer periodo con el link seguro que te enviamos por WhatsApp. Lo procesa <strong>Paddle</strong>, nuestro distribuidor autorizado (Merchant of Record): Franco IA nunca ve ni guarda los datos de tu tarjeta. Después, Paddle renueva tu plan automáticamente cada mes o cada año con el mismo medio de pago, y te avisamos antes de cada cobro.', chips: ['Tarjeta débito o crédito', 'PayPal', 'Apple Pay', 'Google Pay'], note: 'Sin permanencia: cancelas cuando quieras y no se te vuelve a cobrar.' },
  'en-US': { gateway: 'Paddle', title: 'Secure payments with Paddle', description: 'You pay for your first period through the secure link we send you on WhatsApp. Payments are processed by <strong>Paddle</strong>, our authorized reseller and Merchant of Record: Franco IA never sees or stores your card details. After that, Paddle renews your plan automatically every month or year with the same payment method, and we remind you before each charge.', chips: ['Debit or credit card', 'PayPal', 'Apple Pay', 'Google Pay'], note: 'No contract: cancel anytime and you won’t be charged again.' },

};
function faqPayPaddle(lang, country) {
  if (lang === 'es') return 'Tu primer mes es gratis, con el servicio completo. Si te gusta, pagas tu plan antes de que termine (si pagas antes, el mes pagado empieza cuando termine el gratis). Lo pagas con un link seguro de Paddle que te enviamos por WhatsApp (tarjeta débito o crédito, PayPal, Apple Pay o Google Pay). Después, Paddle renueva tu plan automáticamente cada mes o cada año, y te avisamos antes de cada cobro. Los impuestos aplicables en ' + country + ' se calculan al pagar.';
  return 'Your first month is free, with the full service. If you like it, you pay for your plan before it ends (if you pay early, the paid month starts when the free one ends). You pay through a secure Paddle link we send you on WhatsApp (debit or credit card, PayPal, Apple Pay or Google Pay). After that, Paddle renews your plan automatically every month or year, and we remind you before each charge. Any applicable sales tax is calculated at checkout.';
}

/* ---------- Demo (conversación de ejemplo por país) ---------- */
function N(label, plural, ex, ask, action, q, opts, when, slots, done, sys) {
  return { label: label, plural: plural, ex: ex, ask: ask, action: action, q: q, opts: opts, when: when, slots: slots, done: done, sys: sys };
}
var AMPM = ['10:00 a. m.', '11:30 a. m.', '3:00 p. m.'];

var DEMO = {
  co: { welcome: '¡Hola! Te damos la bienvenida a {name}. ¿En qué te podemos ayudar?',
    barberia: N('Barbería', 'Barberías', 'Barbería El Patrón', 'Hola, ¿tienen espacio mañana para un corte?', 'Agendar cita', '¿Qué servicio buscas?', ['Corte + barba · $45.000 COP', 'Corte degradado · $35.000 COP', 'Ritual de barba · $35.000 COP'], 'Estos son los horarios libres para mañana:', AMPM, 'quedó para mañana a las 11:30 a. m.', 'Cita creada en el Google Calendar de la barbería'),
    unas: N('Salón de uñas', 'Salones de uñas', 'Nails Spa Divina', 'Buenas, quiero sacar cita para uñas', 'Agendar cita', '¿Qué servicio buscas?', ['Manicure semipermanente · $50.000 COP', 'Uñas acrílicas · $110.000 COP', 'Mani + pedi semi · $100.000 COP'], 'Estos son los horarios libres para mañana:', ['9:00 a. m.', '11:30 a. m.', '4:00 p. m.'], 'quedó para mañana a las 11:30 a. m.', 'Cita creada en el Google Calendar del salón de uñas'),
    belleza: N('Salón de belleza', 'Salones de belleza', 'Salón Bella', 'Hola, ¿cuánto vale el lifting de pestañas?', 'Agendar cita', '¿Qué servicio buscas?', ['Lifting de pestañas · $90.000 COP', 'Laminado de cejas · $80.000 COP', 'Corte + cepillado · $55.000 COP'], 'Estos son los horarios libres para el viernes:', ['8:00 a. m.', '11:30 a. m.', '5:00 p. m.'], 'quedó para el viernes a las 11:30 a. m.', 'Cita creada en el Google Calendar del salón'),
    relajacion: N('Spa de relajación', 'Spas de relajación', 'Spa Armonía', 'Hola, ¿cuánto vale un masaje?', 'Agendar cita', '¿Qué te gustaría?', ['Masaje relajante · $110.000 COP', 'Piedras calientes · $150.000 COP', 'Masaje en pareja · $260.000 COP'], 'Estos son los horarios libres para el sábado:', ['10:00 a. m.', '11:30 a. m.', '2:00 p. m.'], 'quedó para el sábado a las 11:30 a. m.', 'Cita creada en el Google Calendar del spa') },
  mx: { welcome: '¡Hola! Bienvenido a {name}. ¿En qué te puedo ayudar hoy?',
    barberia: N('Barbería', 'Barberías', 'Barbería El Catrín', 'Hola, ¿tienen lugar mañana para un corte?', 'Agendar cita', '¿Qué servicio te gustaría?', ['Corte + barba · $350 MXN', 'Corte fade · $250 MXN', 'Ritual de barba · $220 MXN'], 'Estos son los horarios disponibles para mañana:', AMPM, 'quedó apartada para mañana a las 11:30 a. m.', 'Cita creada en el Google Calendar de la barbería'),
    unas: N('Salón de uñas', 'Salones de uñas', 'Estudio Uñas Roma', 'Hola, quiero agendar cita para mis uñas', 'Agendar cita', '¿Qué servicio buscas?', ['Gelish en manos · $320 MXN', 'Uñas acrílicas · $650 MXN', 'Mani + pedi spa · $580 MXN'], 'Estos son los horarios disponibles para mañana:', ['9:00 a. m.', '11:30 a. m.', '4:00 p. m.'], 'quedó apartada para mañana a las 11:30 a. m.', 'Cita creada en el Google Calendar del salón de uñas'),
    belleza: N('Salón de belleza', 'Salones de belleza', 'Salón Polanco', 'Hola, ¿cuánto cuesta el lifting de pestañas?', 'Agendar cita', '¿Qué servicio te gustaría?', ['Lifting de pestañas · $550 MXN', 'Laminado de cejas · $480 MXN', 'Corte + alaciado · $420 MXN'], 'Estos son los horarios disponibles para el viernes:', ['9:00 a. m.', '11:30 a. m.', '5:00 p. m.'], 'quedó apartada para el viernes a las 11:30 a. m.', 'Cita creada en el Google Calendar del salón'),
    relajacion: N('Spa de relajación', 'Spas de relajación', 'Spa Armonía CDMX', 'Hola, ¿qué precio tiene un masaje?', 'Agendar cita', '¿Cuál te gustaría reservar?', ['Masaje relajante · $750 MXN', 'Piedras calientes · $950 MXN', 'Masaje en pareja · $1,650 MXN'], 'Estos son los horarios disponibles para el sábado:', ['10:00 a. m.', '11:30 a. m.', '2:00 p. m.'], 'quedó apartada para el sábado a las 11:30 a. m.', 'Cita creada en el Google Calendar del spa') },
  cl: { welcome: '¡Hola! Bienvenido a {name}. ¿En qué te podemos ayudar?',
    barberia: N('Barbería', 'Barberías', 'Barbería Providencia', 'Hola, ¿tienen hora mañana para un corte?', 'Agendar hora', '¿Qué servicio buscas?', ['Corte + barba · $22.000 CLP', 'Corte degradado · $16.000 CLP', 'Perfilado de barba · $12.000 CLP'], 'Estas son las horas disponibles para mañana:', ['10:00', '11:30', '15:00'], 'quedó agendada para mañana a las 11:30.', 'Hora creada en el Google Calendar de la barbería'),
    unas: N('Salón de uñas', 'Salones de uñas', 'Nails Studio Las Condes', 'Hola, quiero pedir hora para uñas', 'Agendar hora', '¿Qué servicio buscas?', ['Manicure permanente · $22.000 CLP', 'Uñas acrílicas · $42.000 CLP', 'Mani + pedi permanente · $40.000 CLP'], 'Estas son las horas disponibles para mañana:', ['09:30', '11:30', '16:00'], 'quedó agendada para mañana a las 11:30.', 'Hora creada en el Google Calendar del salón de uñas'),
    belleza: N('Salón de belleza', 'Salones de belleza', 'Salón Ñuñoa', 'Hola, ¿cuánto sale el lifting de pestañas?', 'Agendar hora', '¿Qué servicio te gustaría?', ['Lifting de pestañas · $32.000 CLP', 'Laminado de cejas · $28.000 CLP', 'Corte + brushing · $25.000 CLP'], 'Estas son las horas disponibles para el viernes:', ['09:00', '11:30', '17:00'], 'quedó agendada para el viernes a las 11:30.', 'Hora creada en el Google Calendar del salón'),
    relajacion: N('Spa de relajación', 'Spas de relajación', 'Spa Cordillera', 'Hola, ¿cuánto sale un masaje?', 'Agendar hora', '¿Qué te gustaría reservar?', ['Masaje de relajación · $42.000 CLP', 'Piedras calientes · $55.000 CLP', 'Masaje en pareja · $85.000 CLP'], 'Estas son las horas disponibles para el sábado:', ['10:00', '11:30', '16:00'], 'quedó agendada para el sábado a las 11:30.', 'Hora creada en el Google Calendar del spa') },
  uy: { welcome: '¡Hola! Te damos la bienvenida a {name}. ¿En qué te podemos ayudar?',
    barberia: N('Barbería', 'Barberías', 'Barbería Pocitos', 'Hola, ¿tienen lugar mañana para un corte?', 'Agendar turno', '¿Qué servicio buscás?', ['Corte + barba · $950 UYU', 'Corte degradado · $700 UYU', 'Arreglo de barba · $550 UYU'], 'Estos son los horarios libres para mañana:', ['10:00', '11:30', '15:30'], 'quedó agendado para mañana a las 11:30.', 'Turno creado en el Google Calendar de la barbería'),
    unas: N('Salón de uñas', 'Salones de uñas', 'Nails Montevideo', 'Hola, quiero agendar hora para uñas', 'Agendar turno', '¿Qué servicio buscás?', ['Esmaltado semipermanente · $1.100 UYU', 'Uñas esculpidas · $2.100 UYU', 'Mani + pedi semi · $1.950 UYU'], 'Estos son los horarios libres para mañana:', ['09:30', '11:30', '16:00'], 'quedó agendado para mañana a las 11:30.', 'Turno creado en el Google Calendar del salón de uñas'),
    belleza: N('Salón de belleza', 'Salones de belleza', 'Salón Punta Carretas', 'Hola, ¿cuánto sale el lifting de pestañas?', 'Agendar turno', '¿Qué servicio te gustaría?', ['Lifting de pestañas · $1.650 UYU', 'Perfilado + laminado · $1.450 UYU', 'Corte + brushing · $1.300 UYU'], 'Estos son los horarios libres para el viernes:', ['09:00', '11:30', '17:00'], 'quedó agendado para el viernes a las 11:30.', 'Turno creado en el Google Calendar del salón'),
    relajacion: N('Spa de relajación', 'Spas de relajación', 'Spa Rambla', 'Hola, ¿cuánto sale un masaje?', 'Agendar turno', '¿Qué te gustaría reservar?', ['Masaje descontracturante · $2.100 UYU', 'Piedras calientes · $2.600 UYU', 'Masaje en pareja · $4.200 UYU'], 'Estos son los horarios libres para el sábado:', ['10:00', '11:30', '16:30'], 'quedó agendado para el sábado a las 11:30.', 'Turno creado en el Google Calendar del spa') },
  cr: { welcome: '¡Hola, pura vida! Bienvenido a {name}. ¿En qué te podemos ayudar?',
    barberia: N('Barbería', 'Barberías', 'Barbería Escazú', 'Hola, ¿tienen campo mañana para un corte?', 'Sacar cita', '¿Qué servicio buscas?', ['Corte + barba · ₡12.000', 'Corte fade · ₡8.500', 'Ritual de barba · ₡7.000'], 'Estos son los espacios disponibles para mañana:', AMPM, 'quedó lista para mañana a las 11:30 a. m.', 'Cita creada en el Google Calendar de la barbería'),
    unas: N('Salón de uñas', 'Salones de uñas', 'Nails Studio Santa Ana', 'Hola, quiero sacar cita para uñas', 'Sacar cita', '¿Qué servicio te gustaría?', ['Manicure semipermanente · ₡15.000', 'Uñas acrílicas · ₡26.000', 'Mani + pedi spa · ₡25.000'], 'Estos son los espacios disponibles para mañana:', ['9:00 a. m.', '11:30 a. m.', '4:00 p. m.'], 'quedó lista para mañana a las 11:30 a. m.', 'Cita creada en el Google Calendar del salón de uñas'),
    belleza: N('Salón de belleza', 'Salones de belleza', 'Salón Rohrmoser', 'Hola, ¿cuánto cuesta el lifting de pestañas?', 'Sacar cita', '¿Qué servicio buscas?', ['Lifting de pestañas · ₡22.000', 'Laminado de cejas · ₡19.000', 'Corte + blower · ₡16.000'], 'Estos son los espacios disponibles para el viernes:', ['8:30 a. m.', '11:30 a. m.', '4:30 p. m.'], 'quedó lista para el viernes a las 11:30 a. m.', 'Cita creada en el Google Calendar del salón'),
    relajacion: N('Spa de relajación', 'Spas de relajación', 'Spa Pura Calma', 'Hola, ¿cuánto vale un masaje?', 'Sacar cita', '¿Cuál te gustaría reservar?', ['Masaje relajante · ₡30.000', 'Piedras calientes · ₡38.000', 'Masaje en pareja · ₡60.000'], 'Estos son los espacios disponibles para el sábado:', ['10:00 a. m.', '11:30 a. m.', '2:00 p. m.'], 'quedó lista para el sábado a las 11:30 a. m.', 'Cita creada en el Google Calendar del spa') },
  pa: { welcome: '¡Hola! Te damos la bienvenida a {name}. ¿En qué te podemos ayudar?',
    barberia: N('Barbería', 'Barberías', 'Barbería San Francisco', 'Hola, ¿tienen espacio mañana para un corte?', 'Agendar cita', '¿Qué servicio buscas?', ['Corte + barba · $25 USD', 'Corte fade · $18 USD', 'Ritual de barba · $15 USD'], 'Estos son los horarios libres para mañana:', AMPM, 'quedó agendada para mañana a las 11:30 a. m.', 'Cita creada en el Google Calendar de la barbería'),
    unas: N('Salón de uñas', 'Salones de uñas', 'Nails Costa del Este', 'Buenas, quiero sacar cita para uñas', 'Agendar cita', '¿Qué servicio buscas?', ['Manicure semipermanente · $28 USD', 'Uñas acrílicas · $55 USD', 'Mani + pedi spa · $50 USD'], 'Estos son los horarios libres para mañana:', ['9:00 a. m.', '11:30 a. m.', '4:00 p. m.'], 'quedó agendada para mañana a las 11:30 a. m.', 'Cita creada en el Google Calendar del salón de uñas'),
    belleza: N('Salón de belleza', 'Salones de belleza', 'Salón Obarrio', 'Hola, ¿cuánto cuesta el lifting de pestañas?', 'Agendar cita', '¿Qué servicio te gustaría?', ['Lifting de pestañas · $45 USD', 'Laminado de cejas · $40 USD', 'Corte + blower · $35 USD'], 'Estos son los horarios libres para el viernes:', ['9:00 a. m.', '11:30 a. m.', '5:00 p. m.'], 'quedó agendada para el viernes a las 11:30 a. m.', 'Cita creada en el Google Calendar del salón'),
    relajacion: N('Spa de relajación', 'Spas de relajación', 'Spa Brisa Marina', 'Hola, ¿cuánto vale un masaje?', 'Agendar cita', '¿Cuál te gustaría?', ['Masaje relajante · $65 USD', 'Piedras calientes · $85 USD', 'Masaje en pareja · $135 USD'], 'Estos son los horarios libres para el sábado:', ['10:00 a. m.', '11:30 a. m.', '2:00 p. m.'], 'quedó agendada para el sábado a las 11:30 a. m.', 'Cita creada en el Google Calendar del spa') },
  latam: { welcome: '¡Hola! Te damos la bienvenida a {name}. ¿En qué te podemos ayudar?',
    barberia: N('Barbería', 'Barberías', 'Barbería Central', 'Hola, ¿tienen espacio mañana para un corte?', 'Agendar cita', '¿Qué servicio buscas?', ['Corte + barba · $20 USD', 'Corte degradado · $14 USD', 'Arreglo de barba · $10 USD'], 'Estos son los horarios libres para mañana:', AMPM, 'quedó agendada para mañana a las 11:30 a. m.', 'Cita creada en el Google Calendar de la barbería'),
    unas: N('Salón de uñas', 'Salones de uñas', 'Nails Studio Aurora', 'Hola, quiero agendar cita para uñas', 'Agendar cita', '¿Qué servicio buscas?', ['Manicure semipermanente · $22 USD', 'Uñas acrílicas · $40 USD', 'Mani + pedi semi · $38 USD'], 'Estos son los horarios libres para mañana:', ['9:00 a. m.', '11:30 a. m.', '4:00 p. m.'], 'quedó agendada para mañana a las 11:30 a. m.', 'Cita creada en el Google Calendar del salón de uñas'),
    belleza: N('Salón de belleza', 'Salones de belleza', 'Salón Esencia', 'Hola, ¿cuánto cuesta el lifting de pestañas?', 'Agendar cita', '¿Qué servicio te gustaría?', ['Lifting de pestañas · $35 USD', 'Laminado de cejas · $30 USD', 'Corte + cepillado · $25 USD'], 'Estos son los horarios libres para el viernes:', ['9:00 a. m.', '11:30 a. m.', '5:00 p. m.'], 'quedó agendada para el viernes a las 11:30 a. m.', 'Cita creada en el Google Calendar del salón'),
    relajacion: N('Spa de relajación', 'Spas de relajación', 'Spa Equilibrio', 'Hola, ¿cuánto cuesta un masaje?', 'Agendar cita', '¿Cuál te gustaría reservar?', ['Masaje relajante · $45 USD', 'Piedras calientes · $60 USD', 'Masaje en pareja · $95 USD'], 'Estos son los horarios libres para el sábado:', ['10:00 a. m.', '11:30 a. m.', '2:00 p. m.'], 'quedó agendada para el sábado a las 11:30 a. m.', 'Cita creada en el Google Calendar del spa') },
  'us-es': { welcome: '¡Hola! Bienvenido a {name}. ¿Cómo te podemos ayudar hoy?',
    barberia: N('Barbería', 'Barberías', 'Barbería La Clásica', 'Hola, ¿tienen espacio mañana para un corte?', 'Hacer una cita', '¿Qué servicio te gustaría?', ['Corte + barba · $55 USD', 'Skin fade · $40 USD', 'Afeitado con toalla caliente · $35 USD'], 'Estos son los horarios libres para mañana:', ['10:00 AM', '11:30 AM', '3:00 PM'], 'quedó confirmada para mañana a las 11:30 AM.', 'Cita creada en el Google Calendar de la barbería'),
    unas: N('Salón de uñas', 'Salones de uñas', 'Nails Lounge Doral', 'Hola, quiero hacer una cita para uñas', 'Hacer una cita', '¿Qué servicio buscas?', ['Gel manicure · $45 USD', 'Uñas acrílicas · $75 USD', 'Mani + pedi spa · $85 USD'], 'Estos son los horarios libres para mañana:', ['9:30 AM', '11:30 AM', '4:00 PM'], 'quedó confirmada para mañana a las 11:30 AM.', 'Cita creada en el Google Calendar del salón de uñas'),
    belleza: N('Salón de belleza', 'Salones de belleza', 'Estudio Brickell', 'Hola, ¿cuánto cuesta el lifting de pestañas?', 'Hacer una cita', '¿Qué servicio te gustaría?', ['Lifting de pestañas · $85 USD', 'Laminado de cejas · $80 USD', 'Corte + blowout · $75 USD'], 'Estos son los horarios libres para el viernes:', ['9:00 AM', '11:30 AM', '5:00 PM'], 'quedó confirmada para el viernes a las 11:30 AM.', 'Cita creada en el Google Calendar del salón'),
    relajacion: N('Spa de relajación', 'Spas de relajación', 'Spa Oasis', 'Hola, ¿cuánto cuesta un masaje?', 'Hacer una cita', '¿Cuál te gustaría reservar?', ['Masaje relajante · $110 USD', 'Piedras calientes · $140 USD', 'Masaje en pareja · $230 USD'], 'Estos son los horarios libres para el sábado:', ['10:00 AM', '11:30 AM', '2:00 PM'], 'quedó confirmada para el sábado a las 11:30 AM.', 'Cita creada en el Google Calendar del spa') },
  us: { welcome: 'Hi! Welcome to {name}. How can we help you today?',
    barberia: N('Barbershop', 'Barbershops', 'Kings Cut Barbershop', 'Hey, do you have anything open tomorrow for a haircut?', 'Book an appointment', 'Which service would you like?', ['Haircut + beard trim · $55', 'Skin fade · $40', 'Hot towel shave · $35'], 'Here are the open times for tomorrow:', ['10:00 AM', '11:30 AM', '3:00 PM'], 'is booked for tomorrow at 11:30 AM.', 'Appointment added to the barbershop’s Google Calendar'),
    unas: N('Nail salon', 'Nail salons', 'Polished Nail Lounge', 'Hi, I’d like to book a nail appointment', 'Book an appointment', 'Which service are you looking for?', ['Gel manicure · $45', 'Acrylic full set · $75', 'Spa mani + pedi · $85'], 'Here are the open times for tomorrow:', ['9:30 AM', '11:30 AM', '4:00 PM'], 'is booked for tomorrow at 11:30 AM.', 'Appointment added to the nail salon’s Google Calendar'),
    belleza: N('Beauty salon', 'Beauty salons', 'Glow Beauty Studio', 'Hi, how much is a lash lift?', 'Book an appointment', 'Which service would you like?', ['Lash lift · $85', 'Brow lamination · $80', 'Haircut + blowout · $75'], 'Here are the open times for Friday:', ['9:00 AM', '11:30 AM', '5:00 PM'], 'is booked for Friday at 11:30 AM.', 'Appointment added to the salon’s Google Calendar'),
    relajacion: N('Day spa', 'Day spas', 'Serenity Day Spa', 'Hi, how much is a massage?', 'Book an appointment', 'What would you like to book?', ['Relaxation massage · $110', 'Hot stone massage · $140', 'Couples massage · $230'], 'Here are the open times for Saturday:', ['10:00 AM', '11:30 AM', '2:00 PM'], 'is booked for Saturday at 11:30 AM.', 'Appointment added to the spa’s Google Calendar') },

};
DEMO.intl = {
  welcome: DEMO.us.welcome,
  barberia: N('Barbershop', 'Barbershops', 'Prime Cut Barbers', 'Hi, do you have anything free tomorrow for a haircut?', 'Book an appointment', 'Which service would you like?', ['Haircut + beard trim · $30', 'Skin fade · $22', 'Hot towel shave · $20'], 'Here are the open times for tomorrow:', ['10:00', '11:30', '15:00'], 'is booked for tomorrow at 11:30.', 'Appointment added to the barbershop’s Google Calendar'),
  unas: DEMO.us.unas, belleza: DEMO.us.belleza, relajacion: DEMO.us.relajacion
};

/* ---------- Países ---------- */
function L(code, name, flag, lang, hreflang, ogLocale, area, demoCurrency, phoneWord, pricing, payment, faqPay, extra) {
  var o = { code: code, name: name, flag: flag, lang: lang, hreflang: hreflang, ogLocale: ogLocale, areaServed: area, demoCurrency: demoCurrency, phoneWord: phoneWord, pricing: pricing, payment: payment, faqPay: faqPay, demo: DEMO[code] };
  for (var k in (extra || {})) o[k] = extra[k];
  return o;
}
function esLatam(code, name, flag, hreflang, og, area, cur, place) {
  return L(code, name, flag, 'es', hreflang, og, area, cur, 'celular', latamUSD(), PADDLE.es, faqPayPaddle('es', place || name));
}

var LOCALES = {
  co: L('co', 'Colombia', '🇨🇴', 'es', 'es-CO', 'es_CO', 'CO', 'COP', 'celular', {
      currency: 'COP', extra: '$10.000 COP', amounts: { basico: 29999, pro: 49999 }, heroFrom: '$29.999 COP', heroUnit: 'al mes', heroDia: 'Menos de $1.000 COP al día', heroSub: 'Plan Básico: $29.999 COP · Plan Pro: $49.999 COP',
      basico: plan('$29.999', 'COP al mes', 'menos de $1.000 COP al día', '$329.989', '$359.988', '1 mes gratis'),
      pro: plan('$49.999', 'COP al mes', 'para negocios con equipo', '$549.989', '$599.988', '1 mes gratis') },
    { gateway: 'Wompi', title: 'Pagos seguros con Wompi', description: 'Cada mes te enviamos por WhatsApp tu link de pago. Lo procesa <strong>Wompi, la pasarela de pagos de Bancolombia</strong>: Franco IA nunca ve ni guarda los datos de tu tarjeta. Apenas se aprueba el pago, tu plan se renueva solo.', chips: ['Tarjeta débito o crédito', 'PSE', 'Nequi', 'Bancolombia'], ctaLabel: '¿Ya eres cliente? Paga tu plan ›', ctaHref: '/pagar.html', note: 'Sin permanencia: cancelas cuando quieras y no se te vuelve a cobrar.' },
    'Tu primer mes es gratis, con el servicio completo. Si te gusta, pagas tu plan antes de que termine (si pagas antes, el mes pagado empieza cuando termine el gratis). Después, cada mes te enviamos por WhatsApp un link de pago seguro de Wompi (la pasarela de Bancolombia): pagas con tarjeta, PSE, Nequi o Bancolombia y tu plan se renueva solo. También puedes pagar cuando quieras en francoia.com/pagar.html.',
    { finalPrices: true, payPage: true,
      // Colombia: primer mes gratis con el servicio completo, como en todos los países (decisión del 12/12/2026), y garantía de 7 días después de cada pago.
      small: 'Configuración incluida · Primer mes gratis con el servicio completo · Sin permanencia · API oficial de WhatsApp Business',
      refundNote: 'Reembolso completo si lo pides dentro de los 7 días siguientes a cualquier pago.',
      faqOverride: { '¿Y si no me convence?': 'Lo usas un mes gratis con el servicio completo antes de pagar. Y después de cada pago, te devolvemos el 100 % si lo pides dentro de los 7 días siguientes, sin preguntas.' } }),
  mx: esLatam('mx', 'México', '🇲🇽', 'es-MX', 'es_MX', 'MX', 'MXN'),
  cl: esLatam('cl', 'Chile', '🇨🇱', 'es-CL', 'es_CL', 'CL', 'CLP'),
  uy: esLatam('uy', 'Uruguay', '🇺🇾', 'es-UY', 'es_UY', 'UY', 'UYU'),
  cr: esLatam('cr', 'Costa Rica', '🇨🇷', 'es-CR', 'es_CR', 'CR', 'CRC'),
  pa: esLatam('pa', 'Panamá', '🇵🇦', 'es-PA', 'es_PA', 'PA', 'USD'),
  latam: esLatam('latam', 'Latinoamérica', '🌎', 'es-419', 'es_LA', '419', 'USD', 'tu país'),
  us: L('us', 'United States', '🇺🇸', 'en-US', 'en-US', 'en_US', 'US', 'USD', 'phone', usUSDen(), PADDLE['en-US'], faqPayPaddle('en-US'), { switchTo: { code: 'us-es', label: 'Español' }, countryLabel: 'the U.S.' }),
  'us-es': L('us-es', 'EE. UU. (español)', '🇺🇸', 'es', 'es-US', 'es_US', 'US', 'USD', 'celular', usUSDes(), PADDLE.es, faqPayPaddle('es', 'EE. UU.'), { switchTo: { code: 'us', label: 'English' }, countryLabel: 'EE. UU.' }),
  intl: L('intl', 'International', '🌐', 'en-US', 'en', 'en_US', 'Worldwide', 'USD', 'phone', usUSDen(), PADDLE['en-US'], faqPayPaddle('en-US'), { countryLabel: 'my country' })
};

/* ---------- Detección de país ---------- */
function resolveCountry(code) {
  if (!code) return CONFIG.defaultCountry;
  var clean = String(code).trim().toLowerCase();
  if (clean === 'gb') clean = 'uk';
  return LOCALES[clean] ? clean : CONFIG.defaultCountry;
}

function langs() {
  try {
    var l = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
    return l.map(function (x) { return String(x || '').toLowerCase(); });
  } catch (e) { return []; }
}

function blockedZone(tz) {
  // Fuera de América (salvo Hawái), Chile, Argentina y Brasil: aún no disponible.
  if (/^(Asia|Africa|Australia|Indian|Antarctica)\//.test(tz)) return true;
  if (/^Pacific\//.test(tz) && ['Pacific/Honolulu', 'Pacific/Galapagos'].indexOf(tz) === -1) return true;
  if (/^America\/Argentina\//.test(tz) || ['America/Buenos_Aires', 'America/Santiago', 'America/Punta_Arenas', 'America/Coyhaique', 'America/Sao_Paulo', 'America/Bahia', 'America/Fortaleza', 'America/Recife', 'America/Belem', 'America/Maceio', 'America/Araguaina', 'America/Santarem', 'America/Manaus', 'America/Cuiaba', 'America/Campo_Grande', 'America/Porto_Velho', 'America/Boa_Vista', 'America/Rio_Branco', 'America/Eirunepe', 'America/Noronha'].indexOf(tz) !== -1) return true;
  return /^Europe\//.test(tz) || ['Atlantic/Canary', 'Atlantic/Azores', 'Atlantic/Madeira', 'Atlantic/Reykjavik', 'Atlantic/Faroe', 'Africa/Ceuta', 'America/Lima', 'America/Caracas', 'America/Managua', 'America/Havana'].indexOf(tz) !== -1;
}

/* Devuelve el código del país, o 'blocked' si es un país donde aún no vendemos. */
function detectCountry() {
  try {
    var saved = localStorage.getItem('fia_country');
    if (saved && LOCALES[saved]) return saved;
  } catch (e) {}

  var ls = langs();
  var spanish = ls.length && ls[0].indexOf('es') === 0;

  try {
    var tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz) {
      if (blockedZone(tz)) return 'blocked';
      var keys = Object.keys(CONFIG.timezones);
      for (var i = 0; i < keys.length; i++) {
        if (CONFIG.timezones[keys[i]].indexOf(tz) !== -1) {
          if (keys[i] === 'us' && spanish) return 'us-es';
          return keys[i];
        }
      }
    }
  } catch (e) {}

  for (var j = 0; j < ls.length; j++) {
    var parts = ls[j].split('-'), lang = parts[0], region = parts[1] || '';
    if (region && CONFIG.blockedRegions.indexOf(region) !== -1) return 'blocked';
    if (lang === 'es') {
      if (region === 'us') return 'us-es';
      if (LOCALES[region] && LOCALES[region].lang === 'es') return region;
      if (region === 'gq') return 'intl';
      return 'latam';
    }
    if (lang === 'it' || lang === 'pt') return 'blocked';
    if (lang === 'en') return region === 'us' ? 'us' : 'intl';
  }
  return CONFIG.defaultCountry;
}

function ui(loc) { return UI[loc.lang] || UI.es; }

root.FRANCO_CONFIG = CONFIG;
root.FRANCO_LOCALES = LOCALES;
root.FRANCO_UI = UI;
root.FRANCO_TEXT = ui;
root.FRANCO_RESOLVE_COUNTRY = resolveCountry;
root.FRANCO_DETECT_COUNTRY = detectCountry;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FRANCO_CONFIG: CONFIG, FRANCO_LOCALES: LOCALES, FRANCO_UI: UI, resolveCountry: resolveCountry, detectCountry: detectCountry, text: ui };
}
})(typeof window !== 'undefined' ? window : globalThis);
