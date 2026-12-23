(function () {
'use strict';

var CFG = window.FRANCO_CONFIG;
var LOCALES = window.FRANCO_LOCALES;
if (!CFG || !LOCALES) return;

var code = document.body.getAttribute('data-locale');
var loc = LOCALES[code] || LOCALES[CFG.defaultCountry];
if (!loc) return;
var T = window.FRANCO_TEXT(loc);
var LEGAL = CFG.legal[T.legal];

function esc(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function fill(str, vars) {
  return String(str).replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
}
var phone = loc.phoneWord;
var countryText = loc.countryLabel || loc.name;
function waText(key) {
  var t = T.wa[key];
  if (loc.code === 'intl') t = t.replace(/ in (the )?\{country\}/, '').replace(/ \(\{country\}\)/, '');
  return fill(t, { country: countryText });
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
    return '<option value="' + item.code + '"' + (item.code === loc.code ? ' selected' : '') + '>' + esc(item.name) + '</option>';
  }).join('');
}
function nichePills() {
  return CFG.nicheOrder.map(function (key) {
    var n = loc.demo[key], m = CFG.nicheMeta[key];
    return '<a class="fia-niche-pill" href="/demo.html?pais=' + loc.code + '&amp;tipo=' + key + '">' +
      '<span class="fia-niche-dot" style="background:' + m.color + '">' +
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + m.icon + '"></path></svg>' +
      '</span>' + esc(n.plural) + '</a>';
  }).join('');
}
function checkItems(items) {
  return items.map(function (txt) { return '<div class="fia-check-item">' + checkIcon() + '<span>' + esc(txt) + '</span></div>'; }).join('');
}
function planCard(key, name, features, cta, href, pro) {
  var x = loc.pricing[key];
  return '<div class="fia-card' + (pro ? ' fia-card-pro' : '') + '">' +
    '<div class="fia-card-head">' +
    '<span class="fia-plan-name">' + esc(name) + '</span>' +
    '<span class="fia-bigprice">' + esc(x.price) + '</span>' +
    '<span class="fia-plan-tax">' + esc(x.period) + '</span>' +
    '<span class="fia-plan-sub">' + esc(x.sub) + '</span>' +
    '<span class="fia-plan-inc">' + esc(T.setup) + '</span>' +
    '<span class="fia-annual-badge">🎁 ' + esc(T.annual) + ': <strong>' + esc(x.annualPrice) + '</strong> <s style="color:#6E6E73">' + esc(x.annualFull) + '</s> · ' + esc(x.annualLabel) + '</span>' +
    '</div>' +
    '<div class="fia-divider"></div>' +
    '<div class="fia-checklist">' + checkItems(features.map(function (f) { return f.replace('{extra}', loc.pricing.extra || ''); })) + '</div>' +
    '<a class="fia-btn-primary" style="padding:15px 32px" href="' + href + '">' + esc(cta) + '</a>' +
    '</div>';
}

var p = loc.pricing, pay = loc.payment;
var waInfo = waHref(waText('info'));
var demoHref = '/demo.html?pais=' + loc.code;
var payChipsHtml = pay.chips.map(function (chip) { return '<span class="fia-chip">' + esc(chip) + '</span>'; }).join('');
var payCtaHtml = pay.ctaLabel ? '<a class="fia-pay-btn" href="' + esc(pay.ctaHref) + '">' + esc(pay.ctaLabel) + '</a>' : '';
var faqHtml = T.faq.map(function (qa) { return loc.faqOverride && loc.faqOverride[qa[0]] ? [qa[0], loc.faqOverride[qa[0]]] : qa; }).map(function (qa) {
  return '<div class="fia-faq-item"><h3>' + esc(qa[0]) + '</h3><p>' + esc(fill(qa[1], { phone: phone, pay: loc.faqPay })) + (qa[2] ? ' <a class="fia-faq-link" href="' + qa[2][1] + '">' + esc(qa[2][0]) + '</a>' : '') + '</p></div>';
}).join('');
var langSwitch = loc.switchTo ? '<a class="fia-nav-link" href="/' + loc.switchTo.code + '/" data-switch="' + loc.switchTo.code + '" lang="' + (loc.switchTo.code === 'us' ? 'en' : 'es') + '">' + esc(loc.switchTo.label) + '</a>' : '';

var menuLabel = T.legal === 'en' ? 'Menu' : 'Menú';
var ayudaHref = '/ayuda/' + (T.legal === 'en' ? '?lang=en' : ''), ayudaTxt = T.legal === 'en' ? 'Help videos' : 'Videos de ayuda';
var countrySelect = function (id) {
  return '<div class="fia-country-wrap"><select id="' + id + '" class="fia-country-select" aria-label="' + esc(T.nav.country) + '">' + countryOptions() + '</select>' +
    '<svg class="fia-country-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg></div>';
};
var html = '' +
'<div class="fia-root">' +
'<header class="fia-header"><div class="fia-header-inner">' +
  '<a class="fia-brand" href="./"><span class="fia-logo" role="img" aria-label="' + esc(T.logoAlt) + '"></span><span class="fia-brand-name">FRANCO IA</span></a>' +
  '<nav class="fia-nav">' +
    // En celular solo quedan «Iniciar sesión», «Pagar» (Colombia) y el menú; lo demás pasa al menú desplegable.
    '<a class="fia-nav-link fia-hide-sm" href="' + demoHref + '">' + esc(T.nav.demo) + '</a>' +
    '<a class="fia-nav-link fia-hide-sm" href="#precio">' + esc(T.nav.plans) + '</a>' +
    '<a class="fia-nav-link fia-hide-sm" href="#preguntas">' + esc(T.nav.faq) + '</a>' +
    '<a class="fia-nav-link fia-hide-sm" href="' + ayudaHref + '">' + esc(ayudaTxt) + '</a>' +
    (loc.payPage ? '<a class="fia-nav-link" href="/pagar.html">' + esc(T.nav.pay) + '</a>' : '') +
    (langSwitch ? '<span class="fia-hide-sm">' + langSwitch + '</span>' : '') +
    '<span class="fia-hide-sm">' + countrySelect('fia-country-select') + '</span>' +
    '<a class="fia-nav-link" href="/panel/">' + esc(T.nav.login) + '</a>' +
    '<a class="fia-nav-cta fia-hide-sm" href="' + waInfo + '">' + esc(T.nav.contact) + '</a>' +
    '<button class="fia-menu-btn" type="button" aria-label="' + menuLabel + '" aria-expanded="false" aria-controls="fia-menu">' +
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"></path></svg></button>' +
  '</nav>' +
'</div>' +
'<div class="fia-menu" id="fia-menu" hidden>' +
  '<a href="#precio">' + esc(T.nav.plans) + '</a>' +
  '<a href="' + demoHref + '">' + esc(T.nav.demo) + '</a>' +
  '<a href="#preguntas">' + esc(T.nav.faq) + '</a>' +
  '<a href="' + ayudaHref + '">' + esc(ayudaTxt) + '</a>' +
  langSwitch.replace('class="fia-nav-link"', '') +
  '<a href="' + waInfo + '">' + esc(T.nav.contact) + ' · WhatsApp</a>' +
  '<div class="fia-menu-country">' + countrySelect('fia-country-select-m') + '</div>' +
'</div>' +
'</header>' +

'<main>' +
'<section class="fia-hero">' +
  '<span class="fia-kicker">Franco IA · ' + esc(loc.flag + ' ' + loc.name) + '</span>' +
  '<h1>' + esc(T.h1) + '</h1>' +
  '<p class="fia-hero-sub">' + esc(T.heroSub) + '</p>' +
  '<div class="fia-niche-block"><span class="fia-niche-label">' + esc(T.idealFor) + '</span><div class="fia-niche-strip">' + nichePills() + '</div></div>' +
  '<div class="fia-hero-price-block">' +
    '<p class="fia-price"><span class="fia-price-light">' + esc(T.from) + '</span> ' + esc(p.heroFrom) + ' <span class="fia-price-light">' + esc(p.heroUnit) + '</span></p>' +
    (p.heroDia ? '<p class="fia-dia" style="display:inline-block;margin:2px 0 10px;padding:6px 14px;border-radius:999px;background:#E8F5EC;color:#0A7D38;font-size:17px;font-weight:600">' + esc(p.heroDia) + '</p>' : '') +
    '<p style="font-size:17px;color:#6E6E73">' + esc(p.heroSub) + '</p>' +
    '<a class="fia-link-green" style="margin-top:6px" href="#precio">' + esc(T.seePlans) + '</a>' +
  '</div>' +
  '<div class="fia-hero-actions"><a class="fia-btn-primary" href="' + demoHref + '">' + esc(T.demoCta) + '</a><a class="fia-link-green" href="' + waInfo + '">' + esc(T.advisor) + '</a>' + (T.chatDemo ? '<a class="fia-link-green" href="/panel/probar.html?demo=1">' + esc(T.chatDemo) + '</a>' : '') + '</div>' +
  '<p class="fia-small">' + esc(loc.small || T.small) + '</p>' +
'</section>' +

'<section class="fia-sec fia-vista"><h2>' + esc(T.vistaT) + ' <span style="color:#6E6E73">' + esc(T.vistaT2) + '</span></h2><div class="fia-vista-fila">' +
  T.vista.map(function (v) { return '<figure><img src="/img/' + v[0] + '-' + T.legal + '.webp" width="720" height="1280" loading="lazy" alt="' + esc(v[1] + ' ' + v[2]) + '"><figcaption><h3>' + esc(v[1]) + '</h3><p>' + esc(v[2]) + '</p></figcaption></figure>'; }).join('') +
'</div></section>' +

'<section class="fia-bg-alt"><div class="fia-sec">' +
  '<h2>' + esc(T.featuresTitle) + ' <span style="color:#6E6E73">' + esc(fill(T.featuresTitle2, { phone: phone })) + '</span></h2>' +
  '<div class="fia-grid-3">' +
    '<div class="fia-feature-card"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0A7D38" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.2 7.5L3 21l2-5.6A8.4 8.4 0 1 1 21 11.5z"></path></svg><h3>' + esc(T.f1t) + '</h3><p>' + esc(T.f1p) + '</p></div>' +
    '<div class="fia-feature-card"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0A7D38" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2"></rect><path d="M16 2v4M8 2v4M3 10h18M9 15l2 2 4-4"></path></svg><h3>' + esc(T.f2t) + '</h3><p>' + esc(T.f2p) + '</p></div>' +
    '<div class="fia-feature-card"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0A7D38" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3"></rect><path d="M11 18h2"></path></svg><h3>' + esc(T.f3t) + '</h3><p>' + esc(fill(T.f3p, { phone: phone })) + '</p></div>' +
  '</div>' +
'</div></section>' +

'<section class="fia-sec"><h2>' + esc(T.stepsTitle) + '</h2><div class="fia-steps-grid">' +
  '<div class="fia-step"><span class="fia-step-num">1</span><h3>' + esc(T.s1t) + '</h3><p>' + esc(T.s1p) + '</p></div>' +
  '<div class="fia-step"><span class="fia-step-num">2</span><h3>' + esc(T.s2t) + '</h3><p>' + esc(T.s2p) + '</p></div>' +
  '<div class="fia-step"><span class="fia-step-num">3</span><h3>' + esc(T.s3t) + '</h3><p>' + esc(T.s3p) + '</p></div>' +
'</div><div class="fia-listo"><h3>' + esc(T.necesitasT) + '</h3><div class="fia-checklist">' + checkItems(T.necesitas) + '</div><a class="fia-link-green" href="' + waHref(waText('ayuda')) + '">' + esc(T.ayudaCta) + '</a></div></section>' +

'<section id="precio" class="fia-bg-alt"><div class="fia-sec fia-sec-center">' +
  '<h2>' + esc(T.plansTitle) + '</h2>' +
  '<div class="fia-plans-row">' +
    planCard('basico', T.basic, T.basicFeatures, T.wantBasic, '/plan-basico.html?pais=' + loc.code, false) +
    planCard('pro', T.pro, T.proFeatures, T.wantPro, '/plan-pro.html?pais=' + loc.code, true) +
  '</div>' +
  '<div class="fia-pay-box">' +
    '<div class="fia-pay-title"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0A7D38" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg><span>' + esc(pay.title) + '</span></div>' +
    '<p class="fia-pay-desc">' + pay.description + '</p>' +
    '<div class="fia-chips">' + payChipsHtml + '</div>' +
    payCtaHtml +
    '<p style="font-size:14px;color:#6E6E73">' + esc(pay.note) + ' ' + esc(loc.refundNote || T.refundNote) + ' <a href="' + LEGAL.refunds + '">' + esc(T.footer.refunds) + ' ›</a></p>' +
  '</div>' +
  (loc.finalPrices ? '' : '<p class="fia-tax-footnote">' + esc(T.taxNote) + '</p>') +
'</div></section>' +

'<section id="preguntas" class="fia-sec fia-faq"><h2>' + esc(T.faqTitle) + '</h2><div>' + faqHtml + '</div></section>' +

'<section class="fia-cta"><h2>' + esc(fill(T.ctaTitle, { phone: phone })) + '</h2>' +
  '<div style="display:flex;gap:24px;flex-wrap:wrap;justify-content:center;align-items:center"><a class="fia-btn-primary" href="' + waInfo + '">' + esc(T.ctaWrite) + '</a><a class="fia-link-green" href="' + demoHref + '">' + esc(T.ctaDemo) + '</a></div>' +
'</section>' +
'</main>' +

'<footer class="fia-footer"><div class="fia-footer-inner">' +
  '<span>Franco IA · ' + esc(loc.name) + ' · <a href="mailto:' + CFG.email + '">' + esc(CFG.email) + '</a> · WhatsApp +57 310 627 2323</span>' +
  '<div class="fia-footer-links">' +
    '<a href="' + ayudaHref + '">' + esc(ayudaTxt) + '</a>' +
    '<a href="' + LEGAL.terms + '">' + esc(T.footer.terms) + '</a>' +
    '<a href="' + LEGAL.privacy + '">' + esc(T.footer.privacy) + '</a>' +
    '<a href="' + LEGAL.refunds + '">' + esc(T.footer.refunds) + '</a>' +
    '<a href="' + LEGAL.deletion + '">' + esc(T.footer.deletion) + '</a>' +
  '</div>' +
'</div></footer>' +
'</div>';

var mount = document.getElementById('fia-app');
if (mount) mount.innerHTML = html;

function remember(next) { try { localStorage.setItem('fia_country', next); } catch (e) {} }
[document.getElementById('fia-country-select'), document.getElementById('fia-country-select-m')].forEach(function (select) {
  if (!select || !select.addEventListener) return;
  select.addEventListener('change', function () {
    var next = select.value;
    if (!LOCALES[next] || next === loc.code) return;
    remember(next);
    window.location.href = '/' + next + '/';
  });
});
var menuBtn = document.querySelector('.fia-menu-btn'), menu = document.getElementById('fia-menu');
function abrirMenu(si) {
  if (!menuBtn || !menu) return;
  menu.hidden = !si;
  menuBtn.setAttribute('aria-expanded', si ? 'true' : 'false');
}
if (menuBtn && menu) {
  menuBtn.addEventListener('click', function (e) { e.stopPropagation(); abrirMenu(menu.hidden); });
  menu.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) abrirMenu(false); });
  document.addEventListener('click', function (e) { if (!menu.hidden && !menu.contains(e.target)) abrirMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') abrirMenu(false); });
}
if (document.addEventListener) {
  document.addEventListener('click', function (e) {
    var sw = e.target.closest && e.target.closest('a[data-switch]');
    if (sw) remember(sw.getAttribute('data-switch'));
    var a = e.target.closest && e.target.closest('a[href*="wa.me"]');
    if (!a) return;
    var cta = (a.textContent || '').trim();
    if (window.gtag) gtag('event', 'whatsapp_click', { cta: cta, country: loc.code });
    if (window.fbq) fbq('track', 'Contact', { cta: cta, country: loc.code });
  });
}
})();
