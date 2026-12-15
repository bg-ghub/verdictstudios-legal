'use strict';
(() => {
  const copy = {
    nl: {
      title: 'Verdict Studios — Onafhankelijke gamestudio in Gent',
      skip: 'Naar de inhoud', navigation: 'Hoofdnavigatie', language: 'Taal', legal: 'Juridische informatie',
      gameNav: 'Het spel', studioNav: 'De studio', contact: 'Contact',
      location: 'Onafhankelijke gamestudio · Gent, België', headline: 'Spellen die je aan het denken zetten.',
      intro: 'Verdict Studios maakt spellen waarin nieuwsgierigheid loont. In ons eerste spel stap je zelf de Belgische rechtbank binnen.',
      featured: 'Ons eerste spel', gameTitle: 'Cassatie of Cel',
      gameDescription: 'Vier Belgische rechtbanken, echte rechtsvragen en telkens één antwoord dat standhoudt. Speel het eerste bedrijf gratis in je browser.',
      play: 'Speel de gratis demo', discover: 'Ontdek het spel', art: 'Een advocaat achter de gouden tralies van een cel',
      studioTitle: 'Gemaakt in Gent.', studioDescription: 'Cassatie of Cel brengt spel en studie samen. Elke rechtsvraag verwijst naar de bijbehorende rechtsbron, zodat je ook ontdekt waarom een antwoord klopt.',
      contactTitle: 'Schrijf ons.', contactDescription: 'Een vraag, een suggestie of iets dat niet werkt? Laat het ons weten.',
      privacy: 'Privacyverklaring', deletion: 'Gegevens verwijderen'
    },
    fr: {
      title: 'Verdict Studios — Studio indépendant de jeux vidéo à Gand',
      skip: 'Aller au contenu', navigation: 'Navigation principale', language: 'Langue', legal: 'Informations légales',
      gameNav: 'Le jeu', studioNav: 'Le studio', contact: 'Contact',
      location: 'Studio indépendant de jeux vidéo · Gand, Belgique', headline: 'Des jeux qui font réfléchir.',
      intro: 'Verdict Studios crée des jeux qui récompensent la curiosité. Dans notre premier jeu, c’est à vous de plaider devant les tribunaux belges.',
      featured: 'Notre premier jeu', gameTitle: 'Cassation ou Cachot',
      gameDescription: 'Quatre juridictions belges, de vraies questions de droit et une seule réponse qui tient la route. Jouez gratuitement au premier acte dans votre navigateur.',
      play: 'Jouer à la démo gratuite', discover: 'Découvrir le jeu', art: 'Un avocat derrière les barreaux dorés d’une cellule',
      studioTitle: 'Créé à Gand.', studioDescription: 'Cassation ou Cachot allie jeu et révision. Chaque question renvoie à sa source juridique pour vous aider à comprendre pourquoi la réponse est juste.',
      contactTitle: 'Écrivez-nous.', contactDescription: 'Une question, une suggestion ou un problème ? Faites-le-nous savoir.',
      privacy: 'Politique de confidentialité', deletion: 'Supprimer vos données'
    },
    de: {
      title: 'Verdict Studios — Unabhängiges Spielestudio in Gent',
      skip: 'Zum Inhalt', navigation: 'Hauptnavigation', language: 'Sprache', legal: 'Rechtliche Informationen',
      gameNav: 'Das Spiel', studioNav: 'Das Studio', contact: 'Kontakt',
      location: 'Unabhängiges Spielestudio · Gent, Belgien', headline: 'Spiele, die zum Nachdenken anregen.',
      intro: 'Verdict Studios entwickelt Spiele, in denen sich Neugier lohnt. In unserem ersten Spiel treten Sie selbst vor belgische Gerichte.',
      featured: 'Unser erstes Spiel', gameTitle: 'Kassation oder Knast',
      gameDescription: 'Vier belgische Gerichte, echte Rechtsfragen und jeweils nur eine Antwort, die standhält. Spielen Sie den ersten Akt kostenlos im Browser.',
      play: 'Kostenlose Demo spielen', discover: 'Spiel entdecken', art: 'Ein Anwalt hinter den goldenen Gittern einer Zelle',
      studioTitle: 'Entwickelt in Gent.', studioDescription: 'Kassation oder Knast verbindet Spielen und Lernen. Zu jeder Rechtsfrage gibt es einen Quellenverweis, damit Sie nachvollziehen können, warum die Antwort richtig ist.',
      contactTitle: 'Schreiben Sie uns.', contactDescription: 'Haben Sie eine Frage, einen Vorschlag oder ein Problem? Wir freuen uns auf Ihre Nachricht.',
      privacy: 'Datenschutzerklärung', deletion: 'Daten löschen'
    },
    en: {
      title: 'Verdict Studios — Independent game studio in Ghent',
      skip: 'Skip to content', navigation: 'Main navigation', language: 'Language', legal: 'Legal information',
      gameNav: 'The game', studioNav: 'The studio', contact: 'Contact',
      location: 'Independent game studio · Ghent, Belgium', headline: 'Games that make you think.',
      intro: 'Verdict Studios makes games that reward curiosity. In our first game, you take the floor in a Belgian courtroom.',
      featured: 'Our first game', gameTitle: 'Cassation or Cell',
      gameDescription: 'Four Belgian courts, real questions of law, and only one answer that holds up each time. Play the first act free in your browser.',
      play: 'Play the free demo', discover: 'Explore the game', art: 'A lawyer behind the golden bars of a cell',
      studioTitle: 'Made in Ghent.', studioDescription: 'Cassation or Cell brings play and study together. Each law question links to its source, so you can see why the answer is right.',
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
    game: lang === 'nl' ? '/coc/' : '/coc/play/' + lang + '/',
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
})();
