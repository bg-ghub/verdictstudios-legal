// Run with: node --test test-privacy-policy.js
// Static regression checks; live URL, rendering and Console declarations are
// verified separately. These tests are not a legal-compliance certification.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, 'privacy', 'index.html'), 'utf8');
const languages = ['nl', 'fr', 'de', 'en'];

test('privacy page remains a public static HTML document with stable language anchors', () => {
  assert.match(html, /<meta charset="utf-8">/i);
  assert.match(html, /<link rel="canonical" href="https:\/\/verdictstudios\.be\/privacy\/">/);
  assert.doesNotMatch(html, /<(?:script|iframe|form)\b/i);
  assert.doesNotMatch(html, /http-equiv="refresh"/i);
  assert.doesNotMatch(html, /noindex|google-analytics|googletagmanager|sendBeacon/i);
  assert.deepEqual([...html.matchAll(/<section id="([^"]+)"/g)].map(m => m[1]), languages);
  for (const lang of languages) {
    assert.match(html, new RegExp(`href="#${lang}"`));
    assert.match(html, new RegExp(`href="/coc/delete-data/#${lang}"`));
  }
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    assert.ok(!/^http:\/\//i.test(href), `insecure link: ${href}`);
  }
});

for (const lang of languages) {
  test(`${lang}: identifies controller, covers current app and required privacy topics`, () => {
    const section = html.match(new RegExp(`<section id="${lang}" lang="${lang}">([\\s\\S]*?)</section>`))?.[1];
    assert.ok(section, `missing language metadata for ${lang}`);
    const text = section.replace(/\s+/g, ' ');
    assert.deepEqual([...section.matchAll(/<h2>(\d+)\./g)].map(m => +m[1]), [1,2,3,4,5,6,7,8,9]);
    for (const item of ['Gauthier Berth', 'Verdict Studios', '0781.961.243',
      'mailto:info@verdictstudios.be', 'GitHub', 'Google Forms/Groups', 'StoreKit',
      'Google Play Billing', 'HTTPS', '2026', 'privacy.apple.com',
      'support.google.com/googleplay/answer/9130646', 'dataprotectionauthority.be']) {
      assert.ok(text.includes(item), `${lang}: missing ${item}`);
    }
    assert.ok(!/8 (?:augustus|août|August) 2026/.test(section), `${lang}: stale date`);
    assert.doesNotMatch(section, /only an\s+anonymised statement|enkel een geanonimiseerde afrekening|seulement un décompte anonymisé|nur eine anonymisierte Abrechnung/i);
    assert.doesNotMatch(section, /use the career code|gebruikt u de carrièrecode|utilisez le code de carrière|verwenden Sie den\s+Laufbahn-Code/i);
  });

  test(`${lang}: native milestones require the named iOS release, enabled service and consent`, () => {
    const section = html.match(new RegExp(`<section id="${lang}" lang="${lang}">([\\s\\S]*?)</section>`))?.[1];
    assert.ok(section);
    const planned = section.match(new RegExp(`<h3 id="analytics-${lang}">([\\s\\S]*?)<h2>5\\.`))?.[1];
    assert.ok(planned, `${lang}: missing versioned analytics section`);
    for (const event of ['first_open', 'demo_started', 'demo_completed', 'unlock_screen_view', 'purchase_confirmed']) {
      assert.ok(planned.includes(`<code>${event}</code>`), `${lang}: missing event ${event}`);
    }
    for (const reason of ['menu', 'demo_complete', 'locked_content']) {
      assert.ok(planned.includes(`<code>${reason}</code>`), `${lang}: missing unlock reason ${reason}`);
    }
    const optOut = {nl:'Opties → Optionele gebruikstellingen → Niet delen',
      fr:'Options → Comptages d’utilisation facultatifs → Ne pas partager',
      de:'Optionen → Optionale Nutzungszählungen → Nicht teilen', en:'Options → Optional usage counts → Do not share'};
    assert.ok(planned.includes(optOut[lang]), `${lang}: missing in-game campaign withdrawal path`);
    for (const value of ['28', '2026', '50', '30', '7', 'HTTPS', 'Hetzner Online', 'GmbH', '1.2.1', 'iOS 1.2.2', '1.2.3', '1.2.4', '1.2.5', 'iOS 1.2.6', '1.2.7', '1.2.11', 'Android', 'TestFlight']) {
      assert.ok(planned.includes(value), `${lang}: missing analytics detail ${value}`);
    }
    assert.doesNotMatch(planned, /AWS|Amazon Web Services|DynamoDB/);
    const required = {
      nl: [/als iOS 1\.2\.2[\s\S]*is uitgebracht, de tellerdienst is ingeschakeld/, /uitdrukkelijke\s+toestemming/, /niet delen/, /Instellingen/, /offline/, /willekeurige code/, /niet absoluut anoniem/, /30 dagen/, /7 dagen/, /niet\s+verzonden berichten/, /geen individuele bijdrage/, /Alleen deelnemers/],
      fr: [/l’App Store, que le service de comptage est activé/, /consentement\s+explicite/, /ne pas partager/, /Réglages/, /hors ligne/, /code aléatoire/, /absolument anonyme/, /30 jours/, /7 jours/, /messages non envoyés/, /contribution individuelle/, /Seules les personnes consentantes/],
      de: [/wenn iOS 1\.2\.2[\s\S]*veröffentlicht ist, der Zähldienst aktiviert ist/, /ausdrückliche Einwilligung/, /nicht teilen/, /Einstellungen/, /offline/, /zufälliger Code/, /nicht als absolut anonym/, /30 Tage/, /7 Tagen/, /unversandte Nachrichten/, /einzelnen Beitrag/, /Nur einwilligende Nutzer/],
      en: [/only if iOS 1\.2\.2[\s\S]*the counting service is enabled/, /explicit consent/, /do not share/, /Settings/, /offline/, /random code/, /not\s+describe this as absolutely anonymous/, /30 days/, /7 days/, /unsent messages/, /individual\s+contribution/, /Only consenting participants/],
    };
    for (const pattern of required[lang]) assert.match(planned, pattern, `${lang}: missing ${pattern}`);
    const hosting = {
      nl: [/Neurenberg, Duitsland \(EU\)/, /geen serverback-ups of snapshots/, /stond de dienst uit/],
      fr: [/Nuremberg, en Allemagne \(UE\)/, /aucune sauvegarde du serveur ni aucun instantané/, /il était désactivé/],
      de: [/Nürnberg,\s+Deutschland \(EU\)/, /keine Server-Sicherungen oder Snapshots/, /war er ausgeschaltet/],
      en: [/Nuremberg, Germany \(EU\)/, /no server\s+backups or snapshots/, /it was switched off/],
    };
    for (const pattern of hosting[lang]) assert.match(planned, pattern, `${lang}: missing verified hosting ${pattern}`);
    assert.doesNotMatch(planned, /Before activation|Vóór activering|Avant toute activation|Vor Aktivierung/);
  });

  test(`${lang}: Umami web measurement is separate, consent-only and accurately pseudonymous`, () => {
    const section = html.match(new RegExp(`<section id="${lang}"[^>]*>([\\s\\S]*?)</section>`))?.[1];
    const website = section?.match(new RegExp(`<h3 id="website-analytics-${lang}">([\\s\\S]*?)<h3 id="support-${lang}">`))?.[1];
    assert.ok(website, `${lang}: missing scoped website analytics section`);
    for (const value of ['Umami', 'analytics.verdictstudios.be', '<code>/coc/</code>', '<code>/coc/play/</code>',
      'Do Not Track', 'Global Privacy Control', '<code>#</code>', 'iOS', 'Android', 'HTTPS', 'Hetzner', '30',
      `/coc/delete-data/#website-delete-${lang}`]) {
      assert.ok(website.includes(value), `${lang}: missing website detail ${value}`);
    }
    const required = {
      nl: [/standaard staat de meting uit/, /<strong>Statistieken toestaan<\/strong>/, /<strong>Niet toestaan<\/strong>/, /<strong>Statistiekvoorkeuren<\/strong>/,
        /geen Umami-aanvragen/, /privacyverklaring en de verwijderpagina laden geen Umami/,
        /lokale browseropslag/, /niet in analyticscookies/, /dagelijks\s+wisselende pseudonieme sessie/,
        /IP-adres tijdelijk/, /regio of stad/, /geen GPS/, /geen garantie van volledige anonimiteit/,
        /niet gelogd/, /geen\s+sessieopnames/, /niet publiek gedeeld/, /niet op naam of e-mailadres/, /Android-testaanmelding/],
      fr: [/désactivée par défaut/, /<strong>Autoriser les statistiques<\/strong>/, /<strong>Ne pas autoriser<\/strong>/, /<strong>Préférences statistiques<\/strong>/,
        /Aucune requête Umami/, /Cette politique et la page de suppression ne chargent pas\s+Umami/,
        /stockage local du navigateur/, /pas\s+dans des cookies d’analyse/, /session pseudonyme qui change chaque jour/,
        /temporairement l’adresse IP/, /région ou une ville/, /pas une position GPS/,
        /pas d’une garantie d’anonymat complet/, /pas journalisés/, /ni enregistrements de session/,
        /sans partage public/, /par nom ou courriel/, /l’inscription au test Android/],
      de: [/standardmäßig ist die Messung aus/, /<strong>Statistiken erlauben<\/strong>/, /<strong>Nicht erlauben<\/strong>/, /<strong>Statistik-Einstellungen<\/strong>/,
        /keine Umami-Anfragen/, /Datenschutzerklärung und die Löschseite laden kein\s+Umami/,
        /lokalen Browserspeicher/, /nicht in Analyse-Cookies/, /täglich wechselnde pseudonyme Sitzung/,
        /IP-Adresse vorübergehend/, /Region oder Stadt/, /kein GPS/, /keine Garantie\s+vollständiger Anonymität/,
        /nicht protokolliert/, /keine Sitzungsaufnahmen/, /nicht öffentlich\s+geteilt/,
        /nicht\s+anhand eines Namens oder einer E-Mail-Adresse/, /Android-Testanmeldung/],
      en: [/off by default/, /<strong>Allow statistics<\/strong>/, /<strong>Do not allow<\/strong>/, /<strong>Statistics preferences<\/strong>/,
        /No Umami requests/, /privacy policy and the\s+deletion page do not load Umami/,
        /browser local\s+storage/, /not analytics cookies/, /pseudonymous session that changes daily/,
        /temporarily processes an IP address/, /region or city/, /not GPS/,
        /not a guarantee of complete anonymity/, /raw web requests and message bodies are not logged/, /no session recordings/,
        /not publicly shared/, /cannot look up a visit by name or email/, /Android test signup/],
    };
    for (const pattern of required[lang]) assert.match(website, pattern, `${lang}: missing ${pattern}`);
    assert.doesNotMatch(website, /stats\.verdictstudios\.be/);
    assert.doesNotMatch(website, /completely anonymous|volledig anoniem zonder|entièrement anonyme sans|vollständig anonym ohne/);
  });
}
