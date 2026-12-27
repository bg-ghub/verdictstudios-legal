// Standalone published-site regression checks. Run: node --test test-*.js
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const base='https://verdictstudios.be/coc/play/';
const languages=['nl','fr','de','en'];
const names={nl:'Cassatie of Cel',fr:'Cassation ou Cachot',de:'Kassation oder Knast',en:'Cassation or Cell'};
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8');

test('seasonal key art uses the widescreen asset only during the Brussels holiday window',()=>{
  const script=read('holiday-art-2026.js');
  for(const file of ['index.html','coc/play/index.html',...languages.map(l=>'coc/play/'+l+'/index.html')]){
    const html=read(file);
    assert.ok(html.includes('src="/holiday-art-2026.js?v=2"'));
    assert.ok(html.includes('assets/court-gold.webp'));
  }
  for(const [date,seasonal] of [['2026-12-22T22:59:59Z',false],['2026-12-22T23:00:00Z',true],['2027-01-06T22:59:59Z',true],['2027-01-06T23:00:00Z',false]]){
    const art={src:'evergreen'};
    class Image { set src(value){this.loaded=value;this.onload();} get src(){return this.loaded;} }
    vm.runInNewContext(script,{Image,Date:{now:()=>Date.parse(date),parse:Date.parse},document:{documentElement:{lang:'nl'},querySelector:()=>art}},{timeout:1000});
    assert.equal(art.src,seasonal?'/coc/play/assets/court-gold-santa-2026.webp':'evergreen');
    if(seasonal)assert.ok(fs.existsSync(path.join(__dirname,art.src)));
  }
});

for(const lang of languages){
  test(`${lang}: real localized HTML, canonical/social metadata and reciprocal language links`,()=>{
    const html=read(`coc/play/${lang}/index.html`);
    assert.ok(html.includes(`<html lang="${lang}" data-page-language="${lang}">`));
    assert.ok(html.includes(`<h1 id="app-title" data-copy="name">${names[lang]}</h1>`));
    assert.ok(html.includes(`<link rel="canonical" href="${base+lang}/">`));
    assert.ok(html.includes(`<meta property="og:url" content="${base+lang}/">`));
    assert.ok(html.includes(`<title>${names[lang]} - `));
    assert.ok(html.includes('assets/court-gold.webp'));
    for (const scene of ['case', 'verdict', 'favour']) assert.ok(html.includes(`assets/${scene}-${lang}.webp`));
    assert.match(html,/<meta name="description" content=".{80,200}">/);
    for(const alternate of languages)assert.ok(html.includes(`<link rel="alternate" hreflang="${alternate}" href="${base+alternate}/">`));
    assert.ok(html.includes(`<link rel="alternate" hreflang="x-default" href="${base}nl/">`));
    assert.ok(html.includes('href="../site.css?v=129"'));
    assert.ok(html.includes('src="../site.js?v=131"'));
    for(const ext of ['jpg','mp4','vtt']){
      const file=`video/trailer-${lang}.${ext}`;
      assert.ok(html.includes(`../${file}?v=130`));
      assert.ok(fs.statSync(path.join(__dirname,'coc/play',file)).size>100);
    }
    assert.ok(html.includes(`srclang="${lang}"`));
    assert.doesNotMatch(html,/<video[^>]*\bautoplay\b/);
    assert.match(html,/data-copy="full">[^<]*(?:tijdelijk gratis|temporairement gratuit|für kurze Zeit kostenlos|temporarily free)\./);
    assert.ok(html.includes('src="../assets/icon-192.png?v=128"'));
    assert.match(html,new RegExp(`href="/privacy/#${lang}" data-copy="privacy"`));
    assert.match(html,/itemscope itemtype="https:\/\/schema.org\/WebSite"/);
    assert.match(html,/itemprop="publisher" itemscope itemtype="https:\/\/schema.org\/Organization"/);
    const csp=html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/)?.[1];
    assert.ok(csp,'missing Content-Security-Policy');
    const directives=new Map(csp.split(';').map(part=>part.trim()).filter(Boolean).map(part=>{
      const [name,...sources]=part.split(/\s+/);return [name,sources];
    }));
    assert.deepEqual(directives.get('script-src'),["'self'",'https://analytics.verdictstudios.be']);
    assert.deepEqual(directives.get('connect-src'),['https://analytics.verdictstudios.be']);
    assert.deepEqual(directives.get('style-src'),["'self'"]);
    assert.doesNotMatch(csp,/\*/,'CSP must not allow wildcard sources');
    assert.doesNotMatch(html,/unsafe-inline|noindex|aggregateRating|reviewCount|google-analytics|googletagmanager/i);
    assert.match(html,/https:\/\/forms.gle\/mKwj6xQWo4FjbQhSA/);
    assert.match(html,/https:\/\/apps.apple.com\/be\/app\/id6790086255/);
  });
}

test('public offers describe the game and demo without subscription messaging',()=>{
  const files=['index.html','studio.js','coc/play/index.html','coc/play/site.js',
    'coc/play/demo/index.html','coc/play/demo/demo.js','coc/play/demo/game.html',
    ...languages.flatMap(lang=>['coc/play/'+lang+'/index.html','coc/play/video/promo-'+lang+'.vtt','play/video/promo-'+lang+'.vtt'])];
  for(const file of files)assert.doesNotMatch(read(file),/abonnement|\bAbo\b|subscription/i,file);
  assert.match(read('index.html'),/data-copy="scope">In de webdemo speel je alleen het eerste bedrijf\./);
  assert.match(read('coc/play/demo/index.html'),/data-copy="full">Het volledige spel is nu tijdelijk gratis\./);
});

test('social cards are linked directly in static HTML for crawlers',()=>{
  for(const [page,key] of [['index.html','studio'],['coc/play/demo/index.html','nl'],['coc/play/index.html','nl'],...languages.map(l=>['coc/play/'+l+'/index.html',l])]){
    const html=read(page);
    const image='assets/social/'+key+'.jpg';
    assert.ok(html.includes(`property="og:image" content="${base+image}"`),page);
    assert.ok(html.includes(`name="twitter:image" content="${base+image}"`),page);
    assert.ok(html.includes('property="og:image:width" content="1200"'));
    assert.ok(html.includes('property="og:image:height" content="630"'));
    assert.ok(fs.statSync(path.join(__dirname,'coc/play',image)).size>1000);
  }
});

test('root sitemap and robots reference real canonical files without blocking crawl resources',()=>{
  const robots=read('robots.txt'),sitemap=read('sitemap.xml');
  assert.match(robots,/^User-agent: \*\r?\nAllow: \/\r?\n/m);
  assert.match(robots,/Sitemap: https:\/\/verdictstudios.be\/sitemap.xml/);
  assert.doesNotMatch(robots,/Disallow:/i);
  const locations=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1]);
  assert.deepEqual(locations,[
    'https://verdictstudios.be/',
    'https://verdictstudios.be/privacy/',
    'https://verdictstudios.be/coc/delete-data/',
    ...languages.map(lang=>`${base+lang}/`),
  ]);
  for(const url of locations){
    assert.equal(new URL(url).origin,'https://verdictstudios.be');
    assert.ok(fs.existsSync(path.join(__dirname,new URL(url).pathname,'index.html')),url);
  }
  assert.doesNotMatch(sitemap,/lastmod|\?lang=|<loc>[^<]*\/demo\//);
});

test('old printed/shared paths remain compatible and legal URLs stay canonical',()=>{
  assert.match(read('coc/index.html'),/https:\/\/verdictstudios.be\/coc\/play\//);
  assert.match(read('play/index.html'),/https:\/\/verdictstudios.be\/coc\/play\//);
  assert.match(read('index.html'),/<link rel="canonical" href="https:\/\/verdictstudios.be\/">/);
  assert.match(read('privacy/index.html'),/<link rel="canonical" href="https:\/\/verdictstudios.be\/privacy\/">/);
  assert.match(read('coc/delete-data/index.html'),/<link rel="canonical" href="https:\/\/verdictstudios.be\/coc\/delete-data\/">/);
  const script=read('coc/play/site.js');
  assert.match(script,/new URLSearchParams\(location.search\).get\('lang'\)/);
  assert.match(script,/const PUBLIC_BASE = 'https:\/\/verdictstudios.be\/coc\/play\/'/);
  assert.doesNotMatch(script,/fetch\(|XMLHttpRequest|sendBeacon|localStorage/);
});

test('default game and demo links go directly to the correct privacy language',()=>{
  assert.match(read('coc/play/index.html'),/href="\/privacy\/#nl" data-copy="privacy"/);
  assert.match(read('coc/play/demo/index.html'),/id="privacy" href="\/privacy\/#nl"/);
  assert.ok(read('coc/play/site.js').includes('`/privacy/#${lang}`'),'game language switch must update privacy link');
  assert.ok(read('coc/play/demo/demo.js').includes("'/privacy/#' + lang"),'demo privacy link must follow game language');
});

test('studio homepage links to the game and privacy without serving the policy body',()=>{
  const homepage=read('index.html');
  assert.ok(/<title>[^<]*Verdict Studios[^<]*<\/title>/.test(homepage),'missing studio page title');
  assert.ok(/<a\b[^>]*\bhref="(?:https:\/\/verdictstudios\.be)?\/coc\/?(?:[?#][^"]*)?"/i.test(homepage),'missing direct game link');
  assert.ok(/<a\b[^>]*\bhref="(?:https:\/\/verdictstudios\.be)?\/privacy\/(?:#[^"]*)?"/i.test(homepage),'missing privacy link');
  assert.ok(!/id="(?:analytics|website-analytics|support)-(?:nl|fr|de|en)"|<h1[^>]*>\s*Privacyverklaring\s*<\/h1>/i.test(homepage),'privacy text belongs on /privacy/');
  assert.ok(/<script\b[^>]*\bsrc="\/privacy-legacy\.js"[^>]*>/i.test(homepage),'legacy privacy script is missing');
});

test('legacy policy fragments still reach their original sections; other homepage links stay put',()=>{
  const policy=read('privacy/index.html');
  const script=read('privacy-legacy.js');
  const oldFragments=languages.flatMap(lang=>[
    lang,`analytics-${lang}`,`website-analytics-${lang}`,`support-${lang}`,
  ]);
  function run(hash){
    const calls=[],listeners=new Map();
    const location={hash,pathname:'/',replace:destination=>calls.push(destination)};
    const window={location,addEventListener:(type,fn)=>listeners.set(type,fn)};
    vm.runInNewContext(script,{window,location},{timeout:100});
    return {location,calls,listeners};
  }
  for(const fragment of oldFragments){
    assert.ok(policy.includes(`id="${fragment}"`),`missing original target: ${fragment}`);
    assert.deepEqual(run(`#${fragment}`).calls,[`/privacy/#${fragment}`],fragment);
  }
  for(const hash of ['','#games','#studio','#top','#unrelated','#analytics-it','#nl/extra','#https://example.com/']){
    assert.deepEqual(run(hash).calls,[],hash);
  }
  const active=run('#games');
  active.location.hash='#analytics-en';
  active.listeners.get('hashchange')?.();
  assert.deepEqual(active.calls,['/privacy/#analytics-en']);
});
