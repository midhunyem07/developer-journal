// ------------------------------------------------------------
// 1) Day-to-night scroll effect
// This changes a CSS variable from 0 (sunset) to 1 (night)
// across the full page scroll, and back to 0 when scrolling up.
// ------------------------------------------------------------
let scrollTicking = false;

function updateDayNight() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
  document.documentElement.style.setProperty('--night', progress.toFixed(3));
  document.documentElement.classList.toggle('is-night', progress >= 0.55);
  scrollTicking = false;
}

window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateDayNight);
    scrollTicking = true;
  }
}, { passive: true });
window.addEventListener('resize', updateDayNight);
updateDayNight();

// ------------------------------------------------------------
// 2) Real page-turning journal using StPageFlip.
// If the CDN is unavailable, the page content remains visible
// in the HTML and the navigation controls show a helpful message.
// ------------------------------------------------------------
const bookElement = document.querySelector('#flipbook');
const previousButton = document.querySelector('#prev-page');
const nextButton = document.querySelector('#next-page');
const pageCount = document.querySelector('#page-count');

if (bookElement && window.St && window.St.PageFlip) {
  const pageFlip = new window.St.PageFlip(bookElement, {
    width: 350,
    height: 470,
    size: 'stretch',
    minWidth: 260,
    maxWidth: 700,
    minHeight: 350,
    maxHeight: 940,
    maxShadowOpacity: 0.28,
    showCover: true,
    mobileScrollSupport: false,
    drawShadow: true,
    flippingTime: 850,
    usePortrait: true,
    autoSize: true,
    clickEventForward: true,
    disableFlipByClick: false
  });

  // API method name follows StPageFlip's browser bundle.
 pageFlip.loadFromHTML(
    document.querySelectorAll('.page')
);

  function refreshBookControls() {
    const current = pageFlip.getCurrentPageIndex();
    const total = pageFlip.getPageCount();
    pageCount.textContent = `${String(current + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    previousButton.disabled = current <= 0;
    nextButton.disabled = current >= total - 1;
  }

  previousButton.addEventListener('click', () => pageFlip.flipPrev('bottom'));
  nextButton.addEventListener('click', () => pageFlip.flipNext('bottom'));
  pageFlip.on('flip', refreshBookControls);
  pageFlip.on('init', refreshBookControls);
  refreshBookControls();
} else {
  pageCount.textContent = 'BOOK PREVIEW';
  previousButton.disabled = true;
  nextButton.disabled = true;
  console.warn('StPageFlip did not load. Check your internet connection or the CDN script in index.html.');
}
