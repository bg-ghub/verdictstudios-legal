'use strict';
const COPY = {
  nl: {
    name:'Cassatie of Cel', subtitle:'Dé Belgische rechtsquiz', skip:'Naar de inhoud',
    intro:'Je tegenstander pleit. Vier antwoorden liggen voor je. Slechts één houdt stand. Kies je verkeerd? Dan ga jij de cel in.',
    try:'Speel het eerste bedrijf', download:'Naar de app', full:'Het volledige spel is nu tijdelijk gratis.',
    image:'Een advocaat grijpt de gouden tralies in een zonovergoten rechtszaal.', language:'Nederlands',
    features:'Zo speel je', tour:'In de rechtszaal', featuresTitle:'Van pleidooi tot vonnis.',
    caseTitle:'Kies je verweer.', caseBody:'Prik door het betoog van de tegenpartij. Twijfel je? Vraag de griffier om een hint.',
    caseAlt:'In het vredegerecht kies je uit vier antwoorden op een vraag over een contract.',
    verdictTitle:'Lees de uitspraak.', verdictBody:'Ontdek waarom je antwoord wel of niet klopt. Volg de link naar de rechtsbron en lees het zelf na.',
    verdictAlt:'De rechter aanvaardt het verweer. De uitleg verwijst naar het Burgerlijk Wetboek.',
    favourTitle:'Kies een gunst.', favourBody:'Win je de zaak? Kies welke hulp je in de volgende zitting goed kunt gebruiken.',
    favourAlt:'De griffie biedt drie gunsten aan voor de volgende zaak.',
    before:'Gratis webdemo', sampleTitle:'Je eerste zaak wacht.',
    sampleBody:'Win twee zaken en neem het op tegen de eerste eindbaas. Je speelt het eerste bedrijf in je browser, zonder account of installatie.',
    sampleCount:'In de studeermodus kun je ook 50 vragen oefenen.', samplePrivacy:'Je voortgang blijft in deze browser en gaat niet mee naar de app.',
    start:'Start de webdemo', actual:'Spelvideo · Klassieke stijl', videoFallback:'Je browser ondersteunt deze video niet.', videoLabel:'Cassatie of Cel in de klassieke stijl',
    app:'In de app', getTitle:'Vier rechtbanken. 1.021 vragen.',
    iosBody:'Speel de hele campagne of oefen per rechtsgebied in de studeermodus. Ook offline, zonder reclame.',
    iosButton:'Bekijk in de App Store', androidTitle:'Android testen',
    androidBody:'De Android-versie zit nog in de gesloten testfase op Google Play. Via het formulier kun je je aanmelden als tester.', androidButton:'Word Android-tester',
    privacy:'Privacy en contact', independent:'Een onafhankelijk spel van Verdict Studios. Niet verbonden aan een overheid of universiteit.'
  },
  fr: {
    name:'Cassation ou Cachot', subtitle:'Le quiz du droit belge', skip:'Aller au contenu',
    intro:'La partie adverse plaide. Sur quatre arguments, un seul tient la route. Si vous vous trompez, c’est vous qui finissez au cachot.',
    try:'Jouer au premier acte', download:'Voir l’app', full:'Le jeu complet est temporairement gratuit.',
    image:'Dans une salle d’audience baignée de soleil, un avocat agrippe des barreaux dorés.', language:'Français',
    features:'Comment jouer', tour:'À l’audience', featuresTitle:'De la plaidoirie au jugement.',
    caseTitle:'Choisissez votre argument.', caseBody:'Repérez la faille dans la plaidoirie adverse. Un doute ? Demandez un indice au greffier.',
    caseAlt:'Devant la justice de paix, quatre réponses sont proposées à une question sur un contrat.',
    verdictTitle:'Lisez le jugement.', verdictBody:'Découvrez pourquoi votre réponse tient ou non. Suivez le lien pour consulter la source juridique.',
    verdictAlt:'Le juge accepte l’argument. L’explication renvoie au Code civil.',
    favourTitle:'Choisissez une faveur.', favourBody:'Vous avez gagné ? Choisissez l’aide qui vous sera la plus utile à la prochaine audience.',
    favourAlt:'Le greffe propose trois faveurs pour la prochaine affaire.',
    before:'Démo gratuite en ligne', sampleTitle:'Votre première affaire vous attend.',
    sampleBody:'Gagnez deux affaires, puis affrontez le premier boss. Jouez au premier acte dans votre navigateur, sans compte ni installation.',
    sampleCount:'Le mode révision propose aussi 50 questions.', samplePrivacy:'Votre progression reste dans ce navigateur et n’est pas transférée à l’app.',
    start:'Lancer la démo', actual:'Vidéo du jeu · Style classique', videoFallback:'Votre navigateur ne prend pas en charge cette vidéo.', videoLabel:'Cassation ou Cachot en style classique',
    app:'Dans l’app', getTitle:'Quatre juridictions. 1 021 questions.',
    iosBody:'Jouez toute la campagne ou révisez par matière. Le jeu fonctionne aussi hors ligne, sans publicité.',
    iosButton:'Voir sur l’App Store', androidTitle:'Tester sur Android',
    androidBody:'La version Android est en test fermé sur Google Play. Remplissez le formulaire pour proposer votre candidature.', androidButton:'Devenir testeur Android',
    privacy:'Confidentialité et contact', independent:'Un jeu indépendant de Verdict Studios, sans lien avec une autorité publique ou une université.'
  },
  de: {
    name:'Kassation oder Knast', subtitle:'Das Quiz zum belgischen Recht', skip:'Zum Inhalt',
    intro:'Die Gegenseite plädiert. Von vier Argumenten hält nur eines stand. Liegst du falsch, landest du selbst im Knast.',
    try:'Ersten Akt spielen', download:'Zur App', full:'Das komplette Spiel ist jetzt für kurze Zeit kostenlos.',
    image:'Ein Anwalt greift im sonnendurchfluteten Gerichtssaal nach goldenen Gitterstäben.', language:'Deutsch',
    features:'So spielst du', tour:'Im Gerichtssaal', featuresTitle:'Vom Plädoyer zum Urteil.',
    caseTitle:'Wähle dein Argument.', caseBody:'Finde die Schwachstelle im Plädoyer der Gegenseite. Du bist unsicher? Bitte die Geschäftsstelle um einen Hinweis.',
    caseAlt:'Vor dem Friedensgericht stehen vier Antworten auf eine Frage zum Vertragsschluss zur Wahl.',
    verdictTitle:'Lies das Urteil.', verdictBody:'Erfahre, warum deine Antwort richtig oder falsch ist. Über den Link kannst du die Rechtsquelle nachlesen.',
    verdictAlt:'Das Gericht folgt dem Argument. Die Erklärung verweist auf das Zivilgesetzbuch.',
    favourTitle:'Wähle einen Vorteil.', favourBody:'Den Fall gewonnen? Entscheide, welche Hilfe du bei der nächsten Verhandlung am besten brauchen kannst.',
    favourAlt:'Die Geschäftsstelle bietet drei Vorteile für den nächsten Fall an.',
    before:'Kostenlose Webdemo', sampleTitle:'Dein erster Fall wartet.',
    sampleBody:'Gewinne zwei Fälle und tritt gegen den ersten Endgegner an. Den ersten Akt spielst du im Browser, ohne Konto und ohne Installation.',
    sampleCount:'Im Lernmodus kannst du außerdem mit 50 Fragen üben.', samplePrivacy:'Dein Fortschritt bleibt in diesem Browser und wird nicht in die App übernommen.',
    start:'Webdemo starten', actual:'Spielvideo · Klassischer Stil', videoFallback:'Dein Browser unterstützt dieses Video nicht.', videoLabel:'Kassation oder Knast im klassischen Stil',
    app:'In der App', getTitle:'Vier Gerichte. 1.021 Fragen.',
    iosBody:'Spiele die ganze Kampagne oder übe nach Rechtsgebiet im Lernmodus. Auch offline und ohne Werbung.',
    iosButton:'Im App Store ansehen', androidTitle:'Auf Android testen',
    androidBody:'Die Android-Version befindet sich noch im geschlossenen Test bei Google Play. Über das Formular kannst du dich dafür anmelden.', androidButton:'Zum Android-Test anmelden',
    privacy:'Datenschutz und Kontakt', independent:'Ein unabhängiges Spiel von Verdict Studios, ohne Verbindung zu Behörden oder Universitäten.'
  },
  en: {
    name:'Cassation or Cell', subtitle:'The Belgian legal quiz', skip:'Skip to content',
    intro:'Opposing counsel makes their case. You have four arguments, but only one holds up in court. Get it wrong and you’re the one behind bars.',
    try:'Play the first act', download:'Get the app', full:'The full game is temporarily free.',
    image:'A lawyer grips golden bars in a sunlit courtroom.', language:'English',
    features:'How to play', tour:'In the courtroom', featuresTitle:'From argument to verdict.',
    caseTitle:'Choose your defence.', caseBody:'Find the flaw in the other side’s argument. Stuck? Ask the clerk for a hint.',
    caseAlt:'Four possible answers to a contract question in the Justice of the Peace court.',
    verdictTitle:'Read the ruling.', verdictBody:'Find out why your answer was right or wrong. Follow the link to read the legal source for yourself.',
    verdictAlt:'The court accepts the argument. The explanation cites the Civil Code.',
    favourTitle:'Pick a favour.', favourBody:'Won your case? Choose the help you want to take into your next hearing.',
    favourAlt:'The registry offers three favours for the next case.',
    before:'Free browser demo', sampleTitle:'Your first case awaits.',
    sampleBody:'Win two cases, then face the first boss. Play the first act in your browser without an account or installation.',
    sampleCount:'Study mode also lets you practise with 50 questions.', samplePrivacy:'Your progress stays in this browser and doesn’t carry over to the app.',
    start:'Start the web demo', actual:'Gameplay · Classic theme', videoFallback:'Your browser does not support this video.', videoLabel:'Cassation or Cell in the Classic theme',
    app:'In the app', getTitle:'Four courts. 1,021 questions.',
    iosBody:'Play the entire campaign or practise by area of law in study mode. Play offline, with no ads.',
    iosButton:'View on the App Store', androidTitle:'Test on Android',
    androidBody:'The Android version is still in closed testing on Google Play. Use the form to apply for a place in the test.', androidButton:'Apply to test on Android',
    privacy:'Privacy and contact', independent:'An independent game by Verdict Studios, unaffiliated with any government or university.'
  }
};
const SEO = {
  nl:{title:'Cassatie of Cel - Belgische rechtsquiz | Verdict Studios',description:'Speel het eerste bedrijf van Cassatie of Cel in je browser. Het volledige spel met 1.021 vragen over Belgisch recht is nu tijdelijk gratis in de app.',locale:'nl_BE'},
  fr:{title:'Cassation ou Cachot - Quiz de droit belge | Verdict Studios',description:'Jouez au premier acte de Cassation ou Cachot en ligne. Le jeu complet et ses 1 021 questions de droit belge sont temporairement gratuits dans l’app.',locale:'fr_BE'},
  de:{title:'Kassation oder Knast - Belgisches Rechtsquiz | Verdict Studios',description:'Spiele den ersten Akt von Kassation oder Knast im Browser. Die App mit allen 1.021 Fragen zum belgischen Recht ist für kurze Zeit kostenlos.',locale:'de_DE'},
  en:{title:'Cassation or Cell - Belgian Legal Quiz | Verdict Studios',description:'Play the first act of Cassation or Cell in your browser. The full game with 1,021 Belgian law questions is temporarily free in the app.',locale:'en_GB'}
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
for (const image of document.querySelectorAll('[data-scene]')) {
  const scene = image.dataset.scene;
  image.alt = copy[scene+'Alt'];
  image.src = pagePrefix+'assets/'+scene+'-'+lang+'.webp';
}
// Keep the consent component, its buttons and its default-off behaviour intact.
// Place it after the game introduction, before the first gameplay screenshots.
document.addEventListener('DOMContentLoaded',()=>{
  const consent = document.getElementById('coc-analytics-consent');
  if (consent) document.getElementById('features').before(consent);
});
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
