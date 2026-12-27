'use strict';
(() => {
  const now = Date.now();
  // Midnight in Brussels. Keep the evergreen image outside this one season.
  const start = Date.parse('2026-12-23T00:00:00+01:00');
  const end = Date.parse('2027-01-07T00:00:00+01:00');
  if (now < start || now >= end) return;

  const art = document.querySelector('#hero-image, img[data-alt="art"]');
  if (!art) return;
  const descriptions = {
    nl: 'Een advocaat met een kerstmuts achter de gouden tralies van een cel',
    fr: 'Un avocat coiffé d’un bonnet de Noël derrière les barreaux dorés d’une cellule',
    de: 'Ein Anwalt mit Weihnachtsmütze hinter den goldenen Gittern einer Gefängniszelle',
    en: 'A lawyer wearing a Santa hat behind the golden bars of a prison cell',
  };
  const holiday = new Image();
  holiday.onload = () => {
    art.src = holiday.src;
    art.alt = descriptions[document.documentElement.lang] || descriptions.nl;
  };
  // If the seasonal image is unavailable, the original stays visible.
  holiday.src = '/coc/play/assets/court-gold-santa-2026.webp';
})();
