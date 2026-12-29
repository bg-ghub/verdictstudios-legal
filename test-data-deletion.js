// Run with: node --test test-data-deletion.js
// Static regression checks only; live availability and rendering are checked separately.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, 'coc', 'delete-data', 'index.html'), 'utf8');
const languages = ['nl', 'fr', 'de', 'en'];
const deletionEmail = 'mailto:info@verdictstudios.be?subject=Data%20Deletion%20Cassatie%20of%20Cel';

test('deletion page is public, static, responsive HTML with stable language anchors', () => {
  assert.match(html, /<meta charset="utf-8">/i);
  assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/i);
  assert.match(html, /<link rel="canonical" href="https:\/\/verdictstudios\.be\/coc\/delete-data\/">/);
  assert.match(html, /@media\(max-width:480px\)/);
  assert.deepEqual([...html.matchAll(/<section id="([^"]+)"/g)].map(m => m[1]), languages);
  assert.doesNotMatch(html, /<(?:script|iframe|form|input|button|img|video|audio|object|embed)\b/i);
  assert.doesNotMatch(html, /http-equiv\s*=\s*["']refresh|noindex/i);
  assert.doesNotMatch(html, /google-analytics|googletagmanager|sendBeacon|fetch\s*\(|XMLHttpRequest|url\s*\(|@import|\bon\w+\s*=/i);
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    assert.ok(/^(?:https:\/\/|mailto:|#)/i.test(href), `unexpected or insecure link: ${href}`);
  }
  for (const lang of languages) assert.match(html, new RegExp(`href="#${lang}" lang="${lang}"`));
});

for (const lang of languages) {
  test(`${lang}: complete four-step deletion instructions and responsible-party details`, () => {
    const section = html.match(new RegExp(`<section id="${lang}" lang="${lang}" aria-labelledby="title-${lang}">([\\s\\S]*?)</section>`))?.[1];
    assert.ok(section, `missing language metadata for ${lang}`);
    assert.match(section, new RegExp(`<h1 id="title-${lang}">`));
    assert.deepEqual([...section.matchAll(/<h2>(\d+)\./g)].map(m => +m[1]), [1, 2, 3, 4]);
    for (const item of ['Gauthier Berth', 'Verdict Studios', '0781.961.243',
      'Android', 'iPhone/iPad', 'iCloud', 'Google', 'Game Center',
      '2026', 'Data Deletion Cassatie of Cel', deletionEmail,
      'mailto:info@verdictstudios.be', 'https://privacy.apple.com/',
      'https://play.google.com/games/profile',
      'https://support.google.com/googleplay/answer/9130646',
      `https://verdictstudios.be/privacy/#${lang}`]) {
      assert.ok(section.includes(item), `${lang}: missing ${item}`);
    }
    // Retention of the prepared optional counter is specified separately. Do
    // not invent a 30/60/90-day deletion SLA for support or platform records.
    const withoutPlannedAnalytics = section.replace(/<h3 id="analytics-delete-[^"]+">[\s\S]*?(?=<h2>2\.)/, '');
    assert.doesNotMatch(withoutPlannedAnalytics, /\b(?:30|60|90)\s*(?:days|dagen|jours|Tage)\b/i);
  });

  test(`${lang}: versioned iOS analytics withdrawal, verified hosting and retention are explicit`, () => {
    const section = html.match(new RegExp(`<section id="${lang}"[^>]*>([\\s\\S]*?)</section>`))?.[1];
    const planned = section?.match(new RegExp(`<h3 id="analytics-delete-${lang}">([\\s\\S]*?)<h3 id="website-delete-${lang}">`))?.[1];
    assert.ok(planned, `${lang}: missing versioned analytics deletion section`);
    const optOut = {nl:'Opties → Optionele gebruikstellingen → Niet delen',
      fr:'Options → Comptages d’utilisation facultatifs → Ne pas partager',
      de:'Optionen → Optionale Nutzungszählungen → Nicht teilen', en:'Options → Optional usage counts → Do not share'};
    assert.ok(planned.includes(optOut[lang]), `${lang}: missing in-game campaign withdrawal path`);
    for (const value of ['7', '30', '32', 'Hetzner', 'GmbH', '1.2.1', 'iOS 1.2.2', '1.2.3', '1.2.4', '1.2.5', 'iOS 1.2.6', '1.2.7', '1.2.11', 'Android', 'TestFlight', `https://verdictstudios.be/privacy/#analytics-${lang}`]) {
      assert.ok(planned.includes(value), `${lang}: missing ${value}`);
    }
    const required = {
      nl: [/alleen mogelijk als/, /Instellingen/, /uitdrukkelijke toestemming/, /nog niet verzonden berichten/, /offline/, /afgeleverd bericht/, /geen gedeelde installatie-ID/, /fysiek verwijderd/, /geen serverback-ups of snapshots/, /Neurenberg, Duitsland \(EU\)/, /tellerdienst is ingeschakeld/],
      fr: [/n’est possible que si/, /Réglages/, /consentement explicite/, /messages non envoyés/, /hors ligne/, /message déjà livré/, /pas d’identifiant d’installation/, /supprimé physiquement/, /aucune sauvegarde du serveur ni aucun instantané/, /Nuremberg, en Allemagne \(UE\)/, /service de comptage est activé/],
      de: [/nur möglich, wenn/, /Einstellungen/, /ausdrücklich einwilligen/, /unversandte Nachrichten/, /Offline-Zugang/, /zugestellte Nachrichten/, /keine gemeinsame Installations-ID/, /physisch\s+gelöscht/, /Server-Sicherungen oder Snapshots sind nicht eingerichtet/, /Nürnberg, Deutschland \(EU\)/, /Zähldienst aktiviert ist/],
      en: [/only when/, /Settings/, /explicit consent/, /delete unsent messages/, /offline access/, /message already delivered/, /no shared installation ID/, /physically removed/, /no server backups or snapshots/, /Nuremberg, Germany \(EU\)/, /counting service is enabled/],
    };
    for (const pattern of required[lang]) assert.match(planned, pattern, `${lang}: missing ${pattern}`);
    assert.doesNotMatch(planned, /Before activation|Vóór activering|Avant toute activation|Vor Aktivierung/);
  });

  test(`${lang}: website consent withdrawal and pseudonymous-record deletion are distinguished`, () => {
    const section = html.match(new RegExp(`<section id="${lang}"[^>]*>([\\s\\S]*?)</section>`))?.[1];
    const website = section?.match(new RegExp(`<h3 id="website-delete-${lang}">([\\s\\S]*?)<h2>2\\.`))?.[1];
    assert.ok(website, `${lang}: missing website deletion section`);
    for (const value of ['Umami', '<code>/coc/</code>', '<code>/coc/play/</code>',
      'Do Not Track', 'Global Privacy', '30', 'Hetzner', 'GmbH',
      `https://verdictstudios.be/coc/?lang=${lang}`, `https://verdictstudios.be/privacy/#website-analytics-${lang}`]) {
      assert.ok(website.includes(value), `${lang}: missing website deletion detail ${value}`);
    }
    const required = {
      nl: [/staat\s+los van de meting in de app/, /<strong>Niet toestaan<\/strong>/, /<strong>Statistiekvoorkeuren<\/strong>/, /script laadt niet vóór toestemming/,
        /laden zelf geen Umami/, /lokale browseropslag/, /niet automatisch nieuwe toestemming/,
        /pseudonieme sessie/, /niet volledig anoniem/, /Ruwe IP-adressen/, /niet op naam of e-mailadres/],
      fr: [/distincte du comptage dans l’app/, /<strong>Ne pas autoriser<\/strong>/, /<strong>Préférences statistiques<\/strong>/, /script ne charge pas avant consentement/,
        /ne chargent pas Umami/, /stockage local/, /pas\s+automatiquement un nouveau consentement/,
        /session pseudonyme/, /pas entièrement anonyme/, /adresses IP brutes/, /par nom ou courriel/],
      de: [/von\s+der Messung in der App getrennt/, /<strong>Nicht erlauben<\/strong>/, /<strong>Statistik-Einstellungen<\/strong>/, /Skript lädt nicht vor Einwilligung/,
        /laden kein Umami/, /lokalen Browserspeicher/, /nicht automatisch erneut eingewilligt/,
        /pseudonyme Sitzung/, /nicht vollständig anonym/, /Rohe\s+IP-Adressen/,
        /nicht\s+anhand eines Namens oder einer E-Mail-Adresse/],
      en: [/separate from measurement in the app/, /<strong>Do not allow<\/strong>/, /<strong>Statistics preferences<\/strong>/, /script does not load before consent/,
        /privacy policy do not load Umami/, /browser local storage/, /does not automatically grant fresh consent/,
        /pseudonymous session/, /not fully anonymous/, /Raw IP addresses/, /cannot look up a visit by name or email/],
    };
    for (const pattern of required[lang]) assert.match(website, pattern, `${lang}: missing ${pattern}`);
  });
}

test('English deletion instructions distinguish device, platform and developer-held records', () => {
  const english = html.match(/<section id="en"[^>]*>([\s\S]*?)<\/section>/)[1];
  for (const topic of [/Last updated: 29 December 2026/, /no Verdict Studios player account or server-side career database/,
    /not Offload App/, /backups must be managed separately/, /entitlement-cache entries may survive/,
    /does not erase store purchase history, revoke your unlock or refund/,
    /Leaving does not automatically delete your form responses/, /no passwords or payment-card details/,
    /proportionate information/, /applicable statutory period/,
    /we explain any information that must be retained and why/]) {
    assert.match(english, topic);
  }
});
