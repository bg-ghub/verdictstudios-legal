'use strict';
const COPY = {
  nl: {
    name:'Cassatie of Cel',subtitle:'Dé Belgische rechtsquiz',skip:'Naar de inhoud',hook:'Ken jij het Belgische recht?',
    intro:'Met het volledige spel kun je meer dan 1.000 vragen over Belgisch recht oefenen. Begin gratis met het eerste bedrijf, in je browser of in de app.',try:'Speel het eerste bedrijf',watch:'Bekijk de video',assurance:'Geen abonnement. Geen reclame. Het volledige spel werkt offline.',
    sourceTitle:'Niet alleen het juiste antwoord',sourceBody:'Lees waarom het klopt en raadpleeg de juridische bron. Met extra vragen over het nieuwe Strafwetboek, strafvordering en sociaal strafrecht.',
    playTitle:'Eén fout. De cel.',playBody:'Klim door de Belgische rechtbanken, kies gunsten en zet je hulplijnen slim in. Of kies de oefenrang en leer zonder klok.',studyTitle:'Ook zonder een run te spelen',studyBody:'Zoek vragen, oefen per rechtsgebied, bewaar bladwijzers en herhaal wat je nog niet beheerst. In het Nederlands, Frans, Duits of Engels.',
    before:'Speel in je browser',sampleTitle:'Je eerste zaak wacht.',sampleBody:'Speel hetzelfde eerste bedrijf als in de gratis app. Pleit als Stagiair of Advocaat, zet je hulplijnen in en neem het op tegen de Querulant.',sampleCount:'Oefen ook met de 50 gratis studievragen',sampleFree:'Gratis, zonder account of installatie',samplePrivacy:'Je voortgang blijft in deze browser en gaat niet mee naar de app',start:'Speel het eerste bedrijf',sampleLimit:'In de app kun je met één aankoop de rest van de campagne en de volledige vragenbank ontgrendelen.',
    actual:'Gameplayvideo',videoTitle:'Zo speelt het.',videoFallback:'Je browser ondersteunt deze video niet.',videoLabel:'Gameplayvideo van Cassatie of Cel',full:'Het volledige spel',getTitle:'Neem de rechtbank mee.',iosBody:'Gratis demo, met een optionele eenmalige aankoop om het volledige spel te ontgrendelen. Bekijk de actuele prijs in de App Store.',iosButton:'Bekijk in de App Store',androidTitle:'Test mee op Google Play',androidBody:'De Android-versie zit nog in de gesloten testfase. Meld je aan via het testerformulier; daar vind je de voorwaarden en installatie-instructies.',androidButton:'Word Android-tester',privacyNote:'Optionele webstatistieken alleen na uw toestemming. Geen advertentietrackers.',privacy:'Privacy en contact',independent:'Een onafhankelijk spel van Verdict Studios. Niet verbonden aan of uitgegeven door een overheid of universiteit.',image:'Een advocaat achter de gouden tralies van een cel',features:'Wat zit er in het spel?',language:'Nederlands'
  },
  fr: {
    name:'Cassation ou Cachot',subtitle:'Le quiz du droit belge',skip:'Aller au contenu',hook:'Connaissez-vous le droit belge ?',
    intro:'Le jeu complet propose plus de 1 000 questions de droit belge. Commencez gratuitement par le premier acte, dans votre navigateur ou dans l’app.',try:'Jouer au premier acte',watch:'Voir la vidéo',assurance:'Sans abonnement. Sans publicité. Le jeu complet fonctionne hors ligne.',
    sourceTitle:'Plus qu’une bonne réponse',sourceBody:'Comprenez pourquoi la réponse est correcte et consultez sa source juridique. Avec des questions supplémentaires sur le nouveau Code pénal, la procédure pénale et le droit pénal social.',
    playTitle:'Une erreur. Le cachot.',playBody:'Gravissez les juridictions belges, choisissez vos faveurs et utilisez vos aides à bon escient. Ou apprenez sans chronomètre avec le rang d’entraînement.',studyTitle:'Révisez aussi à votre rythme',studyBody:'Recherchez des questions, révisez par matière, ajoutez des favoris et reprenez ce qui vous échappe encore. En néerlandais, français, allemand ou anglais.',
    before:'Dans votre navigateur',sampleTitle:'Votre première affaire vous attend.',sampleBody:'Jouez au même premier acte que dans l’app gratuite. Plaidez au rang de Stagiaire ou d’Avocat, utilisez vos aides et affrontez votre premier adversaire.',sampleCount:'Révisez aussi les 50 questions gratuites',sampleFree:'Gratuit, sans compte ni installation',samplePrivacy:'Votre progression reste dans ce navigateur et n’est pas transférée à l’app',start:'Jouer au premier acte',sampleLimit:'Un achat unique dans l’app débloque la suite de la campagne et toute la banque de questions.',
    actual:'Vidéo du jeu',videoTitle:'Voyez comment jouer.',videoFallback:'Votre navigateur ne prend pas en charge cette vidéo.',videoLabel:'Vidéo du jeu Cassation ou Cachot',full:'Le jeu complet',getTitle:'Emportez le tribunal.',iosBody:'Démo gratuite, avec un achat unique facultatif pour débloquer le jeu complet. Consultez le prix actuel sur l’App Store.',iosButton:'Voir sur l’App Store',androidTitle:'Testez sur Google Play',androidBody:'La version Android est encore en test fermé. Inscrivez-vous via le formulaire de test ; vous y trouverez les conditions et les instructions d’installation.',androidButton:'Devenir testeur Android',privacyNote:'Statistiques web facultatives uniquement après votre accord. Aucun traceur publicitaire.',privacy:'Confidentialité et contact',independent:'Un jeu indépendant de Verdict Studios. Sans affiliation à une autorité publique ou à une université.',image:'Un avocat derrière les barreaux dorés d’une cellule',features:'Que contient le jeu ?',language:'Français'
  },
  de: {
    name:'Kassation oder Knast',subtitle:'Das Quiz zum belgischen Recht',skip:'Zum Inhalt',hook:'Wie gut kennen Sie belgisches Recht?',
    intro:'Das vollständige Spiel enthält über 1.000 Fragen zum belgischen Recht. Spielen Sie den ersten Akt kostenlos im Browser oder in der App.',try:'Ersten Akt spielen',watch:'Video ansehen',assurance:'Kein Abo. Keine Werbung. Das vollständige Spiel funktioniert offline.',
    sourceTitle:'Mehr als die richtige Antwort',sourceBody:'Lesen Sie die Begründung und prüfen Sie die Rechtsquelle. Mit zusätzlichen Fragen zum neuen Strafgesetzbuch, zum Strafprozessrecht und zum Sozialstrafrecht.',
    playTitle:'Ein Fehler. Die Zelle.',playBody:'Steigen Sie durch die belgischen Gerichte auf, wählen Sie Vorteile und setzen Sie Hilfen geschickt ein. Oder lernen Sie im Übungsrang ohne Zeitdruck.',studyTitle:'Lernen geht auch ohne Spielrunde',studyBody:'Suchen Sie Fragen, üben Sie nach Rechtsgebiet, setzen Sie Lesezeichen und wiederholen Sie offene Lerninhalte. Auf Niederländisch, Französisch, Deutsch oder Englisch.',
    before:'Im Browser spielen',sampleTitle:'Ihr erster Fall wartet.',sampleBody:'Spielen Sie denselben ersten Akt wie in der kostenlosen App. Plädieren Sie als Referendar oder Anwalt, setzen Sie Ihre Hilfen ein und bestehen Sie die erste Schlussverhandlung.',sampleCount:'Üben Sie auch mit den 50 kostenlosen Lernfragen',sampleFree:'Kostenlos, ohne Konto oder Installation',samplePrivacy:'Ihr Fortschritt bleibt in diesem Browser und wird nicht in die App übertragen',start:'Ersten Akt spielen',sampleLimit:'Ein einmaliger Kauf in der App schaltet die übrigen Akte und die vollständige Fragensammlung frei.',
    actual:'Spielvideo',videoTitle:'So wird gespielt.',videoFallback:'Ihr Browser unterstützt dieses Video nicht.',videoLabel:'Spielvideo von Kassation oder Knast',full:'Das vollständige Spiel',getTitle:'Das Gericht für unterwegs.',iosBody:'Kostenlose Demo, mit einem optionalen einmaligen Kauf zum Freischalten des vollständigen Spiels. Den aktuellen Preis finden Sie im App Store.',iosButton:'Im App Store ansehen',androidTitle:'Bei Google Play mittesten',androidBody:'Die Android-Version befindet sich noch im geschlossenen Test. Im Testformular finden Sie die Bedingungen und die Installationsanleitung.',androidButton:'Android-Tester werden',privacyNote:'Optionale Website-Statistiken nur mit Ihrer Einwilligung. Keine Werbetracker.',privacy:'Datenschutz und Kontakt',independent:'Ein unabhängiges Spiel von Verdict Studios. Keine Verbindung zu einer Behörde oder Universität.',image:'Ein Anwalt hinter den goldenen Stäben einer Gefängniszelle',features:'Was bietet das Spiel?',language:'Deutsch'
  },
  en: {
    name:'Cassation or Cell',subtitle:'The Belgian Legal Quiz',skip:'Skip to content',hook:'How well do you know Belgian law?',
    intro:'The full game has more than 1,000 questions on Belgian law. Play the first act free in your browser or in the app.',try:'Play the first act',watch:'Watch gameplay',assurance:'No subscription. No ads. The full game works offline.',
    sourceTitle:'More than the right answer',sourceBody:'Read why the answer holds and check the legal source. With additional questions on the new Penal Code, criminal procedure and social criminal law.',
    playTitle:'One mistake. The cell.',playBody:'Climb through the Belgian courts, choose your favours and use your lifelines wisely. Or learn without a clock in the practice rank.',studyTitle:'Study without playing a run',studyBody:'Search questions, practise by field, bookmark important points and revisit what you haven’t mastered. In Dutch, French, German or English.',
    before:'Play in your browser',sampleTitle:'Your first case awaits.',sampleBody:'Play the same first act as the free app. Choose Trainee or Counsel, call on your lifelines and face your first courtroom boss.',sampleCount:'Practise with all 50 free study questions, too',sampleFree:'Free, with no account or installation',samplePrivacy:'Progress stays in this browser and does not transfer to the app',start:'Play the first act',sampleLimit:'A one-time purchase in the app unlocks the remaining acts and the full question bank.',
    actual:'Gameplay video',videoTitle:'See how it plays.',videoFallback:'Your browser does not support this video.',videoLabel:'Gameplay video of Cassation or Cell',full:'The full game',getTitle:'Take the courtroom with you.',iosBody:'Free demo, with an optional one-time purchase to unlock the full game. See the current price on the App Store.',iosButton:'View on the App Store',androidTitle:'Test on Google Play',androidBody:'The Android version is still in closed testing. Sign up through the tester form for the conditions and installation instructions.',androidButton:'Become an Android tester',privacyNote:'Optional website statistics only after your consent. No advertising trackers.',privacy:'Privacy and contact',independent:'An independent game by Verdict Studios. Not affiliated with a government or university.',image:'A lawyer behind the golden bars of a prison cell',features:'What is in the game?',language:'English'
  }
};
// These descriptions are also used by the static localized-page generator.
// The generated pages expose their language before JavaScript runs, rather than
// relying on social/search crawlers to render a query-string translation.
const SEO = {
  nl: {title:'Cassatie of Cel — Belgische rechtsquiz | Verdict Studios',description:'Speel het eerste bedrijf van Cassatie of Cel gratis in je browser. Pleit als Stagiair of Advocaat en oefen met 50 vragen over Belgisch recht.',locale:'nl_BE'},
  fr: {title:'Cassation ou Cachot — Quiz de droit belge | Verdict Studios',description:'Jouez gratuitement au premier acte de Cassation ou Cachot dans votre navigateur. Plaidez au tribunal et révisez 50 questions de droit belge.',locale:'fr_BE'},
  de: {title:'Kassation oder Knast — Belgisches Rechtsquiz | Verdict Studios',description:'Spielen Sie den ersten Akt von Kassation oder Knast kostenlos im Browser. Plädieren Sie vor Gericht und üben Sie mit 50 Fragen zum belgischen Recht.',locale:'de_DE'},
  en: {title:'Cassation or Cell — Belgian Legal Quiz | Verdict Studios',description:'Play the first act of Cassation or Cell free in your browser. Plead your case in court and practise with 50 Belgian law questions.',locale:'en_GB'}
};
const PUBLIC_BASE = 'https://verdictstudios.be/coc/play/';
const requested = new URLSearchParams(location.search).get('lang');
const browserLanguage = String(navigator.language || 'nl').slice(0,2).toLowerCase();
const staticLanguage = document.documentElement.dataset.pageLanguage;
const isStaticLanguage = Object.hasOwn(COPY, staticLanguage);
const lang = isStaticLanguage ? staticLanguage : Object.hasOwn(COPY, requested) ? requested : Object.hasOwn(COPY, browserLanguage) ? browserLanguage : 'nl';
const copy = COPY[lang];
const seo = SEO[lang];
const pagePrefix = isStaticLanguage ? '../' : '';
const canonical = `${PUBLIC_BASE}${lang}/`;
document.documentElement.lang = lang;
window.CoCWebAnalytics?.setLanguage(lang);
document.title = seo.title;
document.querySelector('meta[name="description"]').setAttribute('content',seo.description);
document.querySelector('link[rel="canonical"]').href = canonical;
for (const [selector,value] of [
  ['meta[property="og:title"]',seo.title],['meta[property="og:description"]',seo.description],
  ['meta[property="og:url"]',canonical],['meta[property="og:locale"]',seo.locale],
  ['meta[property="og:image:alt"]',copy.image],['meta[name="twitter:title"]',seo.title],
  ['meta[name="twitter:description"]',seo.description],['meta[name="twitter:image:alt"]',copy.image]
]) document.querySelector(selector).setAttribute('content',value);
const otherLocales = Object.keys(SEO).filter(key=>key!==lang).map(key=>SEO[key].locale);
document.querySelectorAll('meta[property="og:locale:alternate"]').forEach((element,index)=>element.setAttribute('content',otherLocales[index]));
for (const element of document.querySelectorAll('[data-copy]')) {
  const value = copy[element.dataset.copy];
  if (typeof value === 'string') element.textContent = value;
}
for (const link of document.querySelectorAll('[data-lang]')) {
  link.href = `${pagePrefix}${link.dataset.lang}/`;
  if (link.dataset.lang === lang) link.setAttribute('aria-current','page');
}
for (const id of ['hero-demo','sample-demo']) document.getElementById(id).href = `${pagePrefix}demo/?lang=${lang}`;
document.querySelector('a.studio').href = `/?lang=${lang}`;
document.querySelector('a[data-copy="privacy"]').href = `/privacy/#${lang}`;
document.getElementById('hero-image').alt = copy.image;
document.getElementById('features').setAttribute('aria-label',copy.features);
const video = document.getElementById('gameplay');
video.poster = `${pagePrefix}video/poster-${lang}.jpg`;
video.setAttribute('aria-label',copy.videoLabel);
document.getElementById('video-source').src = `${pagePrefix}video/promo-${lang}.mp4`;
const track = document.getElementById('video-track');
track.src = `${pagePrefix}video/promo-${lang}.vtt`;
track.srclang = lang;
track.label = copy.language;
// Resolve the language before enabling GIF-like playback, so no default-language
// clip starts downloading first. Native controls keep the loop easy to pause.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
video.muted = true;
video.defaultMuted = true;
video.loop = true;
video.autoplay = !reducedMotion.matches;
video.load();
if (video.autoplay) {
  // Power/data-saving modes may still block autoplay; leave manual controls usable.
  void video.play().catch(() => {});
}
reducedMotion.addEventListener('change', event => {
  if (event.matches) {
    video.autoplay = false;
    video.pause();
  }
  // Do not resume automatically after the visitor has paused the video.
});
