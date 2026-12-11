// Detect the visitor's OS, point the hero button at the right file and highlight its card.
(function () {
  const ua = (navigator.userAgentData?.platform || navigator.platform + ' ' + navigator.userAgent).toLowerCase();
  // iPad is not supported yet: neutral, even when iPadOS Safari reports itself as a Mac (touch points give it away).
  const full = (navigator.platform + ' ' + navigator.userAgent).toLowerCase();
  const ipad = /ipad/.test(full) || (/macintosh/.test(full) && navigator.maxTouchPoints > 1);
  const ios = !ipad && /iphone|ipod|ios/.test(ua);
  const os = ipad ? null
    : ios ? 'ios'
    : /android/.test(ua) ? null
    : ua.includes('mac') ? 'mac'
    : ua.includes('win') ? 'win'
    : ua.includes('linux') ? 'linux'
    : null;
  const names = { mac: 'macOS', win: 'Windows', linux: 'Linux', ios: 'iPhone' };
  const card = os && document.querySelector(`.plat[data-os="${os}"]`);
  if (!card) return;
  card.classList.add('rec');
  const hero = document.getElementById('hero-dl');
  if (hero) {
    hero.textContent = `Download for ${names[os]}`;
    const link = card.matches('a') ? card : card.querySelector('a.pill');
    if (link) hero.href = link.href;
    if (os === 'ios') { hero.textContent = 'Get the iPhone beta'; hero.removeAttribute('download'); }
    else hero.setAttribute('download', '');
  }
})();
