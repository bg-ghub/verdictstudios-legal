(() => {
  'use strict';

  // These anchors lived on the homepage before the policy moved to /privacy/.
  const legacyAnchor = /^#(?:(?:analytics-|website-analytics-|support-))?(?:nl|fr|de|en)$/;
  const routeLegacyPrivacyLink = () => {
    const hash = window.location.hash;
    if (legacyAnchor.test(hash)) window.location.replace('/privacy/' + hash);
  };

  routeLegacyPrivacyLink();
  window.addEventListener('hashchange', routeLegacyPrivacyLink);
})();
