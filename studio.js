'use strict';
(() => {
  const copy = {
    nl: {
      title: 'Verdict Studios - Onafhankelijke gamestudio in Gent',
      skip: 'Naar de inhoud', navigation: 'Hoofdnavigatie', language: 'Taal', legal: 'Juridische informatie',
      gameNav: 'Het spel', studioNav: 'De studio', contact: 'Contact',
      genre: 'De Belgische rechtsquiz', first: 'Cassatie', or: 'of', last: 'Cel',
      gameDescription: 'Vier middelen, maar één houdt stand. Pleit je een weg naar het Hof van Cassatie of ruil je toga voor een cel in Sint-Gillis.',
      offer: 'Het volledige spel is nu tijdelijk gratis.', scope: 'Geen abonnement. In de webdemo speel je alleen het eerste bedrijf.',
      appStore: 'App Store', play: 'Webdemo', testing: 'Word Android-tester', discover: 'Meer over het spel', art: 'De advocaat uit Cassatie of Cel',
      studioTitle: 'Gemaakt te Gent.', studioDescription: 'Verdict Studios is een onafhankelijke gamestudio in Gent. In ons eerste spel, Cassatie of Cel, ontdek je na elke uitspraak welk wetsartikel of arrest de doorslag gaf.',
      contactTitle: 'Schrijf ons.', contactDescription: 'Een vraag, een suggestie of iets dat niet werkt? Laat het ons weten.',
      privacy: 'Privacyverklaring', deletion: 'Gegevens verwijderen'
    },
    fr: {
      title: 'Verdict Studios - Studio indépendant de jeux vidéo à Gand',
      skip: 'Aller au contenu', navigation: 'Navigation principale', language: 'Langue', legal: 'Informations légales',
      gameNav: 'Le jeu', studioNav: 'Le studio', contact: 'Contact',
      genre: 'Le quiz du droit belge', first: 'Cassation', or: 'ou', last: 'Cachot',
      gameDescription: 'Quatre moyens, un seul tient la route. Plaiderez-vous jusqu’à la Cour de cassation ou finirez-vous au cachot à Saint-Gilles ?',
      offer: 'Le jeu complet est temporairement gratuit.', scope: 'Sans abonnement. La démo en ligne se limite au premier acte.',
      appStore: 'App Store', play: 'Démo en ligne', testing: 'Tester sur Android', discover: 'En savoir plus sur le jeu', art: 'L’avocat de Cassation ou Cachot',
      studioTitle: 'Créé à Gand.', studioDescription: 'Verdict Studios est un studio de jeux vidéo indépendant basé à Gand. Dans notre premier jeu, Cassation ou Cachot, chaque décision révèle l’article de loi ou l’arrêt qui a fait la différence.',
      contactTitle: 'Écrivez-nous.', contactDescription: 'Une question, une suggestion ou un problème ? Faites-le-nous savoir.',
      privacy: 'Politique de confidentialité', deletion: 'Supprimer vos données'
    },
    de: {
      title: 'Verdict Studios - Unabhängiges Spielestudio in Gent',
      skip: 'Zum Inhalt', navigation: 'Hauptnavigation', language: 'Sprache', legal: 'Rechtliche Informationen',
      gameNav: 'Das Spiel', studioNav: 'Das Studio', contact: 'Kontakt',
      genre: 'Das Quiz zum belgischen Recht', first: 'Kassation', or: 'oder', last: 'Knast',
      gameDescription: 'Vier Argumente, nur eines hält vor Gericht stand. Schaffen Sie es bis zum Kassationshof oder landen Sie in einer Zelle in Saint-Gilles?',
      offer: 'Das ganze Spiel ist vorübergehend kostenlos.', scope: 'Kein Abo. Die Webdemo enthält nur den ersten Akt.',
      appStore: 'App Store', play: 'Webdemo', testing: 'Android-Tester werden', discover: 'Mehr über das Spiel', art: 'Der Anwalt aus Kassation oder Knast',
      studioTitle: 'Entwickelt in Gent.', studioDescription: 'Verdict Studios ist ein unabhängiges Spielestudio in Gent. In unserem ersten Spiel, Kassation oder Knast, erfahren Sie nach jeder Entscheidung, welcher Gesetzesartikel oder welches Urteil den Ausschlag gab.',
      contactTitle: 'Schreiben Sie uns.', contactDescription: 'Haben Sie eine Frage, einen Vorschlag oder ein Problem? Wir freuen uns auf Ihre Nachricht.',
      privacy: 'Datenschutzerklärung', deletion: 'Daten löschen'
    },
    en: {
      title: 'Verdict Studios - Independent game studio in Ghent',
      skip: 'Skip to content', navigation: 'Main navigation', language: 'Language', legal: 'Legal information',
      gameNav: 'The game', studioNav: 'The studio', contact: 'Contact',
      genre: 'The Belgian legal quiz', first: 'Cassation', or: 'or', last: 'Cell',
      gameDescription: 'Four arguments. Only one holds up in court. Can you plead your way to the Court of Cassation or will you trade your robe for a cell in Saint-Gilles?',
      offer: 'The full game is temporarily free.', scope: 'No subscription. The browser demo includes only the first act.',
      appStore: 'App Store', play: 'Web demo', testing: 'Become an Android tester', discover: 'More about the game', art: 'The lawyer from Cassation or Cell',
      studioTitle: 'Made in Ghent.', studioDescription: 'Verdict Studios is an independent game studio in Ghent. In our first game, Cassation or Cell, each verdict reveals the statute or court ruling that decided the case.',
      contactTitle: 'Write to us.', contactDescription: 'Have a question, a suggestion, or a problem? Let us know.',
      privacy: 'Privacy policy', deletion: 'Delete your data'
    }
  };
  const requested = new URLSearchParams(location.search).get('lang');
  const lang = Object.hasOwn(copy, requested) ? requested : 'nl';
  const chosen = copy[lang];
  document.documentElement.lang = lang;
  document.title = chosen.title;
  for (const element of document.querySelectorAll('[data-copy]')) element.textContent = chosen[element.dataset.copy];
  for (const element of document.querySelectorAll('[data-label]')) element.setAttribute('aria-label', chosen[element.dataset.label]);
  for (const element of document.querySelectorAll('[data-alt]')) element.alt = chosen[element.dataset.alt];
  const routes = {
    home: lang === 'nl' ? '/' : '/?lang=' + lang,
    game: '/coc/play/' + lang + '/',
    demo: '/coc/play/demo/?lang=' + lang,
    privacy: '/privacy/#' + lang,
    deletion: '/coc/delete-data/#' + lang
  };
  for (const element of document.querySelectorAll('[data-route]')) element.href = routes[element.dataset.route];
  const languages = document.querySelector('.language-nav');
  for (const link of languages.querySelectorAll('a')) {
    if (link.hreflang === lang) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  languages.hidden = false;

  // Both portraits share the same bars. Sample the already loaded image, stopping
  // just above the knuckles, so the first paint and the final frame stay intact.
  const gate = document.querySelector('.gate');
  if (!gate || !matchMedia('(prefers-reduced-motion: no-preference)').matches ||
      !CSS.supports('width', '1cqh')) return;
  const art = document.querySelector('.game-art img');
  function enter() {
    const height = art.naturalHeight;
    if (art.naturalWidth !== 1794 || (height !== 876 && height !== 877) ||
        gate.dataset.sourceHeight === String(height)) return;
    const strips = gate.querySelectorAll('canvas');
    for (const [index, strip] of strips.entries()) {
      const context = strip.getContext('2d');
      if (!context) return;
      context.drawImage(art, index === 0 ? 1076 : 1600, 0, 64, 530, 0, 0, 64, 530);
    }
    // The seasonal portrait is one pixel taller and can replace a cached
    // original mid-slide. Refresh the crop without replaying the entrance.
    gate.dataset.sourceHeight = String(height);
    gate.classList.add('enter');
  }
  art.addEventListener('load', enter);
  if (art.complete) enter();
})();
