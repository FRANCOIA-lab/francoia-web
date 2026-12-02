(function (root) {
  'use strict';

  var CONFIG = {
    brand: 'Franco IA',
    domain: 'https://francoia.com',
    whatsappNumber: '573106272323',
    email: 'admin@francoia.com',
    defaultCountry: 'co',
    taxFootnote: 'Los impuestos locales aplicables se calculan automáticamente al finalizar la compra según tu país.',
    order: ['co', 'mx', 'es', 'cl', 'uy', 'cr', 'pa', 'pe', 'us'],
    nicheOrder: ['barberia', 'unas', 'belleza', 'relajacion'],
    nicheMeta: {
      barberia: {
        color: '#2B3A55',
        icon: 'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12'
      },
      unas: {
        color: '#8C4A5A',
        icon: 'M9 2h6v5H9zM8 7h8l-1 5H9zM10 12v7a2 2 0 0 0 4 0v-7'
      },
      belleza: {
        color: '#7A5A2E',
        icon: 'M12 3l1.9 5.8L20 10.5l-6.1 1.7L12 18l-1.9-5.8L4 10.5l6.1-1.7zM19 3v4M17 5h4'
      },
      relajacion: {
        color: '#4E6E55',
        icon: 'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10zM2 21c0-3 1.9-5.4 5.2-6.1C9.6 14.4 12 13 13 12'
      }
    },
    timezones: {
      co: ['America/Bogota'],
      mx: [
        'America/Mexico_City', 'America/Cancun', 'America/Merida', 'America/Monterrey',
        'America/Matamoros', 'America/Mazatlan', 'America/Chihuahua', 'America/Ojinaga',
        'America/Hermosillo', 'America/Tijuana', 'America/Bahia_Banderas', 'America/Ciudad_Juarez'
      ],
      es: ['Europe/Madrid', 'Atlantic/Canary', 'Africa/Ceuta'],
      cl: ['America/Santiago', 'America/Punta_Arenas', 'Pacific/Easter', 'America/Coyhaique'],
      uy: ['America/Montevideo'],
      cr: ['America/Costa_Rica'],
      pa: ['America/Panama'],
      pe: ['America/Lima'],
      us: [
        'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles',
        'America/Phoenix', 'America/Anchorage', 'Pacific/Honolulu', 'America/Detroit',
        'America/Indiana/Indianapolis', 'America/Kentucky/Louisville', 'America/Boise', 'America/Puerto_Rico'
      ]
    }
  };

  function usdPricing() {
    return {
      currency: 'USD',
      heroFrom: '$15 USD',
      heroUnit: 'al mes + impuestos',
      heroSub: 'Plan Básico: $15 USD + impuestos · Plan Pro: $25 USD + impuestos',
      basico: {
        price: '$15 USD',
        period: 'al mes + impuestos',
        sub: 'para un profesional o agenda',
        annualPrice: '$165 USD + impuestos',
        annualFull: '$180 USD',
        annualLabel: '1 mes gratis'
      },
      pro: {
        price: '$25 USD',
        period: 'al mes + impuestos',
        sub: 'para negocios con equipo',
        annualPrice: '$275 USD + impuestos',
        annualFull: '$300 USD',
        annualLabel: '1 mes gratis'
      }
    };
  }

  function paddlePayment() {
    return {
      gateway: 'Paddle',
      title: 'Pagos seguros con Paddle',
      description: 'Cada mes te enviamos por WhatsApp tu link de pago. Lo procesa <strong>Paddle</strong>, nuestra pasarela internacional de pagos: Franco IA nunca ve ni guarda los datos de tu tarjeta. Apenas se aprueba el pago, tu plan se renueva solo.',
      chips: ['Tarjetas débito o crédito', 'Apple Pay', 'Google Pay'],
      ctaLabel: null,
      ctaHref: null,
      note: 'Sin permanencia: cancelas cuando quieras y no se te vuelve a cobrar.'
    };
  }

  function internationalFaqPay(countryName, methods) {
    return 'Pagas el primer mes cuando tu asistente ya está configurado y lo probaste, justo antes de encenderlo para tus clientes. Después, cada mes te enviamos por WhatsApp un link de pago seguro de Paddle: pagas con ' + (methods || 'tarjeta débito o crédito, Apple Pay o Google Pay') + ' y tu plan se renueva solo. Los impuestos aplicables en ' + countryName + ' se calculan al pagar.';
  }

  function eurPricing() {
    return {
      currency: 'EUR',
      heroFrom: '17 €',
      heroUnit: 'al mes + impuestos',
      heroSub: 'Plan Básico: 17 €/mes + impuestos · Plan Pro: 29 €/mes + impuestos',
      basico: {
        price: '17 €',
        period: 'al mes + impuestos',
        sub: 'para un profesional o agenda',
        annualPrice: '187 € + impuestos',
        annualFull: '204 €',
        annualLabel: '1 mes gratis'
      },
      pro: {
        price: '29 €',
        period: 'al mes + impuestos',
        sub: 'para negocios con equipo',
        annualPrice: '319 € + impuestos',
        annualFull: '348 €',
        annualLabel: '1 mes gratis'
      }
    };
  }

  var LOCALES = {
    co: {
      code: 'co',
      name: 'Colombia',
      flag: '🇨🇴',
      hreflang: 'es-CO',
      ogLocale: 'es_CO',
      areaServed: 'CO',
      demoCurrency: 'COP',
      phoneWord: 'celular',
      heroSubtitle: 'Mismo número. Ideal para barberías, salones de uñas, salones de belleza y spas: responde, agenda y confirma citas mientras tú trabajas.',
      metaTitle: 'Franco IA Colombia — Tu WhatsApp, atendiendo solo',
      metaDescription: 'Franco IA atiende el WhatsApp de tu barbería, salón de uñas, salón de belleza o spa en Colombia: responde y agenda en Google Calendar. Desde $29.999 COP/mes + impuestos.',
      pricing: {
        currency: 'COP',
        heroFrom: '$29.999 COP',
        heroUnit: 'al mes + impuestos',
        heroSub: 'Plan Básico: $29.999 COP + impuestos · Plan Pro: $49.999 COP + impuestos',
        basico: {
          price: '$29.999',
          period: 'COP al mes + impuestos',
          sub: 'menos de $1.000 COP al día',
          annualPrice: '$329.989 + impuestos',
          annualFull: '$359.988',
          annualLabel: '1 mes gratis'
        },
        pro: {
          price: '$49.999',
          period: 'COP al mes + impuestos',
          sub: 'para negocios con equipo',
          annualPrice: '$549.989 + impuestos',
          annualFull: '$599.988',
          annualLabel: '1 mes gratis'
        }
      },
      payment: {
        gateway: 'Wompi',
        title: 'Pagos seguros con Wompi',
        description: 'Cada mes te enviamos por WhatsApp tu link de pago. Lo procesa <strong>Wompi, la pasarela de pagos de Bancolombia</strong>: Franco IA nunca ve ni guarda los datos de tu tarjeta. Apenas se aprueba el pago, tu plan se renueva solo.',
        chips: ['Tarjeta débito o crédito', 'PSE', 'Nequi', 'Bancolombia'],
        ctaLabel: '¿Ya eres cliente? Paga tu plan ›',
        ctaHref: '../pagar.html',
        note: 'Sin permanencia: cancelas cuando quieras y no se te vuelve a cobrar.'
      },
      faqPay: 'Pagas el primer mes cuando tu asistente ya está configurado y lo probaste, justo antes de encenderlo para tus clientes. Después, cada mes te enviamos por WhatsApp un link de pago seguro de Wompi (la pasarela de Bancolombia): pagas con tarjeta, PSE, Nequi o Bancolombia y tu plan se renueva solo. También puedes pagar cuando quieras en francoia.com/pagar.html.',
      demo: {
        welcome: '¡Hola! Te damos la bienvenida a {name}. ¿En qué te podemos ayudar?',
        barberia: {
          label: 'Barbería',
          plural: 'Barberías',
          ex: 'Barbería El Patrón',
          ask: 'Hola, ¿tienen espacio mañana para un corte?',
          action: 'Agendar cita',
          q: '¿Qué servicio buscas?',
          opts: ['Corte + barba · $45.000 COP', 'Corte degradado · $35.000 COP', 'Ritual de barba · $35.000 COP'],
          when: 'Estos son los horarios libres para mañana:',
          slots: ['10:00 a. m.', '11:30 a. m.', '3:00 p. m.'],
          done: 'quedó para mañana a las 11:30 a. m.',
          sys: 'Cita creada en el Google Calendar de la barbería'
        },
        unas: {
          label: 'Salón de uñas',
          plural: 'Salones de uñas',
          ex: 'Nails Spa Divina',
          ask: 'Buenas, quiero sacar cita para uñas',
          action: 'Agendar cita',
          q: '¿Qué servicio buscas?',
          opts: ['Manicure semipermanente · $50.000 COP', 'Uñas acrílicas · $110.000 COP', 'Mani + pedi semi · $100.000 COP'],
          when: 'Estos son los horarios libres para mañana:',
          slots: ['9:00 a. m.', '11:30 a. m.', '4:00 p. m.'],
          done: 'quedó para mañana a las 11:30 a. m.',
          sys: 'Cita creada en el Google Calendar del salón de uñas'
        },
        belleza: {
          label: 'Salón de belleza',
          plural: 'Salones de belleza',
          ex: 'Salón Bella',
          ask: 'Hola, ¿cuánto vale el lifting de pestañas?',
          action: 'Agendar cita',
          q: '¿Qué servicio buscas?',
          opts: ['Lifting de pestañas · $90.000 COP', 'Laminado de cejas · $80.000 COP', 'Corte + cepillado · $55.000 COP'],
          when: 'Estos son los horarios libres para el viernes:',
          slots: ['8:00 a. m.', '11:30 a. m.', '5:00 p. m.'],
          done: 'quedó para el viernes a las 11:30 a. m.',
          sys: 'Cita creada en el Google Calendar del salón'
        },
        relajacion: {
          label: 'Spa de relajación',
          plural: 'Spas de relajación',
          ex: 'Spa Armonía',
          ask: 'Hola, ¿cuánto vale un masaje?',
          action: 'Agendar cita',
          q: '¿Qué te gustaría?',
          opts: ['Masaje relajante · $110.000 COP', 'Piedras calientes · $150.000 COP', 'Masaje en pareja · $260.000 COP'],
          when: 'Estos son los horarios libres para el sábado:',
          slots: ['10:00 a. m.', '11:30 a. m.', '2:00 p. m.'],
          done: 'quedó para el sábado a las 11:30 a. m.',
          sys: 'Cita creada en el Google Calendar del spa'
        }
      }
    },

    mx: {
      code: 'mx',
      name: 'México',
      flag: '🇲🇽',
      hreflang: 'es-MX',
      ogLocale: 'es_MX',
      areaServed: 'MX',
      demoCurrency: 'MXN',
      phoneWord: 'celular',
      heroSubtitle: 'Mismo número. Pensado para barberías, salones de uñas, estéticas y spas: responde, agenda y confirma citas mientras tú trabajas.',
      metaTitle: 'Franco IA México — Tu WhatsApp, atendiendo solo',
      metaDescription: 'Franco IA atiende el WhatsApp de tu barbería, salón de uñas, salón de belleza o spa en México: responde y agenda en Google Calendar. Desde $15 USD/mes + impuestos.',
      pricing: usdPricing(),
      payment: paddlePayment(),
      faqPay: internationalFaqPay('México'),
      demo: {
        welcome: '¡Hola! Bienvenido a {name}. ¿En qué te puedo ayudar hoy?',
        barberia: {
          label: 'Barbería',
          plural: 'Barberías',
          ex: 'Barbería El Catrín',
          ask: 'Hola, ¿tienen lugar mañana para un corte?',
          action: 'Agendar cita',
          q: '¿Qué servicio te gustaría?',
          opts: ['Corte + barba · $350 MXN', 'Corte fade · $250 MXN', 'Ritual de barba · $220 MXN'],
          when: 'Estos son los horarios disponibles para mañana:',
          slots: ['10:00 a. m.', '11:30 a. m.', '3:00 p. m.'],
          done: 'quedó apartada para mañana a las 11:30 a. m.',
          sys: 'Cita creada en el Google Calendar de la barbería'
        },
        unas: {
          label: 'Salón de uñas',
          plural: 'Salones de uñas',
          ex: 'Estudio Uñas Roma',
          ask: 'Hola, quiero agendar cita para mis uñas',
          action: 'Agendar cita',
          q: '¿Qué servicio buscas?',
          opts: ['Gelish en manos · $320 MXN', 'Uñas acrílicas · $650 MXN', 'Mani + pedi spa · $580 MXN'],
          when: 'Estos son los horarios disponibles para mañana:',
          slots: ['9:00 a. m.', '11:30 a. m.', '4:00 p. m.'],
          done: 'quedó apartada para mañana a las 11:30 a. m.',
          sys: 'Cita creada en el Google Calendar del salón de uñas'
        },
        belleza: {
          label: 'Salón de belleza',
          plural: 'Salones de belleza',
          ex: 'Salón Polanco',
          ask: 'Hola, ¿cuánto cuesta el lifting de pestañas?',
          action: 'Agendar cita',
          q: '¿Qué servicio te gustaría?',
          opts: ['Lifting de pestañas · $550 MXN', 'Laminado de cejas · $480 MXN', 'Corte + alaciado · $420 MXN'],
          when: 'Estos son los horarios disponibles para el viernes:',
          slots: ['9:00 a. m.', '11:30 a. m.', '5:00 p. m.'],
          done: 'quedó apartada para el viernes a las 11:30 a. m.',
          sys: 'Cita creada en el Google Calendar del salón'
        },
        relajacion: {
          label: 'Spa de relajación',
          plural: 'Spas de relajación',
          ex: 'Spa Armonía CDMX',
          ask: 'Hola, ¿qué precio tiene un masaje?',
          action: 'Agendar cita',
          q: '¿Cuál te gustaría reservar?',
          opts: ['Masaje relajante · $750 MXN', 'Piedras calientes · $950 MXN', 'Masaje en pareja · $1,650 MXN'],
          when: 'Estos son los horarios disponibles para el sábado:',
          slots: ['10:00 a. m.', '11:30 a. m.', '2:00 p. m.'],
          done: 'quedó apartada para el sábado a las 11:30 a. m.',
          sys: 'Cita creada en el Google Calendar del spa'
        }
      }
    },

    es: {
      code: 'es',
      name: 'España',
      flag: '🇪🇸',
      hreflang: 'es-ES',
      ogLocale: 'es_ES',
      areaServed: 'ES',
      demoCurrency: 'EUR',
      phoneWord: 'móvil',
      heroSubtitle: 'Mismo número. Ideal para barberías, salones de uñas, salones de belleza y spas: responde, reserva y confirma citas mientras tú trabajas.',
      metaTitle: 'Franco IA España — Tu WhatsApp, atendiendo solo',
      metaDescription: 'Franco IA atiende el WhatsApp de tu barbería, salón de uñas, peluquería o spa en España: responde y reserva en Google Calendar. Desde 17 €/mes + impuestos.',
      pricing: eurPricing(),
      payment: paddlePayment(),
      faqPay: internationalFaqPay('España'),
      demo: {
        welcome: '¡Hola! Te damos la bienvenida a {name}. ¿En qué te podemos ayudar?',
        barberia: {
          label: 'Barbería',
          plural: 'Barberías',
          ex: 'Barbería Chamberí',
          ask: 'Hola, ¿tenéis hueco mañana para un corte?',
          action: 'Reservar cita',
          q: '¿Qué servicio te gustaría?',
          opts: ['Corte + barba · 28 €', 'Corte degradado · 20 €', 'Arreglo de barba · 16 €'],
          when: 'Estos son los horarios libres para mañana:',
          slots: ['10:00 h', '11:30 h', '17:00 h'],
          done: 'ha quedado reservada para mañana a las 11:30 h.',
          sys: 'Cita creada en el Google Calendar de la barbería'
        },
        unas: {
          label: 'Salón de uñas',
          plural: 'Salones de uñas',
          ex: 'Uñas Atelier Madrid',
          ask: 'Hola, quiero pedir cita para hacerme las uñas',
          action: 'Reservar cita',
          q: '¿Qué servicio buscas?',
          opts: ['Esmaltado semipermanente · 25 €', 'Uñas acrílicas · 48 €', 'Mani + pedi completa · 55 €'],
          when: 'Estos son los horarios libres para mañana:',
          slots: ['09:30 h', '11:30 h', '16:30 h'],
          done: 'ha quedado reservada para mañana a las 11:30 h.',
          sys: 'Cita creada en el Google Calendar del salón de uñas'
        },
        belleza: {
          label: 'Salón de belleza',
          plural: 'Salones de belleza',
          ex: 'Salón Velázquez',
          ask: 'Hola, ¿cuánto cuesta el lifting de pestañas?',
          action: 'Reservar cita',
          q: '¿Qué servicio buscas?',
          opts: ['Lifting de pestañas · 45 €', 'Laminado de cejas · 40 €', 'Corte + peinado · 38 €'],
          when: 'Estos son los horarios libres para el viernes:',
          slots: ['09:00 h', '11:30 h', '17:30 h'],
          done: 'ha quedado reservada para el viernes a las 11:30 h.',
          sys: 'Cita creada en el Google Calendar del salón'
        },
        relajacion: {
          label: 'Spa de relajación',
          plural: 'Spas de relajación',
          ex: 'Spa Retiro',
          ask: 'Hola, ¿qué precio tiene un masaje?',
          action: 'Reservar cita',
          q: '¿Qué tratamiento te apetece?',
          opts: ['Masaje relajante · 55 €', 'Piedras calientes · 70 €', 'Masaje en pareja · 115 €'],
          when: 'Estos son los horarios libres para el sábado:',
          slots: ['10:00 h', '11:30 h', '18:00 h'],
          done: 'ha quedado reservada para el sábado a las 11:30 h.',
          sys: 'Cita creada en el Google Calendar del spa'
        }
      }
    },

    cl: {
      code: 'cl',
      name: 'Chile',
      flag: '🇨🇱',
      hreflang: 'es-CL',
      ogLocale: 'es_CL',
      areaServed: 'CL',
      demoCurrency: 'CLP',
      phoneWord: 'celular',
      heroSubtitle: 'Mismo número. Ideal para barberías, salones de uñas, salones de belleza y spas: responde, agenda horas y confirma citas mientras trabajas.',
      metaTitle: 'Franco IA Chile — Tu WhatsApp, atendiendo solo',
      metaDescription: 'Franco IA atiende el WhatsApp de tu barbería, salón de uñas, salón de belleza o spa en Chile: responde y agenda horas en Google Calendar. Desde $15 USD/mes + impuestos.',
      pricing: usdPricing(),
      payment: paddlePayment(),
      faqPay: internationalFaqPay('Chile'),
      demo: {
        welcome: '¡Hola! Bienvenido a {name}. ¿En qué te podemos ayudar?',
        barberia: {
          label: 'Barbería',
          plural: 'Barberías',
          ex: 'Barbería Providencia',
          ask: 'Hola, ¿tienen hora mañana para un corte?',
          action: 'Agendar hora',
          q: '¿Qué servicio buscas?',
          opts: ['Corte + barba · $22.000 CLP', 'Corte degradado · $16.000 CLP', 'Perfilado de barba · $12.000 CLP'],
          when: 'Estas son las horas disponibles para mañana:',
          slots: ['10:00', '11:30', '15:00'],
          done: 'quedó agendada para mañana a las 11:30.',
          sys: 'Hora creada en el Google Calendar de la barbería'
        },
        unas: {
          label: 'Salón de uñas',
          plural: 'Salones de uñas',
          ex: 'Nails Studio Las Condes',
          ask: 'Hola, quiero pedir hora para uñas',
          action: 'Agendar hora',
          q: '¿Qué servicio buscas?',
          opts: ['Manicure permanente · $22.000 CLP', 'Uñas acrílicas · $42.000 CLP', 'Mani + pedi permanente · $40.000 CLP'],
          when: 'Estas son las horas disponibles para mañana:',
          slots: ['09:30', '11:30', '16:00'],
          done: 'quedó agendada para mañana a las 11:30.',
          sys: 'Hora creada en el Google Calendar del salón de uñas'
        },
        belleza: {
          label: 'Salón de belleza',
          plural: 'Salones de belleza',
          ex: 'Salón Ñuñoa',
          ask: 'Hola, ¿cuánto sale el lifting de pestañas?',
          action: 'Agendar hora',
          q: '¿Qué servicio te gustaría?',
          opts: ['Lifting de pestañas · $32.000 CLP', 'Laminado de cejas · $28.000 CLP', 'Corte + brushing · $25.000 CLP'],
          when: 'Estas son las horas disponibles para el viernes:',
          slots: ['09:00', '11:30', '17:00'],
          done: 'quedó agendada para el viernes a las 11:30.',
          sys: 'Hora creada en el Google Calendar del salón'
        },
        relajacion: {
          label: 'Spa de relajación',
          plural: 'Spas de relajación',
          ex: 'Spa Cordillera',
          ask: 'Hola, ¿cuánto sale un masaje?',
          action: 'Agendar hora',
          q: '¿Qué te gustaría reservar?',
          opts: ['Masaje de relajación · $42.000 CLP', 'Piedras calientes · $55.000 CLP', 'Masaje en pareja · $85.000 CLP'],
          when: 'Estas son las horas disponibles para el sábado:',
          slots: ['10:00', '11:30', '16:00'],
          done: 'quedó agendada para el sábado a las 11:30.',
          sys: 'Hora creada en el Google Calendar del spa'
        }
      }
    },

    uy: {
      code: 'uy',
      name: 'Uruguay',
      flag: '🇺🇾',
      hreflang: 'es-UY',
      ogLocale: 'es_UY',
      areaServed: 'UY',
      demoCurrency: 'UYU',
      phoneWord: 'celular',
      heroSubtitle: 'Mismo número. Ideal para barberías, salones de uñas, salones de belleza y spas: responde, agenda turnos y confirma citas mientras trabajás.',
      metaTitle: 'Franco IA Uruguay — Tu WhatsApp, atendiendo solo',
      metaDescription: 'Franco IA atiende el WhatsApp de tu barbería, salón de uñas, salón de belleza o spa en Uruguay: responde y agenda en Google Calendar. Desde $15 USD/mes + impuestos.',
      pricing: usdPricing(),
      payment: paddlePayment(),
      faqPay: internationalFaqPay('Uruguay'),
      demo: {
        welcome: '¡Hola! Te damos la bienvenida a {name}. ¿En qué te podemos ayudar?',
        barberia: {
          label: 'Barbería',
          plural: 'Barberías',
          ex: 'Barbería Pocitos',
          ask: 'Hola, ¿tienen lugar mañana para un corte?',
          action: 'Agendar turno',
          q: '¿Qué servicio buscás?',
          opts: ['Corte + barba · $950 UYU', 'Corte degradado · $700 UYU', 'Arreglo de barba · $550 UYU'],
          when: 'Estos son los horarios libres para mañana:',
          slots: ['10:00', '11:30', '15:30'],
          done: 'quedó agendada para mañana a las 11:30.',
          sys: 'Turno creado en el Google Calendar de la barbería'
        },
        unas: {
          label: 'Salón de uñas',
          plural: 'Salones de uñas',
          ex: 'Nails Montevideo',
          ask: 'Hola, quiero agendar hora para uñas',
          action: 'Agendar turno',
          q: '¿Qué servicio buscás?',
          opts: ['Esmaltado semipermanente · $1.100 UYU', 'Uñas esculpidas · $2.100 UYU', 'Mani + pedi semi · $1.950 UYU'],
          when: 'Estos son los horarios libres para mañana:',
          slots: ['09:30', '11:30', '16:00'],
          done: 'quedó agendada para mañana a las 11:30.',
          sys: 'Turno creado en el Google Calendar del salón de uñas'
        },
        belleza: {
          label: 'Salón de belleza',
          plural: 'Salones de belleza',
          ex: 'Salón Punta Carretas',
          ask: 'Hola, ¿cuánto sale el lifting de pestañas?',
          action: 'Agendar turno',
          q: '¿Qué servicio te gustaría?',
          opts: ['Lifting de pestañas · $1.650 UYU', 'Perfilado + laminado · $1.450 UYU', 'Corte + brushing · $1.300 UYU'],
          when: 'Estos son los horarios libres para el viernes:',
          slots: ['09:00', '11:30', '17:00'],
          done: 'quedó agendada para el viernes a las 11:30.',
          sys: 'Turno creado en el Google Calendar del salón'
        },
        relajacion: {
          label: 'Spa de relajación',
          plural: 'Spas de relajación',
          ex: 'Spa Rambla',
          ask: 'Hola, ¿cuánto sale un masaje?',
          action: 'Agendar turno',
          q: '¿Qué te gustaría reservar?',
          opts: ['Masaje descontracturante · $2.100 UYU', 'Piedras calientes · $2.600 UYU', 'Masaje en pareja · $4.200 UYU'],
          when: 'Estos son los horarios libres para el sábado:',
          slots: ['10:00', '11:30', '16:30'],
          done: 'quedó agendada para el sábado a las 11:30.',
          sys: 'Turno creado en el Google Calendar del spa'
        }
      }
    },

    cr: {
      code: 'cr',
      name: 'Costa Rica',
      flag: '🇨🇷',
      hreflang: 'es-CR',
      ogLocale: 'es_CR',
      areaServed: 'CR',
      demoCurrency: 'CRC',
      phoneWord: 'celular',
      heroSubtitle: 'Mismo número. Ideal para barberías, salones de uñas, salones de belleza y spas: responde, agenda y confirma citas mientras trabajas.',
      metaTitle: 'Franco IA Costa Rica — Tu WhatsApp, atendiendo solo',
      metaDescription: 'Franco IA atiende el WhatsApp de tu barbería, salón de uñas, salón de belleza o spa en Costa Rica: responde y agenda en Google Calendar. Desde $15 USD/mes + impuestos.',
      pricing: usdPricing(),
      payment: paddlePayment(),
      faqPay: internationalFaqPay('Costa Rica'),
      demo: {
        welcome: '¡Hola, pura vida! Bienvenido a {name}. ¿En qué te podemos ayudar?',
        barberia: {
          label: 'Barbería',
          plural: 'Barberías',
          ex: 'Barbería Escazú',
          ask: 'Hola, ¿tienen campo mañana para un corte?',
          action: 'Sacar cita',
          q: '¿Qué servicio buscas?',
          opts: ['Corte + barba · ₡12.000', 'Corte fade · ₡8.500', 'Ritual de barba · ₡7.000'],
          when: 'Estos son los espacios disponibles para mañana:',
          slots: ['10:00 a. m.', '11:30 a. m.', '3:00 p. m.'],
          done: 'quedó lista para mañana a las 11:30 a. m.',
          sys: 'Cita creada en el Google Calendar de la barbería'
        },
        unas: {
          label: 'Salón de uñas',
          plural: 'Salones de uñas',
          ex: 'Nails Studio Santa Ana',
          ask: 'Hola, quiero sacar cita para uñas',
          action: 'Sacar cita',
          q: '¿Qué servicio te gustaría?',
          opts: ['Manicure semipermanente · ₡15.000', 'Uñas acrílicas · ₡26.000', 'Mani + pedi spa · ₡25.000'],
          when: 'Estos son los espacios disponibles para mañana:',
          slots: ['9:00 a. m.', '11:30 a. m.', '4:00 p. m.'],
          done: 'quedó lista para mañana a las 11:30 a. m.',
          sys: 'Cita creada en el Google Calendar del salón de uñas'
        },
        belleza: {
          label: 'Salón de belleza',
          plural: 'Salones de belleza',
          ex: 'Salón Rohrmoser',
          ask: 'Hola, ¿cuánto cuesta el lifting de pestañas?',
          action: 'Sacar cita',
          q: '¿Qué servicio buscas?',
          opts: ['Lifting de pestañas · ₡22.000', 'Laminado de cejas · ₡19.000', 'Corte + blower · ₡16.000'],
          when: 'Estos son los espacios disponibles para el viernes:',
          slots: ['8:30 a. m.', '11:30 a. m.', '4:30 p. m.'],
          done: 'quedó lista para el viernes a las 11:30 a. m.',
          sys: 'Cita creada en el Google Calendar del salón'
        },
        relajacion: {
          label: 'Spa de relajación',
          plural: 'Spas de relajación',
          ex: 'Spa Pura Calma',
          ask: 'Hola, ¿cuánto vale un masaje?',
          action: 'Sacar cita',
          q: '¿Cuál te gustaría reservar?',
          opts: ['Masaje relajante · ₡30.000', 'Piedras calientes · ₡38.000', 'Masaje en pareja · ₡60.000'],
          when: 'Estos son los espacios disponibles para el sábado:',
          slots: ['10:00 a. m.', '11:30 a. m.', '2:00 p. m.'],
          done: 'quedó lista para el sábado a las 11:30 a. m.',
          sys: 'Cita creada en el Google Calendar del spa'
        }
      }
    },

    pa: {
      code: 'pa',
      name: 'Panamá',
      flag: '🇵🇦',
      hreflang: 'es-PA',
      ogLocale: 'es_PA',
      areaServed: 'PA',
      demoCurrency: 'USD',
      phoneWord: 'celular',
      heroSubtitle: 'Mismo número. Ideal para barberías, salones de uñas, salones de belleza y spas: responde, agenda y confirma citas mientras tú trabajas.',
      metaTitle: 'Franco IA Panamá — Tu WhatsApp, atendiendo solo',
      metaDescription: 'Franco IA atiende el WhatsApp de tu barbería, salón de uñas, salón de belleza o spa en Panamá: responde y agenda en Google Calendar. Desde $15 USD/mes + impuestos.',
      pricing: usdPricing(),
      payment: paddlePayment(),
      faqPay: internationalFaqPay('Panamá'),
      demo: {
        welcome: '¡Hola! Te damos la bienvenida a {name}. ¿En qué te podemos ayudar?',
        barberia: {
          label: 'Barbería',
          plural: 'Barberías',
          ex: 'Barbería San Francisco',
          ask: 'Hola, ¿tienen espacio mañana para un corte?',
          action: 'Agendar cita',
          q: '¿Qué servicio buscas?',
          opts: ['Corte + barba · $25 USD', 'Corte fade · $18 USD', 'Ritual de barba · $15 USD'],
          when: 'Estos son los horarios libres para mañana:',
          slots: ['10:00 a. m.', '11:30 a. m.', '3:00 p. m.'],
          done: 'quedó agendada para mañana a las 11:30 a. m.',
          sys: 'Cita creada en el Google Calendar de la barbería'
        },
        unas: {
          label: 'Salón de uñas',
          plural: 'Salones de uñas',
          ex: 'Nails Costa del Este',
          ask: 'Buenas, quiero sacar cita para uñas',
          action: 'Agendar cita',
          q: '¿Qué servicio buscas?',
          opts: ['Manicure semipermanente · $28 USD', 'Uñas acrílicas · $55 USD', 'Mani + pedi spa · $50 USD'],
          when: 'Estos son los horarios libres para mañana:',
          slots: ['9:00 a. m.', '11:30 a. m.', '4:00 p. m.'],
          done: 'quedó agendada para mañana a las 11:30 a. m.',
          sys: 'Cita creada en el Google Calendar del salón de uñas'
        },
        belleza: {
          label: 'Salón de belleza',
          plural: 'Salones de belleza',
          ex: 'Salón Obarrio',
          ask: 'Hola, ¿cuánto cuesta el lifting de pestañas?',
          action: 'Agendar cita',
          q: '¿Qué servicio te gustaría?',
          opts: ['Lifting de pestañas · $45 USD', 'Laminado de cejas · $40 USD', 'Corte + blower · $35 USD'],
          when: 'Estos son los horarios libres para el viernes:',
          slots: ['9:00 a. m.', '11:30 a. m.', '5:00 p. m.'],
          done: 'quedó agendada para el viernes a las 11:30 a. m.',
          sys: 'Cita creada en el Google Calendar del salón'
        },
        relajacion: {
          label: 'Spa de relajación',
          plural: 'Spas de relajación',
          ex: 'Spa Brisa Marina',
          ask: 'Hola, ¿cuánto vale un masaje?',
          action: 'Agendar cita',
          q: '¿Cuál te gustaría?',
          opts: ['Masaje relajante · $65 USD', 'Piedras calientes · $85 USD', 'Masaje en pareja · $135 USD'],
          when: 'Estos son los horarios libres para el sábado:',
          slots: ['10:00 a. m.', '11:30 a. m.', '2:00 p. m.'],
          done: 'quedó agendada para el sábado a las 11:30 a. m.',
          sys: 'Cita creada en el Google Calendar del spa'
        }
      }
    },

    pe: {
      code: 'pe',
      name: 'Perú',
      flag: '🇵🇪',
      hreflang: 'es-PE',
      ogLocale: 'es_PE',
      areaServed: 'PE',
      demoCurrency: 'PEN',
      phoneWord: 'celular',
      heroSubtitle: 'Mismo número. Ideal para barberías, salones de uñas, salones de belleza y spas: responde, separa citas y confirma mientras tú trabajas.',
      metaTitle: 'Franco IA Perú — Tu WhatsApp, atendiendo solo',
      metaDescription: 'Franco IA atiende el WhatsApp de tu barbería, salón de uñas, salón de belleza o spa en Perú: responde y agenda en Google Calendar. Desde $15 USD/mes + impuestos.',
      pricing: usdPricing(),
      payment: paddlePayment(),
      faqPay: internationalFaqPay('Perú'),
      demo: {
        welcome: '¡Hola! Bienvenido a {name}. ¿En qué te podemos ayudar?',
        barberia: {
          label: 'Barbería',
          plural: 'Barberías',
          ex: 'Barbería Miraflores',
          ask: 'Hola, ¿tienen espacio mañana para un corte?',
          action: 'Separar cita',
          q: '¿Qué servicio buscas?',
          opts: ['Corte + barba · S/ 65', 'Corte degradado · S/ 45', 'Ritual de barba · S/ 40'],
          when: 'Estos son los horarios disponibles para mañana:',
          slots: ['10:00 a. m.', '11:30 a. m.', '3:00 p. m.'],
          done: 'quedó separada para mañana a las 11:30 a. m.',
          sys: 'Cita creada en el Google Calendar de la barbería'
        },
        unas: {
          label: 'Salón de uñas',
          plural: 'Salones de uñas',
          ex: 'Nails Studio San Isidro',
          ask: 'Hola, quiero separar cita para mis uñas',
          action: 'Separar cita',
          q: '¿Qué servicio buscas?',
          opts: ['Manicure gel · S/ 70', 'Uñas acrílicas · S/ 140', 'Mani + pedi gel · S/ 130'],
          when: 'Estos son los horarios disponibles para mañana:',
          slots: ['9:00 a. m.', '11:30 a. m.', '4:00 p. m.'],
          done: 'quedó separada para mañana a las 11:30 a. m.',
          sys: 'Cita creada en el Google Calendar del salón de uñas'
        },
        belleza: {
          label: 'Salón de belleza',
          plural: 'Salones de belleza',
          ex: 'Salón Barranco',
          ask: 'Hola, ¿cuánto está el lifting de pestañas?',
          action: 'Separar cita',
          q: '¿Qué servicio deseas?',
          opts: ['Lifting de pestañas · S/ 110', 'Laminado de cejas · S/ 95', 'Corte + cepillado · S/ 85'],
          when: 'Estos son los horarios disponibles para el viernes:',
          slots: ['9:00 a. m.', '11:30 a. m.', '5:00 p. m.'],
          done: 'quedó separada para el viernes a las 11:30 a. m.',
          sys: 'Cita creada en el Google Calendar del salón'
        },
        relajacion: {
          label: 'Spa de relajación',
          plural: 'Spas de relajación',
          ex: 'Spa Serenidad',
          ask: 'Hola, ¿cuánto está un masaje?',
          action: 'Separar cita',
          q: '¿Qué te gustaría reservar?',
          opts: ['Masaje relajante · S/ 130', 'Piedras calientes · S/ 170', 'Masaje en pareja · S/ 290'],
          when: 'Estos son los horarios disponibles para el sábado:',
          slots: ['10:00 a. m.', '11:30 a. m.', '2:00 p. m.'],
          done: 'quedó separada para el sábado a las 11:30 a. m.',
          sys: 'Cita creada en el Google Calendar del spa'
        }
      }
    },

    us: {
      code: 'us',
      name: 'EE. UU. (Hispano)',
      flag: '🇺🇸',
      hreflang: 'es-US',
      ogLocale: 'es_US',
      areaServed: 'US',
      demoCurrency: 'USD',
      phoneWord: 'celular',
      heroSubtitle: 'Mismo número. Ideal para barberías, salones de uñas, salones de belleza y spas en EE. UU.: responde en español y agenda citas mientras trabajas.',
      metaTitle: 'Franco IA EE. UU. — Tu WhatsApp, atendiendo solo',
      metaDescription: 'Franco IA atiende el WhatsApp de tu barbería, salón de uñas, salón de belleza o spa en EE. UU.: responde y agenda en Google Calendar. Desde $15 USD/mes + impuestos.',
      pricing: usdPricing(),
      payment: paddlePayment(),
      faqPay: internationalFaqPay('EE. UU.'),
      demo: {
        welcome: '¡Hola! Bienvenido a {name}. ¿Cómo te podemos ayudar hoy?',
        barberia: {
          label: 'Barbería',
          plural: 'Barberías',
          ex: 'Barbería La Clásica',
          ask: 'Hola, ¿tienen espacio mañana para un corte?',
          action: 'Hacer una cita',
          q: '¿Qué servicio te gustaría?',
          opts: ['Corte + barba · $55 USD', 'Skin fade · $40 USD', 'Afeitado toalla caliente · $35 USD'],
          when: 'Estos son los horarios libres para mañana:',
          slots: ['10:00 AM', '11:30 AM', '3:00 PM'],
          done: 'quedó confirmada para mañana a las 11:30 AM.',
          sys: 'Cita creada en el Google Calendar de la barbería'
        },
        unas: {
          label: 'Salón de uñas',
          plural: 'Salones de uñas',
          ex: 'Nails Lounge Doral',
          ask: 'Hola, quiero hacer una cita para uñas',
          action: 'Hacer una cita',
          q: '¿Qué servicio buscas?',
          opts: ['Gel manicure · $45 USD', 'Uñas acrílicas · $75 USD', 'Mani + pedi spa · $85 USD'],
          when: 'Estos son los horarios libres para mañana:',
          slots: ['9:30 AM', '11:30 AM', '4:00 PM'],
          done: 'quedó confirmada para mañana a las 11:30 AM.',
          sys: 'Cita creada en el Google Calendar del salón de uñas'
        },
        belleza: {
          label: 'Salón de belleza',
          plural: 'Salones de belleza',
          ex: 'Estudio Brickell',
          ask: 'Hola, ¿cuánto cuesta el lifting de pestañas?',
          action: 'Hacer una cita',
          q: '¿Qué servicio te gustaría?',
          opts: ['Lifting de pestañas · $85 USD', 'Laminado de cejas · $80 USD', 'Corte + blowout · $75 USD'],
          when: 'Estos son los horarios libres para el viernes:',
          slots: ['9:00 AM', '11:30 AM', '5:00 PM'],
          done: 'quedó confirmada para el viernes a las 11:30 AM.',
          sys: 'Cita creada en el Google Calendar del salón'
        },
        relajacion: {
          label: 'Spa de relajación',
          plural: 'Spas de relajación',
          ex: 'Spa Oasis',
          ask: 'Hola, ¿cuánto cuesta un masaje?',
          action: 'Hacer una cita',
          q: '¿Cuál te gustaría reservar?',
          opts: ['Masaje relajante · $110 USD', 'Piedras calientes · $140 USD', 'Masaje en pareja · $230 USD'],
          when: 'Estos son los horarios libres para el sábado:',
          slots: ['10:00 AM', '11:30 AM', '2:00 PM'],
          done: 'quedó confirmada para el sábado a las 11:30 AM.',
          sys: 'Cita creada en el Google Calendar del spa'
        }
      }
    }
  };

  function resolveCountry(code) {
    if (!code) return CONFIG.defaultCountry;
    var clean = String(code).trim().toLowerCase();
    return LOCALES[clean] ? clean : CONFIG.defaultCountry;
  }

  function detectCountry() {
    try {
      var saved = localStorage.getItem('fia_country');
      if (saved && LOCALES[saved]) return saved;
    } catch (e) {}

    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz) {
        for (var i = 0; i < CONFIG.order.length; i++) {
          var cc = CONFIG.order[i];
          var list = CONFIG.timezones[cc] || [];
          if (list.indexOf(tz) !== -1) return cc;
        }
      }
    } catch (e) {}

    try {
      var langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
      for (var j = 0; j < langs.length; j++) {
        var tag = String(langs[j] || '').toLowerCase();
        var parts = tag.split('-');
        if (parts.length > 1 && LOCALES[parts[1]]) return parts[1];
      }
    } catch (e) {}

    return CONFIG.defaultCountry;
  }

  root.FRANCO_CONFIG = CONFIG;
  root.FRANCO_LOCALES = LOCALES;
  root.FRANCO_RESOLVE_COUNTRY = resolveCountry;
  root.FRANCO_DETECT_COUNTRY = detectCountry;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      FRANCO_CONFIG: CONFIG,
      FRANCO_LOCALES: LOCALES,
      resolveCountry: resolveCountry,
      detectCountry: detectCountry
    };
  }
})(typeof window !== 'undefined' ? window : globalThis);
