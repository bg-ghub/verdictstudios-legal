/* This page supplies a responsive frame, never a second implementation of
   the game. The embedded first act uses only the public, free question pack. */
(() => {
  'use strict';
  const COPY = {
    nl: {
      brand:'Cassatie of Cel', title:'Speel het eerste bedrijf', kicker:'Cassatie of Cel · Gratis webdemo',
      heading:'Pleit je eerste zaak.', lede:'Speel het eerste bedrijf of oefen met 50 studievragen. Je kunt de muziek uitzetten in Opties of in het pauzemenu.',
      full:'Het volledige spel is nu tijdelijk gratis.',
      progress:'Je voortgang blijft in deze browser en gaat niet mee naar de app.', about:'Over het spel',
      options:'Website en privacy', close:'Terug naar het spel', privacy:'Privacy en contact', skip:'Naar het spel',
      frame:'Cassatie of Cel - speelbaar eerste bedrijf'
    },
    fr: {
      brand:'Cassation ou Cachot', title:'Jouer au premier acte', kicker:'Cassation ou Cachot · Démo gratuite',
      heading:'Plaidez votre première affaire.', lede:'Jouez au premier acte ou révisez avec 50 questions. Vous pouvez couper la musique dans les options ou le menu de pause.',
      full:'Le jeu complet est temporairement gratuit.',
      progress:'Votre progression reste dans ce navigateur et n’est pas transférée à l’application.', about:'À propos du jeu',
      options:'Site et confidentialité', close:'Revenir au jeu', privacy:'Confidentialité et contact', skip:'Accéder au jeu',
      frame:'Cassation ou Cachot - premier acte jouable'
    },
    de: {
      brand:'Kassation oder Knast', title:'Den ersten Akt spielen', kicker:'Kassation oder Knast · Kostenlose Web-Demo',
      heading:'Plädiere in deinem ersten Fall.', lede:'Spiele den ersten Akt oder übe mit 50 Fragen. In den Optionen oder im Pausenmenü kannst du die Musik ausschalten.',
      full:'Das komplette Spiel ist jetzt für kurze Zeit kostenlos.',
      progress:'Dein Fortschritt bleibt in diesem Browser und wird nicht in die App übernommen.', about:'Über das Spiel',
      options:'Website und Datenschutz', close:'Zurück zum Spiel', privacy:'Datenschutz und Kontakt', skip:'Zum Spiel',
      frame:'Kassation oder Knast - spielbarer erster Akt'
    },
    en: {
      brand:'Cassation or Cell', title:'Play the first act', kicker:'Cassation or Cell · Free web demo',
      heading:'Plead your first case.', lede:'Play the first act or practise with 50 study questions. You can turn off the music in Options or the pause menu.',
      full:'The full game is temporarily free.',
      progress:'Your progress stays in this browser. It doesn’t carry over to the app.', about:'About the game',
      options:'Website and privacy', close:'Back to the game', privacy:'Privacy and contact', skip:'Skip to game',
      frame:'Cassation or Cell - playable first act'
    }
  };
  const supported = value => Object.hasOwn(COPY, value);
  const requested = new URLSearchParams(location.search).get('lang');
  let lang = supported(requested) ? requested : 'nl';
  const frame = document.querySelector('#game');
  const menu = document.querySelector('#site-menu');
  const preferences = document.querySelector('#preferences');
  let caller;

  function localize() {
    const t = COPY[lang];
    document.documentElement.lang = lang;
    document.title = t.brand + ' - ' + t.title;
    document.querySelector('meta[name="description"]').content = t.lede;
    frame.title = t.frame;
    document.querySelectorAll('[data-copy]').forEach(el => { el.textContent = t[el.dataset.copy]; });
    document.querySelector('a.studio').href = '/?lang=' + lang;
    document.querySelectorAll('[data-home]').forEach(el => { el.href = '../' + lang + '/'; });
    document.querySelector('[data-app]').href = '../' + lang + '/#app';
    document.querySelector('#privacy').href = '/privacy/#' + lang;
    window.CoCWebAnalytics?.setLanguage(lang);
  }
  function showMenu(trigger) {
    if (menu.open) return;
    caller = trigger;
    menu.showModal();
    document.querySelector('#close-site-menu').focus({preventScroll:true});
  }
  for (const opener of document.querySelectorAll('#open-site-menu, #mobile-site-menu')) {
    opener.addEventListener('click', () => showMenu(opener));
  }
  document.querySelector('#close-site-menu').addEventListener('click', () => menu.close());
  menu.addEventListener('close', () => { caller?.focus({preventScroll:true}); caller = null; });
  document.querySelector('.skip[href="#game"]').addEventListener('click', event => {event.preventDefault(); frame.focus();});

  // The consent component mounts before the page's main element. Retain its
  // exact controls, labels and opt-in logic inside website options; unset or
  // declined consent never blocks the frame or triggers a network request.
  function positionConsent() {
    const panel = document.querySelector('#coc-analytics-consent');
    if (panel && panel.parentElement !== preferences) preferences.append(panel);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', positionConsent, {once:true});
  else positionConsent();

  let langObserver;
  function syncPhonePalette() {
    const doc = frame.contentDocument?.documentElement;
    if (!doc) return;
    const palette = frame.contentWindow.getComputedStyle(doc);
    const glass = frame.parentElement;
    glass.style.setProperty('--phone-surface', palette.getPropertyValue('--panel'));
    glass.style.setProperty('--phone-ink', palette.getPropertyValue('--ink'));
  }
  frame.addEventListener('load', () => {
    langObserver?.disconnect();
    const gameDocument = frame.contentDocument?.documentElement;
    if (!gameDocument) return;
    // The host alone owns real device cutouts and the desktop preview chrome.
    gameDocument.setAttribute('data-web-embedded', '');
    // The game owns language and appearance. Match the decorative safe areas
    // to its actual palette (classic/modern and light/dark) without reading saves.
    const update = () => {
      syncPhonePalette();
      const next = gameDocument.lang;
      if (!supported(next) || next === lang) return;
      lang = next; localize();
      const url = new URL(location.href); url.searchParams.set('lang', lang);
      history.replaceState(null, '', url);
    };
    update();
    langObserver = new MutationObserver(update);
    langObserver.observe(gameDocument, {attributes:true, attributeFilter:['lang','data-theme','data-style']});
  });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', syncPhonePalette);
  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== frame.contentWindow) return;
    const message = event.data;
    if (!message || message.type !== 'coc-web-act' || Object.keys(message).length !== 2) return;
    switch (message.event) {
      case 'open_site_menu': showMenu(frame); break;
      case 'web_demo_started': window.CoCWebAnalytics?.track('web_first_act_started'); break;
      case 'web_demo_completed': window.CoCWebAnalytics?.track('web_first_act_completed'); break;
      case 'store_click': window.CoCWebAnalytics?.track('store_click', {store:'ios'}); break;
      case 'android_signup_click': window.CoCWebAnalytics?.track('android_signup_click'); break;
    }
  });
  localize();
  frame.src = 'game.html?lang=' + lang + '&v=gold4';
})();
