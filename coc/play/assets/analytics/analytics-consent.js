/* Website-only, explicit opt-in. No app telemetry, individual answers, form
   contents, custom visitor IDs, session replay, errors, or performance events. */
(() => {
  'use strict';
  const STATS='https://analytics.verdictstudios.be',KEY='coc-web-analytics-consent-v1';
  const config=window.COC_WEB_ANALYTICS_CONFIG||{};
  const UUID=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
  const LANGS=['nl','fr','de','en'];
  const COPY={
    nl:{title:'Optionele webstatistieken',description:'Mogen we met onze eigen Umami-server bezoeken, het starten en voltooien van deze webdemo, en klikken naar de App Store of Android-aanmelding tellen? Geen advertentietrackers, antwoorden, vraagteksten, formulierinhoud of contactgegevens.',note:'Uw keuze wordt alleen in deze browser bewaard. Niet delen verandert niets aan de website of de demo. U kunt delen hier altijd weer uitschakelen.',yes:'Statistieken toestaan',no:'Niet toestaan',settings:'Statistiekvoorkeuren',privacy:'Privacyverklaring',on:'Optionele statistieken staan aan.',off:'Optionele statistieken staan uit.',dnt:'Uw browser vraagt om niet gevolgd te worden (Do Not Track / Global Privacy Control). We respecteren dit: statistieken blijven uit.'},
    fr:{title:'Statistiques web facultatives',description:'Autorisez-vous notre serveur Umami à compter les visites, les débuts et fins de cette démo web, et les clics vers l’App Store ou l’inscription Android ? Aucun traceur publicitaire, aucune réponse, aucun texte de question, contenu de formulaire ou renseignement personnel.',note:'Votre choix est conservé uniquement dans ce navigateur. Refuser ne change ni le site ni la démo. Vous pouvez désactiver le partage ici à tout moment.',yes:'Autoriser les statistiques',no:'Ne pas autoriser',settings:'Préférences statistiques',privacy:'Politique de confidentialité',on:'Les statistiques facultatives sont activées.',off:'Les statistiques facultatives sont désactivées.',dnt:'Votre navigateur demande de ne pas être suivi (Do Not Track / Global Privacy Control). Nous respectons ce choix : les statistiques restent désactivées.'},
    de:{title:'Optionale Website-Statistiken',description:'Darf unser eigener Umami-Server Besuche, Start und Abschluss dieser Web-Demo sowie Klicks zum App Store oder zur Android-Anmeldung zählen? Keine Werbetracker, Antworten, Fragetexte, Formularinhalte oder Kontaktdaten.',note:'Ihre Wahl wird nur in diesem Browser gespeichert. Ablehnen verändert weder Website noch Demo. Sie können die Weitergabe hier jederzeit ausschalten.',yes:'Statistiken erlauben',no:'Nicht erlauben',settings:'Statistik-Einstellungen',privacy:'Datenschutzerklärung',on:'Optionale Statistiken sind eingeschaltet.',off:'Optionale Statistiken sind ausgeschaltet.',dnt:'Ihr Browser bittet darum, nicht verfolgt zu werden (Do Not Track / Global Privacy Control). Wir respektieren dies: Statistiken bleiben ausgeschaltet.'},
    en:{title:'Optional website statistics',description:'May our own Umami server count visits, starts and completions of this web demo, and clicks to the App Store or Android signup? No advertising trackers, answers, question text, form contents or contact details.',note:'Your choice is stored only in this browser. Declining changes neither the website nor the demo. You can switch sharing off here at any time.',yes:'Allow statistics',no:'Do not allow',settings:'Statistics preferences',privacy:'Privacy policy',on:'Optional statistics are on.',off:'Optional statistics are off.',dnt:'Your browser requests Do Not Track / Global Privacy Control. We respect that request: statistics remain off.'}
  };
  let language=LANGS.includes(document.documentElement.lang)?document.documentElement.lang:'nl';
  let consent='unset',storageOK=true,panelOpen=false,panel,settings,script,tracker=null,loading=false,pageviewSent=false;
  let pending=[];
  function descriptor(){
    const path=location.pathname;
    if(/^\/coc\/play\/demo\/(?:index\.html)?$/.test(path))return {url:'/coc/play/demo/',title:'Cassatie of Cel — Web demo'};
    if(/^\/coc\/?$/.test(path)||/^\/coc\/play\/(?:index\.html|(?:nl|fr|de|en)\/(?:index\.html)?)?$/.test(path))
      return {url:'/coc/play/',title:'Cassatie of Cel — Website'};
    return null;
  }
  const configured=()=>config.enabled===true&&UUID.test(config.websiteId||'')&&
    ['verdictstudios.be','www.verdictstudios.be'].includes(location.hostname)&&!!descriptor();
  function doNotTrack(){
    return navigator.globalPrivacyControl===true||[window.doNotTrack,navigator.doNotTrack,navigator.msDoNotTrack].some(value=>value===1||value==='1'||value==='yes');
  }
  function readConsent(){
    if(!storageOK)return 'denied';
    try{const value=localStorage.getItem(KEY);return value==='granted'||value==='denied'?value:'unset'}
    catch(_){storageOK=false;return 'denied'}
  }
  const allowed=()=>configured()&&storageOK&&!doNotTrack()&&consent==='granted'&&readConsent()==='granted';
  function referrerOrigin(){
    try{const url=new URL(document.referrer);return ['http:','https:'].includes(url.protocol)&&url.origin!==location.origin?url.origin:''}
    catch(_){return ''}
  }
  function scrub(type,payload){
    if(!allowed()||type!=='event'||!payload||typeof payload!=='object')return null;
    const page=descriptor();if(!page)return null;
    const safe={website:config.websiteId,hostname:'verdictstudios.be',url:page.url,title:page.title,
      language,referrer:referrerOrigin()};
    if(payload.name===undefined)return safe;
    if(payload.name==='web_first_act_started'||payload.name==='web_first_act_completed'){
      if(page.url!=='/coc/play/demo/')return null;
      return {...safe,name:payload.name};
    }
    if(payload.name==='store_click'&&payload.data?.store==='ios')return {...safe,name:'store_click',data:{store:'ios'}};
    if(payload.name==='android_signup_click')return {...safe,name:'android_signup_click'};
    return null;
  }
  // This is evaluated by Umami immediately before every send, including calls
  // from retained tracker hooks after withdrawal. All non-whitelisted types and
  // properties are discarded; URLs/titles never come from the document or input.
  window.cocUmamiBeforeSend=scrub;
  function send(name,data){
    const payload=scrub('event',name===undefined?{}:{name,...(data?{data}: {})});
    if(!payload||!tracker||typeof tracker.track!=='function')return false;
    try{Promise.resolve(tracker.track(payload)).catch(()=>{});return true}catch(_){return false}
  }
  function activate(){
    if(!allowed()||!tracker)return;
    window.umami=tracker;
    if(!pageviewSent){pageviewSent=true;send()}
    const waiting=pending;pending=[];
    for(const item of waiting)send(item.name,item.data);
  }
  function ensureTracker(){
    if(!allowed())return;
    try{localStorage.removeItem('umami.disabled')}catch(_){storageOK=false;return}
    if(tracker){activate();return}
    if(loading)return;
    loading=true;script=document.createElement('script');script.async=true;
    script.src=STATS+'/script.js';script.referrerPolicy='no-referrer';script.crossOrigin='anonymous';
    for(const [key,value]of Object.entries({websiteId:config.websiteId,hostUrl:STATS,autoTrack:'false',autoPageview:'false',
      doNotTrack:'true',excludeSearch:'true',excludeHash:'true',fetchCredentials:'omit',
      beforeSend:'cocUmamiBeforeSend',domains:'verdictstudios.be,www.verdictstudios.be',
      errors:'false',performance:'false',distinctId:'',salt:'',saltRotation:'',tag:''}))script.dataset[key]=value;
    script.onload=()=>{loading=false;tracker=typeof window.umami?.track==='function'?window.umami:null;if(allowed())activate();else pending=[]};
    script.onerror=()=>{loading=false;pending=[];script?.remove();script=null};
    document.head.append(script);
  }
  function track(name,data){
    if(!allowed()){pending=[];return false}
    const payload=scrub('event',{name,...(data?{data}: {})});if(!payload)return false;
    if(tracker)return send(name,data);
    // Only events occurring AFTER this opt-in can wait briefly for the script.
    // The queue is memory-only and is discarded immediately on withdrawal.
    if(loading&&pending.length<12){pending.push({name:payload.name,data:payload.data});return true}
    return false;
  }
  function element(tag,className,text){const node=document.createElement(tag);node.className=className;if(text)node.textContent=text;return node}
  function renderPanel(){
    if(!configured()||!panel||!settings)return;
    const copy=COPY[language];settings.textContent=copy.settings;
    panel.hidden=!panelOpen;panel.replaceChildren();
    const title=element('h2','coc-consent-title',copy.title);title.id='coc-consent-title';title.tabIndex=-1;
    const description=element('p','',copy.description),note=element('p','coc-consent-note',copy.note);
    const status=element('p','coc-consent-status',doNotTrack()?copy.dnt:allowed()?copy.on:copy.off);status.setAttribute('role','status');
    const privacy=element('a','coc-consent-privacy',copy.privacy);privacy.href='/privacy/#'+language;
    const choices=element('div','coc-consent-choices');
    for(const share of [true,false]){
      const button=element('button','coc-consent-choice',share?copy.yes:copy.no);button.type='button';
      button.dataset.cocConsent=share?'granted':'denied';button.disabled=share&&(!storageOK||doNotTrack());
      button.addEventListener('click',()=>setConsent(share));choices.append(button);
    }
    panel.append(title,description,note,status,privacy,choices);
    settings.setAttribute('aria-expanded',String(panelOpen));
  }
  function setConsent(share){
    if(typeof share!=='boolean'||!configured()||share&&doNotTrack())return false;
    const value=share?'granted':'denied';
    try{localStorage.setItem(KEY,value);consent=value;storageOK=true}
    catch(_){storageOK=false;consent='denied';pending=[];renderPanel();return false}
    panelOpen=false;
    if(!share){pending=[];try{localStorage.setItem('umami.disabled','1')}catch(_){}}
    else ensureTracker();
    renderPanel();return true;
  }
  function mount(){
    if(!configured())return;
    consent=readConsent();panelOpen=consent==='unset'&&!doNotTrack();
    panel=element('section','coc-consent');panel.id='coc-analytics-consent';panel.setAttribute('aria-labelledby','coc-consent-title');
    const main=document.querySelector('main');if(main)main.before(panel);else document.body.append(panel);
    settings=element('button','coc-consent-settings');settings.type='button';settings.setAttribute('aria-controls',panel.id);
    settings.addEventListener('click',()=>{panelOpen=!panelOpen;renderPanel();if(panelOpen){panel.scrollIntoView({block:'nearest'});panel.querySelector('h2')?.focus({preventScroll:true})}});
    (document.querySelector('footer')||document.body).append(settings);renderPanel();
    document.addEventListener('click',event=>{
      const link=event.target?.closest?.('a[data-coc-analytics]');if(!link)return;
      try{
        const url=new URL(link.href);
        if(link.dataset.cocAnalytics==='store-ios'&&url.hostname==='apps.apple.com'&&url.pathname.includes('6790086255'))track('store_click',{store:'ios'});
        else if(link.dataset.cocAnalytics==='android-signup'&&url.hostname==='forms.gle'&&url.pathname==='/mKwj6xQWo4FjbQhSA')track('android_signup_click');
      }catch(_){}
    });
    if(allowed())ensureTracker();
  }
  window.addEventListener('storage',event=>{
    if(event.key!==KEY&&event.key!==null)return;consent=readConsent();
    if(consent!=='granted')pending=[];
    else ensureTracker();renderPanel();
  });
  window.CoCWebAnalytics=Object.freeze({track,setConsent,getState:()=>({configured:configured(),consent,doNotTrack:doNotTrack(),active:allowed(),ready:!!tracker}),
    setLanguage:value=>{if(LANGS.includes(value)){language=value;renderPanel()}}});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
