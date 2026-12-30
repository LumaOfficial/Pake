const hideBadge = () => {
  document.querySelectorAll('iframe, div, a, aside').forEach((el) => {
    const text = (el.innerText || '').trim();
    const src = el.getAttribute('src') || el.getAttribute('href') || '';
    const style = window.getComputedStyle(el);
    const isBottomRight =
      style.position === 'fixed' &&
      parseInt(style.bottom, 10) <= 40 &&
      parseInt(style.right, 10) <= 40;

    if (
      text.includes('Edit with Base44') ||
      text.includes('Built with Base44') ||
      src.includes('base44.com') ||
      (isBottomRight && el.tagName === 'IFRAME')
    ) {
      el.style.setProperty('display', 'none', 'important');
      el.remove();
    }
  });
};

hideBadge();
setInterval(hideBadge, 300);
