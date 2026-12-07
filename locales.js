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
  order: ['co', 'mx', 'es', 'cl', 'uy', 'cr', 'pa', 'pe', 'latam', 'us', 'us-es', 'uk', 'it', 'intl'],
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
    es: ['Europe/Madrid', 'Atlantic/Canary', 'Africa/Ceuta'],
    cl: ['America/Santiago', 'America/Punta_Arenas', 'Pacific/Easter', 'America/Coyhaique'],
    uy: ['America/Montevideo'],
    cr: ['America/Costa_Rica'],
    pa: ['America/Panama'],
    pe: ['America/Lima'],
    latam: ['America/Argentina/Buenos_Aires', 'America/Argentina/Cordoba', 'America/Argentina/Salta', 'America/Argentina/Jujuy', 'America/Argentina/Tucuman', 'America/Argentina/Catamarca', 'America/Argentina/La_Rioja', 'America/Argentina/San_Juan', 'America/Argentina/Mendoza', 'America/Argentina/San_Luis', 'America/Argentina/Rio_Gallegos', 'America/Argentina/Ushuaia', 'America/Buenos_Aires', 'America/Guayaquil', 'Pacific/Galapagos', 'America/Caracas', 'America/La_Paz', 'America/Asuncion', 'America/Guatemala', 'America/Tegucigalpa', 'America/El_Salvador', 'America/Managua', 'America/Santo_Domingo', 'America/Havana', 'Africa/Malabo'],
    'us-es': ['America/Puerto_Rico'],
    us: ['America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'America/Phoenix', 'America/Anchorage', 'Pacific/Honolulu', 'America/Detroit', 'America/Indiana/Indianapolis', 'America/Kentucky/Louisville', 'America/Boise', 'America/Juneau', 'America/Adak', 'America/Indiana/Knox', 'America/Menominee', 'America/North_Dakota/Center'],
    uk: ['Europe/London', 'Europe/Belfast', 'Europe/Guernsey', 'Europe/Jersey', 'Europe/Isle_of_Man'],
    it: ['Europe/Rome', 'Europe/Vatican', 'Europe/San_Marino']
  },
  legal: {
    es: { terms: '/terminos.html', privacy: '/politica-datos.html', refunds: '/reembolsos.html', deletion: '/eliminar-datos.html' },
    en: { terms: '/en/terms.html', privacy: '/en/privacy.html', refunds: '/en/refunds.html', deletion: '/en/data-deletion.html' },
    it: { terms: '/it/termini.html', privacy: '/it/privacy.html', refunds: '/it/rimborsi.html', deletion: '/it/eliminazione-dati.html' }
  }
};

/* ---------- Textos de la página, por idioma ---------- */
var UI = {
  es: {
    legal: 'es',
    nav: { demo: 'Demo', plans: 'Planes', faq: 'Preguntas', pay: 'Pagar', contact: 'Escríbenos', country: 'Seleccionar país' },
    logoAlt: 'Logo de Franco IA',
    h1: 'Tu WhatsApp, atendiendo solo.',
    heroSub: 'Mismo número. Responde, agenda y confirma citas mientras tú trabajas.',
    idealFor: 'Ideal para:',
    from: 'Desde',
    seePlans: 'Ver los planes ›',
    demoCta: 'Mira la demo con tu negocio',
    advisor: 'Hablar con un asesor ›',
    small: 'Configuración incluida · Lo pruebas antes de encenderlo · Sin permanencia · API oficial de WhatsApp Business',
    featuresTitle: 'Atiende por ti.',
    featuresTitle2: 'Sin que mires el {phone}.',
    f1t: 'Responde al instante.', f1p: 'Precios, horarios, ubicación y servicios. No pierdes clientes: nadie se queda esperando, sin importar la hora.',
    f2t: 'Agenda en tu calendario.', f2p: 'Ofrece solo horarios libres de tu Google Calendar, crea la cita y le recuerda al cliente.',
    f3t: 'Tú sigues al mando.', f3p: 'Tu WhatsApp sigue en tu {phone}. Contestas cuando quieras y el asistente se hace a un lado.',
    stepsTitle: 'Listo en tres pasos.',
    s1t: 'Conectas tu WhatsApp.', s1p: 'El mismo número que ya conocen tus clientes.',
    s2t: 'Conectas tu calendario.', s2p: 'Entras con tu cuenta de Google. Nada más.',
    s3t: 'Respondes 7 preguntas.', s3p: 'Servicios, precios y horario, por WhatsApp. Tu asistente queda listo al instante.',
    plansTitle: 'Dos planes. Sin permanencia.',
    basic: 'Básico', pro: 'Pro', setup: 'Configuración incluida', annual: 'Pago anual',
    basicFeatures: ['Atención en tu mismo número', 'Citas en tu Google Calendar', 'Un profesional o agenda', 'Menú del dueño: promociones y días cerrados', 'Sin cobros aparte por mensajes', 'Cancelas cuando quieras'],
    proFeatures: ['Todo lo del plan Básico', 'Varios profesionales, cada uno con su agenda', 'Recordatorios de cita a tus clientes', 'Avisos a tus clientes en cualquier momento', 'Reporte mensual de citas y servicios'],
    wantBasic: 'Quiero mi asistente', wantPro: 'Quiero el plan Pro',
    refundNote: 'Reembolso completo si lo pides dentro de los 14 días siguientes a cualquier pago.',
    faqTitle: 'Preguntas frecuentes.',
    faq: [
      ['¿Tengo que cambiar de número?', 'No es necesario. Lo importante es que uses WhatsApp Business, ya sea en tu número personal, el de tu negocio o una línea nueva. Lo sigues manejando desde tu {phone}.'],
      ['¿Puedo atender personalmente a un cliente?', 'Sí. Cuando respondes desde tu WhatsApp, el asistente pausa sus respuestas en esa conversación para que la atiendas tú, sin interrupciones.'],
      ['¿Necesito Facebook?', 'Solo para conectar tu WhatsApp, una vez: Meta pide entrar con el Facebook que ya usas para confirmar que el número es tuyo. Si no tienes, te acompañamos.'],
      ['¿Cómo pago?', '{pay}'],
      ['¿Cómo cierro uno o varios días?', 'Desde tu menú en WhatsApp, en «Cerrar días», eliges las fechas y el asistente no agenda esos días.'],
      ['¿Y si no me convence?', 'Te devolvemos el 100 % si lo pides dentro de los 14 días siguientes a cualquier pago, sin preguntas.'],
      ['¿Puedo cancelar?', 'Cuando quieras. No hay permanencia ni multas.']
    ],
    ctaTitle: 'Tu negocio no debería depender de que estés pegado al {phone}.',
    ctaWrite: 'Escríbenos por WhatsApp', ctaDemo: 'Mira la demo ›',
    footer: { terms: 'Términos y condiciones', privacy: 'Política de datos', refunds: 'Reembolsos', deletion: 'Eliminar mis datos' },
    wa: { info: 'Hola, quiero información de Franco IA para mi negocio en {country}', basic: 'Hola, quiero el plan Básico de Franco IA ({country})', pro: 'Hola, quiero el plan Pro de Franco IA ({country})', demo: 'Hola, quiero el asistente de WhatsApp para {name} ({country})' },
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
    nav: { demo: 'Demo', plans: 'Pricing', faq: 'FAQ', pay: 'Pay', contact: 'Message us', country: 'Choose your country' },
    logoAlt: 'Franco IA logo',
    h1: 'Your WhatsApp, on autopilot.',
    heroSub: 'Same number. It answers, books and confirms appointments while you work.',
    idealFor: 'Built for:',
    from: 'From',
    seePlans: 'See pricing ›',
    demoCta: 'Try the demo with your business',
    advisor: 'Talk to us ›',
    small: 'Setup included · Test it before you go live · No contract · Official WhatsApp Business API',
    featuresTitle: 'It handles your customers.',
    featuresTitle2: 'You don’t have to check your {phone}.',
    f1t: 'Instant replies.', f1p: 'Prices, hours, location and services. No missed customers: nobody is left waiting, day or night.',
    f2t: 'Books into your calendar.', f2p: 'It only offers open times from your Google Calendar, books the appointment and reminds the customer.',
    f3t: 'You stay in charge.', f3p: 'WhatsApp stays on your {phone}. Jump into any chat and the assistant steps aside.',
    stepsTitle: 'Live in three steps.',
    s1t: 'Connect your WhatsApp.', s1p: 'The same number your customers already know.',
    s2t: 'Connect your calendar.', s2p: 'Sign in with your Google account. That’s it.',
    s3t: 'Answer 7 questions.', s3p: 'Services, prices and hours, right in WhatsApp. Your assistant is ready right away.',
    plansTitle: 'Two plans. No contract.',
    basic: 'Basic', pro: 'Pro', setup: 'Setup included', annual: 'Pay yearly',
    basicFeatures: ['Works on your existing number', 'Appointments in Google Calendar', 'One staff member or calendar', 'Owner menu: promos and days off', 'No extra charges per message', 'Cancel anytime'],
    proFeatures: ['Everything in Basic', 'Multiple staff, each with their own calendar', 'Appointment reminders for your customers', 'Send updates to customers anytime', 'Monthly report of appointments and services'],
    wantBasic: 'Get my assistant', wantPro: 'Get the Pro plan',
    refundNote: 'Full refund if you ask within 14 days of any payment.',
    faqTitle: 'Frequently asked questions.',
    faq: [
      ['Do I need a new number?', 'No. All you need is WhatsApp Business — on your personal number, your business line or a new one. You keep using it on your {phone}.'],
      ['Can I still answer customers myself?', 'Yes. As soon as you reply from your WhatsApp, the assistant pauses in that chat so you can take over without interruptions.'],
      ['Do I need Facebook?', 'Only once, to connect WhatsApp: Meta asks you to log in with the Facebook account you already use to confirm the number is yours. No account? We’ll walk you through it.'],
      ['How do I pay?', '{pay}'],
      ['How do I close for a day or more?', 'From your WhatsApp menu, tap “Close days”, pick the dates and the assistant won’t book anything on them.'],
      ['What if it’s not for me?', 'We refund 100% if you ask within 14 days of any payment. No questions asked.'],
      ['Can I cancel?', 'Anytime. No contract, no cancellation fees.']
    ],
    ctaTitle: 'Your business shouldn’t depend on you being glued to your {phone}.',
    ctaWrite: 'Message us on WhatsApp', ctaDemo: 'Watch the demo ›',
    footer: { terms: 'Terms of Service', privacy: 'Privacy Policy', refunds: 'Refund Policy', deletion: 'Delete my data' },
    wa: { info: 'Hi, I’d like to learn more about Franco IA for my business in {country}', basic: 'Hi, I’d like the Franco IA Basic plan ({country})', pro: 'Hi, I’d like the Franco IA Pro plan ({country})', demo: 'Hi, I’d like the WhatsApp assistant for {name} ({country})' },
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
  },

  'en-GB': {
    legal: 'en',
    nav: { demo: 'Demo', plans: 'Pricing', faq: 'FAQs', pay: 'Pay', contact: 'Message us', country: 'Choose your country' },
    logoAlt: 'Franco IA logo',
    h1: 'Your WhatsApp, on autopilot.',
    heroSub: 'Same number. It replies, books and confirms appointments while you get on with the job.',
    idealFor: 'Made for:',
    from: 'From',
    seePlans: 'See pricing ›',
    demoCta: 'Try the demo with your business',
    advisor: 'Speak to us ›',
    small: 'Set-up included · Test it before you go live · No contract · Official WhatsApp Business API',
    featuresTitle: 'It looks after your customers.',
    featuresTitle2: 'No need to keep checking your {phone}.',
    f1t: 'Replies straight away.', f1p: 'Prices, opening hours, location and services. No lost customers: nobody is left waiting, whatever the time.',
    f2t: 'Books into your diary.', f2p: 'It only offers free slots from your Google Calendar, books the appointment and reminds the customer.',
    f3t: 'You’re still in charge.', f3p: 'WhatsApp stays on your {phone}. Reply whenever you like and the assistant steps aside.',
    stepsTitle: 'Up and running in three steps.',
    s1t: 'Connect your WhatsApp.', s1p: 'The same number your customers already have.',
    s2t: 'Connect your calendar.', s2p: 'Sign in with your Google account. That’s all.',
    s3t: 'Answer 7 questions.', s3p: 'Services, prices and opening hours, over WhatsApp. Your assistant is ready straight away.',
    plansTitle: 'Two plans. No contract.',
    basic: 'Basic', pro: 'Pro', setup: 'Set-up included', annual: 'Pay annually',
    basicFeatures: ['Works on your existing number', 'Appointments in Google Calendar', 'One staff member or diary', 'Owner menu: offers and days off', 'No extra charges per message', 'Cancel at any time'],
    proFeatures: ['Everything in Basic', 'Several staff, each with their own diary', 'Appointment reminders for your customers', 'Send updates to customers at any time', 'Monthly report of appointments and services'],
    wantBasic: 'Get my assistant', wantPro: 'Get the Pro plan',
    refundNote: 'Full refund if you ask within 14 days of any payment.',
    faqTitle: 'Frequently asked questions.',
    faq: [
      ['Do I need a new number?', 'No. You just need WhatsApp Business — on your personal number, your business line or a new one. You carry on using it on your {phone}.'],
      ['Can I still reply to customers myself?', 'Yes. As soon as you reply from your WhatsApp, the assistant pauses in that chat so you can take over without interruptions.'],
      ['Do I need Facebook?', 'Only once, to connect WhatsApp: Meta asks you to log in with the Facebook account you already use to confirm the number is yours. Haven’t got one? We’ll help you through it.'],
      ['How do I pay?', '{pay}'],
      ['How do I close for a day or longer?', 'From your WhatsApp menu, tap “Close days”, choose the dates and the assistant won’t take bookings on them.'],
      ['What if it isn’t right for me?', 'We refund 100% if you ask within 14 days of any payment. No questions asked.'],
      ['Can I cancel?', 'At any time. No contract and no cancellation fees.']
    ],
    ctaTitle: 'Your business shouldn’t depend on you being glued to your {phone}.',
    ctaWrite: 'Message us on WhatsApp', ctaDemo: 'Watch the demo ›',
    footer: { terms: 'Terms and Conditions', privacy: 'Privacy Policy', refunds: 'Refund Policy', deletion: 'Delete my data' },
    wa: { info: 'Hi, I’d like to find out more about Franco IA for my business in the {country}', basic: 'Hi, I’d like the Franco IA Basic plan ({country})', pro: 'Hi, I’d like the Franco IA Pro plan ({country})', demo: 'Hi, I’d like the WhatsApp assistant for {name} ({country})' },
    taxNote: 'VAT is added at checkout where applicable.',
    demo: {
      title: 'Demo', kicker: 'Demo', h1: 'See how it would look after your business.',
      sub: 'Choose your type of business, type its name and watch a full conversation from start to finish.',
      type: '1. Type of business', name: '2. Business name', example: 'e.g. ',
      start: 'See it in action', again: 'Replay demo', empty: 'Choose your type of business and tap “See it in action”.',
      online: 'online', typing: 'typing…', back: 'Back to home', country: 'Choose demo country',
      done: 'All of this happened without anyone touching a {phone}.', want: 'I want this for {name}',
      prices: 'See prices', location: 'Location', ready: 'All done. Your {service} {done}'
    }
  },

  it: {
    legal: 'it',
    nav: { demo: 'Demo', plans: 'Prezzi', faq: 'Domande', pay: 'Paga', contact: 'Scrivici', country: 'Scegli il Paese' },
    logoAlt: 'Logo di Franco IA',
    h1: 'Il tuo WhatsApp risponde da solo.',
    heroSub: 'Stesso numero. Risponde, prenota e conferma gli appuntamenti mentre lavori.',
    idealFor: 'Pensato per:',
    from: 'Da',
    seePlans: 'Vedi i piani ›',
    demoCta: 'Prova la demo con la tua attività',
    advisor: 'Parla con noi ›',
    small: 'Configurazione inclusa · Lo provi prima di attivarlo · Nessun vincolo · API ufficiale di WhatsApp Business',
    featuresTitle: 'Risponde al posto tuo.',
    featuresTitle2: 'Senza guardare il {phone}.',
    f1t: 'Risponde subito.', f1p: 'Prezzi, orari, indirizzo e servizi. Non perdi clienti: nessuno resta ad aspettare, a qualsiasi ora.',
    f2t: 'Prenota nella tua agenda.', f2p: 'Propone solo gli orari liberi del tuo Google Calendar, fissa l’appuntamento e lo ricorda al cliente.',
    f3t: 'Decidi sempre tu.', f3p: 'WhatsApp resta sul tuo {phone}. Rispondi quando vuoi e l’assistente si fa da parte.',
    stepsTitle: 'Pronto in tre passaggi.',
    s1t: 'Colleghi il tuo WhatsApp.', s1p: 'Lo stesso numero che i tuoi clienti conoscono già.',
    s2t: 'Colleghi il calendario.', s2p: 'Accedi con il tuo account Google. Nient’altro.',
    s3t: 'Rispondi a 7 domande.', s3p: 'Servizi, prezzi e orari, direttamente su WhatsApp. Il tuo assistente è pronto all’istante.',
    plansTitle: 'Due piani. Nessun vincolo.',
    basic: 'Base', pro: 'Pro', setup: 'Configurazione inclusa', annual: 'Pagamento annuale',
    basicFeatures: ['Funziona sul tuo numero di sempre', 'Appuntamenti su Google Calendar', 'Un professionista o un’agenda', 'Menu del titolare: promozioni e giorni di chiusura', 'Nessun costo extra per i messaggi', 'Disdici quando vuoi'],
    proFeatures: ['Tutto il piano Base', 'Più professionisti, ognuno con la sua agenda', 'Promemoria degli appuntamenti ai clienti', 'Avvisi ai clienti in qualsiasi momento', 'Report mensile di appuntamenti e servizi'],
    wantBasic: 'Voglio il mio assistente', wantPro: 'Voglio il piano Pro',
    refundNote: 'Rimborso completo se lo richiedi entro 14 giorni da qualsiasi pagamento.',
    faqTitle: 'Domande frequenti.',
    faq: [
      ['Devo cambiare numero?', 'No. Ti basta usare WhatsApp Business, sul tuo numero personale, su quello dell’attività o su una linea nuova. Continui a gestirlo dal tuo {phone}.'],
      ['Posso rispondere io a un cliente?', 'Sì. Appena rispondi dal tuo WhatsApp, l’assistente mette in pausa quella conversazione e puoi seguirla tu, senza interruzioni.'],
      ['Mi serve Facebook?', 'Solo una volta, per collegare WhatsApp: Meta ti chiede di accedere con il Facebook che usi già per confermare che il numero è tuo. Se non ce l’hai, ti aiutiamo noi.'],
      ['Come pago?', '{pay}'],
      ['Come chiudo uno o più giorni?', 'Dal tuo menu su WhatsApp, in «Chiudi giorni», scegli le date e l’assistente non prende appuntamenti in quei giorni.'],
      ['E se non mi convince?', 'Ti rimborsiamo il 100% se lo chiedi entro 14 giorni da qualsiasi pagamento, senza domande.'],
      ['Posso disdire?', 'Quando vuoi. Nessun vincolo e nessuna penale.']
    ],
    ctaTitle: 'La tua attività non dovrebbe dipendere dal tuo {phone}.',
    ctaWrite: 'Scrivici su WhatsApp', ctaDemo: 'Guarda la demo ›',
    footer: { terms: 'Termini e condizioni', privacy: 'Informativa privacy', refunds: 'Rimborsi', deletion: 'Elimina i miei dati' },
    wa: { info: 'Ciao, vorrei informazioni su Franco IA per la mia attività in {country}', basic: 'Ciao, vorrei il piano Base di Franco IA ({country})', pro: 'Ciao, vorrei il piano Pro di Franco IA ({country})', demo: 'Ciao, vorrei l’assistente WhatsApp per {name} ({country})' },
    taxNote: 'L’IVA applicabile viene calcolata al momento del pagamento.',
    demo: {
      title: 'Demo', kicker: 'Demo', h1: 'Guarda come seguirebbe la tua attività.',
      sub: 'Scegli il tipo di attività, scrivi il nome e guarda una conversazione dall’inizio alla fine.',
      type: '1. Tipo di attività', name: '2. Nome dell’attività', example: 'Es.: ',
      start: 'Guarda come risponde', again: 'Ripeti la demo', empty: 'Scegli il tipo di attività e tocca “Guarda come risponde”.',
      online: 'online', typing: 'sta scrivendo…', back: 'Torna alla home', country: 'Scegli il Paese della demo',
      done: 'Tutto questo è successo senza che nessuno toccasse il {phone}.', want: 'Lo voglio per {name}',
      prices: 'Vedi prezzi', location: 'Dove siamo', ready: 'Fatto. Il tuo appuntamento per {service} {done}'
    }
  }
};

/* ---------- Precios ---------- */
function plan(price, period, sub, annualPrice, annualFull, annualLabel) {
  return { price: price, period: period, sub: sub, annualPrice: annualPrice, annualFull: annualFull, annualLabel: annualLabel };
}
function latamUSD() {
  return { currency: 'USD', amounts: { basico: 15, pro: 25 }, heroFrom: '$15 USD', heroUnit: 'al mes + impuestos', heroSub: 'Plan Básico: $15 USD · Plan Pro: $25 USD (+ impuestos)',
    basico: plan('$15 USD', 'al mes + impuestos', 'para un profesional o agenda', '$165 USD', '$180 USD', '1 mes gratis'),
    pro: plan('$25 USD', 'al mes + impuestos', 'para negocios con equipo', '$275 USD', '$300 USD', '1 mes gratis') };
}
function usUSDes() {
  return { currency: 'USD', amounts: { basico: 17, pro: 27 }, heroFrom: '$17 USD', heroUnit: 'al mes + impuestos', heroSub: 'Plan Básico: $17 USD · Plan Pro: $27 USD (+ impuestos)',
    basico: plan('$17 USD', 'al mes + impuestos', 'para un profesional o agenda', '$187 USD', '$204 USD', '1 mes gratis'),
    pro: plan('$27 USD', 'al mes + impuestos', 'para negocios con equipo', '$297 USD', '$324 USD', '1 mes gratis') };
}
function usUSDen() {
  return { currency: 'USD', amounts: { basico: 17, pro: 27 }, heroFrom: '$17', heroUnit: 'a month + tax', heroSub: 'Basic: $17/mo · Pro: $27/mo (plus sales tax)',
    basico: plan('$17', 'per month + tax', 'for one staff member or calendar', '$187', '$204', '1 month free'),
    pro: plan('$27', 'per month + tax', 'for businesses with a team', '$297', '$324', '1 month free') };
}
function ukGBP() {
  return { currency: 'GBP', amounts: { basico: 15, pro: 24 }, heroFrom: '£15', heroUnit: 'a month + VAT', heroSub: 'Basic: £15 a month · Pro: £24 a month (plus VAT)',
    basico: plan('£15', 'per month + VAT', 'for one staff member or diary', '£165', '£180', '1 month free'),
    pro: plan('£24', 'per month + VAT', 'for businesses with a team', '£264', '£288', '1 month free') };
}
function esEUR() {
  return { currency: 'EUR', amounts: { basico: 17, pro: 27 }, heroFrom: '17 €', heroUnit: 'al mes + IVA', heroSub: 'Plan Básico: 17 €/mes · Plan Pro: 27 €/mes (+ IVA)',
    basico: plan('17 €', 'al mes + IVA', 'para un profesional o agenda', '187 €', '204 €', '1 mes gratis'),
    pro: plan('27 €', 'al mes + IVA', 'para negocios con equipo', '297 €', '324 €', '1 mes gratis') };
}
function itEUR() {
  return { currency: 'EUR', amounts: { basico: 17, pro: 27 }, heroFrom: '17 €', heroUnit: 'al mese + IVA', heroSub: 'Piano Base: 17 €/mese · Piano Pro: 27 €/mese (+ IVA)',
    basico: plan('17 €', 'al mese + IVA', 'per un professionista o un’agenda', '187 €', '204 €', '1 mese gratis'),
    pro: plan('27 €', 'al mese + IVA', 'per attività con più persone', '297 €', '324 €', '1 mese gratis') };
}

/* ---------- Pagos ---------- */
var PADDLE = {
  es: { gateway: 'Paddle', title: 'Pagos seguros con Paddle', description: 'Cada mes te enviamos por WhatsApp tu link de pago. Lo procesa <strong>Paddle</strong>, nuestro distribuidor autorizado (Merchant of Record): Franco IA nunca ve ni guarda los datos de tu tarjeta. Apenas se aprueba el pago, tu plan se renueva solo.', chips: ['Tarjeta débito o crédito', 'Apple Pay', 'Google Pay'], note: 'Sin permanencia: cancelas cuando quieras y no se te vuelve a cobrar.' },
  'en-US': { gateway: 'Paddle', title: 'Secure payments with Paddle', description: 'Each month we send your payment link on WhatsApp. Payments are processed by <strong>Paddle</strong>, our authorized reseller and Merchant of Record: Franco IA never sees or stores your card details. As soon as the payment goes through, your plan renews automatically.', chips: ['Debit or credit card', 'Apple Pay', 'Google Pay'], note: 'No contract: cancel anytime and you won’t be charged again.' },
  'en-GB': { gateway: 'Paddle', title: 'Secure payments with Paddle', description: 'Each month we send your payment link on WhatsApp. Payments are handled by <strong>Paddle</strong>, our authorised reseller and Merchant of Record: Franco IA never sees or stores your card details. As soon as the payment goes through, your plan renews automatically.', chips: ['Debit or credit card', 'Apple Pay', 'Google Pay'], note: 'No contract: cancel at any time and you won’t be charged again.' },
  it: { gateway: 'Paddle', title: 'Pagamenti sicuri con Paddle', description: 'Ogni mese ti inviamo su WhatsApp il link di pagamento. Lo gestisce <strong>Paddle</strong>, il nostro rivenditore autorizzato (Merchant of Record): Franco IA non vede né conserva i dati della tua carta. Appena il pagamento va a buon fine, il piano si rinnova da solo.', chips: ['Carta di debito o credito', 'Apple Pay', 'Google Pay'], note: 'Nessun vincolo: disdici quando vuoi e non ti addebitiamo più nulla.' }
};
function faqPayPaddle(lang, country) {
  if (lang === 'es') return 'Pagas el primer mes cuando tu asistente ya está configurado y lo probaste, justo antes de encenderlo para tus clientes. Después, cada mes te enviamos por WhatsApp un link de pago seguro de Paddle: pagas con tarjeta débito o crédito, Apple Pay o Google Pay y tu plan se renueva solo. Los impuestos aplicables en ' + country + ' se calculan al pagar.';
  if (lang === 'it') return 'Paghi il primo mese quando il tuo assistente è già configurato e l’hai provato, subito prima di attivarlo per i clienti. Poi, ogni mese, ti inviamo su WhatsApp un link di pagamento sicuro di Paddle: paghi con carta di debito o credito, Apple Pay o Google Pay e il piano si rinnova da solo. L’IVA viene calcolata al pagamento.';
  if (lang === 'en-GB') return 'You pay for the first month once your assistant is set up and you’ve tested it, just before it goes live for your customers. After that, each month we send you a secure Paddle payment link on WhatsApp: pay by debit or credit card, Apple Pay or Google Pay and your plan renews automatically. VAT is added at checkout where applicable.';
  return 'You pay for the first month once your assistant is set up and you’ve tested it, right before it goes live for your customers. After that, each month we send you a secure Paddle payment link on WhatsApp: pay with a debit or credit card, Apple Pay or Google Pay and your plan renews automatically. Any applicable sales tax is calculated at checkout.';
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
  es: { welcome: '¡Hola! Te damos la bienvenida a {name}. ¿En qué te podemos ayudar?',
    barberia: N('Barbería', 'Barberías', 'Barbería Chamberí', 'Hola, ¿tenéis hueco mañana para un corte?', 'Reservar cita', '¿Qué servicio te gustaría?', ['Corte + barba · 28 €', 'Corte degradado · 20 €', 'Arreglo de barba · 16 €'], 'Estos son los horarios libres para mañana:', ['10:00 h', '11:30 h', '17:00 h'], 'ha quedado reservada para mañana a las 11:30 h.', 'Cita creada en el Google Calendar de la barbería'),
    unas: N('Salón de uñas', 'Salones de uñas', 'Uñas Atelier Madrid', 'Hola, quiero pedir cita para hacerme las uñas', 'Reservar cita', '¿Qué servicio buscas?', ['Esmaltado semipermanente · 25 €', 'Uñas acrílicas · 48 €', 'Mani + pedi completa · 55 €'], 'Estos son los horarios libres para mañana:', ['09:30 h', '11:30 h', '16:30 h'], 'ha quedado reservada para mañana a las 11:30 h.', 'Cita creada en el Google Calendar del salón de uñas'),
    belleza: N('Salón de belleza', 'Peluquerías y estética', 'Salón Velázquez', 'Hola, ¿cuánto cuesta el lifting de pestañas?', 'Reservar cita', '¿Qué servicio buscas?', ['Lifting de pestañas · 45 €', 'Laminado de cejas · 40 €', 'Corte + peinado · 38 €'], 'Estos son los horarios libres para el viernes:', ['09:00 h', '11:30 h', '17:30 h'], 'ha quedado reservada para el viernes a las 11:30 h.', 'Cita creada en el Google Calendar del salón'),
    relajacion: N('Spa de relajación', 'Spas de relajación', 'Spa Retiro', 'Hola, ¿qué precio tiene un masaje?', 'Reservar cita', '¿Qué tratamiento te apetece?', ['Masaje relajante · 55 €', 'Piedras calientes · 70 €', 'Masaje en pareja · 115 €'], 'Estos son los horarios libres para el sábado:', ['10:00 h', '11:30 h', '18:00 h'], 'ha quedado reservada para el sábado a las 11:30 h.', 'Cita creada en el Google Calendar del spa') },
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
  pe: { welcome: '¡Hola! Bienvenido a {name}. ¿En qué te podemos ayudar?',
    barberia: N('Barbería', 'Barberías', 'Barbería Miraflores', 'Hola, ¿tienen espacio mañana para un corte?', 'Separar cita', '¿Qué servicio buscas?', ['Corte + barba · S/ 65', 'Corte degradado · S/ 45', 'Ritual de barba · S/ 40'], 'Estos son los horarios disponibles para mañana:', AMPM, 'quedó separada para mañana a las 11:30 a. m.', 'Cita creada en el Google Calendar de la barbería'),
    unas: N('Salón de uñas', 'Salones de uñas', 'Nails Studio San Isidro', 'Hola, quiero separar cita para mis uñas', 'Separar cita', '¿Qué servicio buscas?', ['Manicure gel · S/ 70', 'Uñas acrílicas · S/ 140', 'Mani + pedi gel · S/ 130'], 'Estos son los horarios disponibles para mañana:', ['9:00 a. m.', '11:30 a. m.', '4:00 p. m.'], 'quedó separada para mañana a las 11:30 a. m.', 'Cita creada en el Google Calendar del salón de uñas'),
    belleza: N('Salón de belleza', 'Salones de belleza', 'Salón Barranco', 'Hola, ¿cuánto está el lifting de pestañas?', 'Separar cita', '¿Qué servicio deseas?', ['Lifting de pestañas · S/ 110', 'Laminado de cejas · S/ 95', 'Corte + cepillado · S/ 85'], 'Estos son los horarios disponibles para el viernes:', ['9:00 a. m.', '11:30 a. m.', '5:00 p. m.'], 'quedó separada para el viernes a las 11:30 a. m.', 'Cita creada en el Google Calendar del salón'),
    relajacion: N('Spa de relajación', 'Spas de relajación', 'Spa Serenidad', 'Hola, ¿cuánto está un masaje?', 'Separar cita', '¿Qué te gustaría reservar?', ['Masaje relajante · S/ 130', 'Piedras calientes · S/ 170', 'Masaje en pareja · S/ 290'], 'Estos son los horarios disponibles para el sábado:', ['10:00 a. m.', '11:30 a. m.', '2:00 p. m.'], 'quedó separada para el sábado a las 11:30 a. m.', 'Cita creada en el Google Calendar del spa') },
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
  uk: { welcome: 'Hello! Welcome to {name}. How can we help?',
    barberia: N('Barber', 'Barbers', 'The Gentlemen’s Barber', 'Hi, have you got anything free tomorrow for a haircut?', 'Book an appointment', 'Which service would you like?', ['Cut & beard trim · £32', 'Skin fade · £25', 'Hot towel shave · £28'], 'Here are the free slots for tomorrow:', ['10:00', '11:30', '15:00'], 'is booked for tomorrow at 11:30.', 'Appointment added to the barber’s Google Calendar'),
    unas: N('Nail salon', 'Nail salons', 'The Nail Room', 'Hi, I’d like to book in for my nails', 'Book an appointment', 'Which treatment are you after?', ['Gel manicure · £30', 'Acrylic full set · £45', 'Gel mani & pedi · £60'], 'Here are the free slots for tomorrow:', ['09:30', '11:30', '16:00'], 'is booked for tomorrow at 11:30.', 'Appointment added to the nail salon’s Google Calendar'),
    belleza: N('Beauty salon', 'Beauty salons', 'Bloom Beauty Rooms', 'Hi, how much is a lash lift?', 'Book an appointment', 'Which treatment would you like?', ['Lash lift · £45', 'Brow lamination · £40', 'Cut & blow-dry · £50'], 'Here are the free slots for Friday:', ['09:00', '11:30', '17:00'], 'is booked for Friday at 11:30.', 'Appointment added to the salon’s Google Calendar'),
    relajacion: N('Spa', 'Spas', 'Haven Spa', 'Hi, how much is a massage?', 'Book an appointment', 'What would you like to book?', ['Relaxing massage (60 min) · £70', 'Hot stone massage · £85', 'Couples massage · £150'], 'Here are the free slots for Saturday:', ['10:00', '11:30', '14:00'], 'is booked for Saturday at 11:30.', 'Appointment added to the spa’s Google Calendar') },
  it: { welcome: 'Ciao! Benvenuto da {name}. Come possiamo aiutarti?',
    barberia: N('Barberia', 'Barberie', 'Barberia Navigli', 'Ciao, avete posto domani per un taglio?', 'Prenota un appuntamento', 'Quale servizio desideri?', ['Taglio + barba · 30 €', 'Sfumatura · 20 €', 'Rasatura con panno caldo · 18 €'], 'Ecco gli orari liberi per domani:', ['10:00', '11:30', '15:00'], 'è confermato per domani alle 11:30.', 'Appuntamento aggiunto al Google Calendar della barberia'),
    unas: N('Centro unghie', 'Centri unghie', 'Atelier Unghie Brera', 'Ciao, vorrei prenotare per le unghie', 'Prenota un appuntamento', 'Quale servizio cerchi?', ['Semipermanente mani · 30 €', 'Ricostruzione in gel · 55 €', 'Mani + piedi semipermanente · 60 €'], 'Ecco gli orari liberi per domani:', ['09:30', '11:30', '16:00'], 'è confermato per domani alle 11:30.', 'Appuntamento aggiunto al Google Calendar del centro unghie'),
    belleza: N('Centro estetico', 'Centri estetici', 'Estetica Bellavista', 'Ciao, quanto costa la laminazione ciglia?', 'Prenota un appuntamento', 'Quale trattamento desideri?', ['Laminazione ciglia · 50 €', 'Laminazione sopracciglia · 40 €', 'Taglio + piega · 40 €'], 'Ecco gli orari liberi per venerdì:', ['09:00', '11:30', '17:00'], 'è confermato per venerdì alle 11:30.', 'Appuntamento aggiunto al Google Calendar del centro'),
    relajacion: N('Centro benessere', 'Centri benessere', 'Spa Armonia', 'Ciao, quanto costa un massaggio?', 'Prenota un appuntamento', 'Cosa ti piacerebbe prenotare?', ['Massaggio rilassante · 60 €', 'Massaggio con pietre calde · 75 €', 'Massaggio di coppia · 130 €'], 'Ecco gli orari liberi per sabato:', ['10:00', '11:30', '14:00'], 'è confermato per sabato alle 11:30.', 'Appuntamento aggiunto al Google Calendar della spa') }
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
      currency: 'COP', amounts: { basico: 29999, pro: 49999 }, heroFrom: '$29.999 COP', heroUnit: 'al mes', heroSub: 'Plan Básico: $29.999 COP · Plan Pro: $49.999 COP',
      basico: plan('$29.999', 'COP al mes', 'menos de $1.000 COP al día', '$329.989', '$359.988', '1 mes gratis'),
      pro: plan('$49.999', 'COP al mes', 'para negocios con equipo', '$549.989', '$599.988', '1 mes gratis') },
    { gateway: 'Wompi', title: 'Pagos seguros con Wompi', description: 'Cada mes te enviamos por WhatsApp tu link de pago. Lo procesa <strong>Wompi, la pasarela de pagos de Bancolombia</strong>: Franco IA nunca ve ni guarda los datos de tu tarjeta. Apenas se aprueba el pago, tu plan se renueva solo.', chips: ['Tarjeta débito o crédito', 'PSE', 'Nequi', 'Bancolombia'], ctaLabel: '¿Ya eres cliente? Paga tu plan ›', ctaHref: '/pagar.html', note: 'Sin permanencia: cancelas cuando quieras y no se te vuelve a cobrar.' },
    'Pagas el primer mes cuando tu asistente ya está configurado y lo probaste, justo antes de encenderlo para tus clientes. Después, cada mes te enviamos por WhatsApp un link de pago seguro de Wompi (la pasarela de Bancolombia): pagas con tarjeta, PSE, Nequi o Bancolombia y tu plan se renueva solo. También puedes pagar cuando quieras en francoia.com/pagar.html.',
    { finalPrices: true, payPage: true }),
  mx: esLatam('mx', 'México', '🇲🇽', 'es-MX', 'es_MX', 'MX', 'MXN'),
  es: L('es', 'España', '🇪🇸', 'es', 'es-ES', 'es_ES', 'ES', 'EUR', 'móvil', esEUR(), PADDLE.es, 'Pagas el primer mes cuando tu asistente ya está configurado y lo has probado, justo antes de activarlo para tus clientes. Después, cada mes te enviamos por WhatsApp un enlace de pago seguro de Paddle: pagas con tarjeta de débito o crédito, Apple Pay o Google Pay y tu plan se renueva solo. El IVA se calcula al pagar.'),
  cl: esLatam('cl', 'Chile', '🇨🇱', 'es-CL', 'es_CL', 'CL', 'CLP'),
  uy: esLatam('uy', 'Uruguay', '🇺🇾', 'es-UY', 'es_UY', 'UY', 'UYU'),
  cr: esLatam('cr', 'Costa Rica', '🇨🇷', 'es-CR', 'es_CR', 'CR', 'CRC'),
  pa: esLatam('pa', 'Panamá', '🇵🇦', 'es-PA', 'es_PA', 'PA', 'USD'),
  pe: esLatam('pe', 'Perú', '🇵🇪', 'es-PE', 'es_PE', 'PE', 'PEN'),
  latam: esLatam('latam', 'Latinoamérica', '🌎', 'es-419', 'es_LA', '419', 'USD', 'tu país'),
  us: L('us', 'United States', '🇺🇸', 'en-US', 'en-US', 'en_US', 'US', 'USD', 'phone', usUSDen(), PADDLE['en-US'], faqPayPaddle('en-US'), { switchTo: { code: 'us-es', label: 'Español' }, countryLabel: 'the U.S.' }),
  'us-es': L('us-es', 'EE. UU. (español)', '🇺🇸', 'es', 'es-US', 'es_US', 'US', 'USD', 'celular', usUSDes(), PADDLE.es, faqPayPaddle('es', 'EE. UU.'), { switchTo: { code: 'us', label: 'English' }, countryLabel: 'EE. UU.' }),
  uk: L('uk', 'United Kingdom', '🇬🇧', 'en-GB', 'en-GB', 'en_GB', 'GB', 'GBP', 'mobile', ukGBP(), PADDLE['en-GB'], faqPayPaddle('en-GB'), { countryLabel: 'UK' }),
  it: L('it', 'Italia', '🇮🇹', 'it', 'it-IT', 'it_IT', 'IT', 'EUR', 'telefono', itEUR(), PADDLE.it, faqPayPaddle('it')),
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
    if (lang === 'es') {
      if (region === 'us') return 'us-es';
      if (LOCALES[region] && LOCALES[region].lang === 'es') return region;
      return 'latam';
    }
    if (lang === 'it') return 'it';
    if (lang === 'en') {
      if (region === 'gb') return 'uk';
      if (region === 'us') return 'us';
      return 'intl';
    }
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
