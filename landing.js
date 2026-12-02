(function () {
  'use strict';

  var CFG = window.FRANCO_CONFIG;
  var LOCALES = window.FRANCO_LOCALES;
  if (!CFG || !LOCALES) return;

  var code = document.body.getAttribute('data-locale');
  var loc = LOCALES[code] || LOCALES[CFG.defaultCountry];
  if (!loc) return;

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function waHref(text) {
    return 'https://wa.me/' + CFG.whatsappNumber + '?text=' + encodeURIComponent(text);
  }

  function checkIcon() {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0A7D38" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M5 12l5 5L20 7"></path></svg>';
  }

  function countryOptions() {
    return CFG.order.map(function (c) {
      var item = LOCALES[c];
      return '<option value="' + item.code + '"' + (item.code === loc.code ? ' selected' : '') + '>' + item.flag + ' ' + esc(item.name) + '</option>';
    }).join('');
  }

  function nichePills() {
    return CFG.nicheOrder.map(function (key) {
      var n = loc.demo[key];
      var m = CFG.nicheMeta[key];
      return '<a class="fia-niche-pill" href="../demo.html?pais=' + loc.code + '&tipo=' + key + '">' +
        '<span class="fia-niche-dot" style="background:' + m.color + '">' +
          '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + m.icon + '"></path></svg>' +
        '</span>' +
        esc(n.plural) +
      '</a>';
    }).join('');
  }

  function checkItems(items) {
    return items.map(function (txt) {
      return '<div class="fia-check-item">' + checkIcon() + '<span>' + esc(txt) + '</span></div>';
    }).join('');
  }

  var p = loc.pricing;
  var pay = loc.payment;
  var phoneWord = loc.phoneWord || 'celular';
  var waInfo = waHref('Hola, quiero información de Franco IA para mi negocio en ' + loc.name);
  var waBasico = waHref('Hola, quiero el plan Básico de Franco IA (' + loc.name + ')');
  var waPro = waHref('Hola, quiero el plan Pro de Franco IA (' + loc.name + ')');
  var demoHref = '../demo.html?pais=' + loc.code;

  var basicoFeatures = [
    'Atención en tu mismo número',
    'Citas en tu Google Calendar',
    'Un profesional o agenda',
    'Menú del dueño: promociones y días cerrados',
    'Sin cobros aparte por mensajes',
    'Cancelas cuando quieras'
  ];

  var proFeatures = [
    'Todo lo del plan Básico',
    'Varios profesionales, cada uno con su agenda',
    'Recordatorios de cita a tus clientes',
    'Avisos a tus clientes en cualquier momento',
    'Reporte mensual de citas y servicios'
  ];

  var payChipsHtml = pay.chips.map(function (chip) {
    return '<span class="fia-chip">' + esc(chip) + '</span>';
  }).join('');

  var payCtaHtml = pay.ctaLabel
    ? '<a class="fia-pay-btn" href="' + esc(pay.ctaHref) + '">' + esc(pay.ctaLabel) + '</a>'
    : '';

  var html = '' +
    '<div class="fia-root">' +
      '<header class="fia-header">' +
        '<div class="fia-header-inner">' +
          '<a class="fia-brand" href="./">' +
            '<span class="fia-logo" role="img" aria-label="Logo de Franco IA"></span>' +
            '<span class="fia-brand-name">FRANCO IA</span>' +
          '</a>' +
          '<nav class="fia-nav">' +
            '<a class="fia-nav-link" href="' + demoHref + '">Demo</a>' +
            '<a class="fia-nav-link fia-hide-sm" href="#precio">Planes</a>' +
            '<a class="fia-nav-link fia-hide-sm" href="#preguntas">Preguntas</a>' +
            (loc.code === 'co' ? '<a class="fia-nav-link" href="../pagar.html">Pagar</a>' : '') +
            '<div class="fia-country-wrap">' +
              '<select id="fia-country-select" class="fia-country-select" aria-label="Seleccionar país">' +
                countryOptions() +
              '</select>' +
              '<svg class="fia-country-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg>' +
            '</div>' +
            '<a class="fia-nav-cta" href="' + waInfo + '">Escríbenos</a>' +
          '</nav>' +
        '</div>' +
      '</header>' +

      '<section class="fia-hero">' +
        '<span class="fia-kicker">Franco IA · ' + esc(loc.flag + ' ' + loc.name) + '</span>' +
        '<h1>Tu WhatsApp, atendiendo solo.</h1>' +
        '<p class="fia-hero-sub">' + esc(loc.heroSubtitle) + '</p>' +
        '<div class="fia-niche-block">' +
          '<span class="fia-niche-label">Ideal para:</span>' +
          '<div class="fia-niche-strip" aria-label="Rubros especializados">' + nichePills() + '</div>' +
        '</div>' +
        '<div class="fia-hero-price-block">' +
          '<p class="fia-price"><span class="fia-price-light">Desde</span> ' + esc(p.heroFrom) + ' <span class="fia-price-light">' + esc(p.heroUnit) + '</span></p>' +
          '<p style="font-size:17px;color:#6E6E73">' + esc(p.heroSub) + '</p>' +
          '<a class="fia-link-green" style="margin-top:6px" href="#precio">Ver los planes ›</a>' +
        '</div>' +
        '<div class="fia-hero-actions">' +
          '<a class="fia-btn-primary" href="' + demoHref + '">Mira la demo con tu negocio</a>' +
          '<a class="fia-link-green" href="' + waInfo + '">Hablar con un asesor ›</a>' +
        '</div>' +
        '<p class="fia-small">Configuración incluida · Lo pruebas antes de encenderlo · Sin permanencia · API oficial de WhatsApp Business</p>' +
      '</section>' +

      '<section class="fia-bg-alt">' +
        '<div class="fia-sec">' +
          '<h2>Atiende por ti. <span style="color:#6E6E73">Sin que mires el ' + esc(phoneWord) + '.</span></h2>' +
          '<div class="fia-grid-3">' +
            '<div class="fia-feature-card">' +
              '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0A7D38" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.2 7.5L3 21l2-5.6A8.4 8.4 0 1 1 21 11.5z"></path></svg>' +
              '<h3>Responde al instante.</h3>' +
              '<p>Precios, horarios, ubicación y servicios. No pierdes clientes: nadie se queda esperando, sin importar la hora.</p>' +
            '</div>' +
            '<div class="fia-feature-card">' +
              '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0A7D38" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2"></rect><path d="M16 2v4M8 2v4M3 10h18M9 15l2 2 4-4"></path></svg>' +
              '<h3>Agenda en tu calendario.</h3>' +
              '<p>Ofrece solo horarios libres de tu Google Calendar, crea la cita y le recuerda al cliente.</p>' +
            '</div>' +
            '<div class="fia-feature-card">' +
              '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0A7D38" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3"></rect><path d="M11 18h2"></path></svg>' +
              '<h3>Tú sigues al mando.</h3>' +
              '<p>Tu WhatsApp sigue en tu ' + esc(phoneWord) + '. Contestas cuando quieras y el asistente se hace a un lado.</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="fia-sec">' +
        '<h2>Listo en tres pasos.</h2>' +
        '<div class="fia-steps-grid">' +
          '<div class="fia-step">' +
            '<span class="fia-step-num">1</span>' +
            '<h3>Conectas tu WhatsApp.</h3>' +
            '<p>El mismo número que ya conocen tus clientes.</p>' +
          '</div>' +
          '<div class="fia-step">' +
            '<span class="fia-step-num">2</span>' +
            '<h3>Conectas tu calendario.</h3>' +
            '<p>Entras con tu cuenta de Google. Nada más.</p>' +
          '</div>' +
          '<div class="fia-step">' +
            '<span class="fia-step-num">3</span>' +
            '<h3>Respondes 7 preguntas.</h3>' +
            '<p>Servicios, precios y horario, por WhatsApp. Tu asistente queda listo al instante.</p>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section id="precio" class="fia-bg-alt">' +
        '<div class="fia-sec fia-sec-center">' +
          '<h2>Dos planes. Sin permanencia.</h2>' +
          '<div class="fia-plans-row">' +
            '<div class="fia-card">' +
              '<div class="fia-card-head">' +
                '<span class="fia-plan-name">Básico</span>' +
                '<span class="fia-bigprice">' + esc(p.basico.price) + '</span>' +
                '<span class="fia-plan-tax">' + esc(p.basico.period) + '</span>' +
                '<span class="fia-plan-sub">' + esc(p.basico.sub) + '</span>' +
                '<span class="fia-plan-inc">Configuración incluida</span>' +
                '<span class="fia-annual-badge">🎁 Pago anual: <strong>' + esc(p.basico.annualPrice) + '</strong> <s style="color:#6E6E73">' + esc(p.basico.annualFull) + '</s> · ' + esc(p.basico.annualLabel) + '</span>' +
              '</div>' +
              '<div class="fia-divider"></div>' +
              '<div class="fia-checklist">' + checkItems(basicoFeatures) + '</div>' +
              '<a class="fia-btn-primary" style="padding:15px 32px" href="' + waBasico + '">Quiero mi asistente</a>' +
            '</div>' +

            '<div class="fia-card fia-card-pro">' +
              '<div class="fia-card-head">' +
                '<span class="fia-plan-name">Pro</span>' +
                '<span class="fia-bigprice">' + esc(p.pro.price) + '</span>' +
                '<span class="fia-plan-tax">' + esc(p.pro.period) + '</span>' +
                '<span class="fia-plan-sub">' + esc(p.pro.sub) + '</span>' +
                '<span class="fia-plan-inc">Configuración incluida</span>' +
                '<span class="fia-annual-badge">🎁 Pago anual: <strong>' + esc(p.pro.annualPrice) + '</strong> <s style="color:#6E6E73">' + esc(p.pro.annualFull) + '</s> · ' + esc(p.pro.annualLabel) + '</span>' +
              '</div>' +
              '<div class="fia-divider"></div>' +
              '<div class="fia-checklist">' + checkItems(proFeatures) + '</div>' +
              '<a class="fia-btn-primary" style="padding:15px 32px" href="' + waPro + '">Quiero el plan Pro</a>' +
            '</div>' +
          '</div>' +

          '<div class="fia-pay-box">' +
            '<div class="fia-pay-title">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0A7D38" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>' +
              '<span>' + esc(pay.title) + '</span>' +
            '</div>' +
            '<p class="fia-pay-desc">' + pay.description + '</p>' +
            '<div class="fia-chips">' + payChipsHtml + '</div>' +
            payCtaHtml +
            '<p style="font-size:14px;color:#6E6E73">' + esc(pay.note) + '</p>' +
          '</div>' +

          (loc.code !== 'co' ? '<p class="fia-tax-footnote">' + esc(CFG.taxFootnote) + '</p>' : '') +
        '</div>' +
      '</section>' +

      '<section id="preguntas" class="fia-sec fia-faq">' +
        '<h2>Preguntas frecuentes.</h2>' +
        '<div>' +
          '<div class="fia-faq-item"><h3>¿Tengo que cambiar de número?</h3><p>No es necesario. Lo importante es que uses WhatsApp Business, ya sea en tu número personal, el de tu negocio o una línea nueva. Lo sigues manejando desde tu ' + esc(phoneWord) + '.</p></div>' +
          '<div class="fia-faq-item"><h3>¿Puedo atender personalmente a un cliente?</h3><p>Sí. Cuando respondes desde tu WhatsApp, el asistente pausa sus respuestas en esa conversación para que la atiendas tú, sin interrupciones.</p></div>' +
          '<div class="fia-faq-item"><h3>¿Necesito Facebook?</h3><p>Solo para conectar tu WhatsApp, una vez: Meta pide entrar con el Facebook que ya usas para confirmar que el número es tuyo. Si no tienes, te acompañamos.</p></div>' +
          '<div class="fia-faq-item"><h3>¿Cómo pago?</h3><p>' + esc(loc.faqPay) + '</p></div>' +
          '<div class="fia-faq-item"><h3>¿Cómo cierro uno o varios días?</h3><p>Desde tu menú en WhatsApp, en «Cerrar días», eliges las fechas y el asistente no agenda esos días.</p></div>' +
          '<div class="fia-faq-item"><h3>¿Puedo cancelar?</h3><p>Cuando quieras. No hay permanencia ni multas.</p></div>' +
        '</div>' +
      '</section>' +

      '<section class="fia-cta">' +
        '<h2>Tu negocio no debería depender de que estés pegado al ' + esc(phoneWord) + '.</h2>' +
        '<div style="display:flex;gap:24px;flex-wrap:wrap;justify-content:center;align-items:center">' +
          '<a class="fia-btn-primary" href="' + waInfo + '">Escríbenos por WhatsApp</a>' +
          '<a class="fia-link-green" href="' + demoHref + '">Mira la demo ›</a>' +
        '</div>' +
      '</section>' +

      '<footer class="fia-footer">' +
        '<div class="fia-footer-inner">' +
          '<span>Franco IA · ' + esc(loc.name) + ' · ' + esc(CFG.email) + '</span>' +
          '<div class="fia-footer-links">' +
            '<a href="../terminos.html">Términos y condiciones</a>' +
            '<a href="../politica-datos.html">Política de datos</a>' +
          '</div>' +
        '</div>' +
      '</footer>' +
    '</div>';

  var mount = document.getElementById('fia-app');
  if (mount) mount.innerHTML = html;

  var select = document.getElementById('fia-country-select');
  if (select) {
    select.addEventListener('change', function () {
      var next = select.value;
      if (!LOCALES[next] || next === loc.code) return;
      try { localStorage.setItem('fia_country', next); } catch (e) {}
      window.location.href = '../' + next + '/';
    });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me"]');
    if (!a) return;
    var cta = (a.textContent || '').trim();
    if (window.gtag) gtag('event', 'whatsapp_click', { cta: cta, country: loc.code });
    if (window.fbq) fbq('track', 'Contact', { cta: cta, country: loc.code });
  });
})();
