const hideBadge = () => {
  document.querySelectorAll('iframe, div, a, aside').forEach((el) => {
    if (el.id === 'root' || el.tagName === 'BODY' || el.tagName === 'HTML') return;

    const text = (el.innerText || '').trim();
    const style = window.getComputedStyle(el);
    const isBottomRight =
      style.position === 'fixed' &&
      parseInt(style.bottom, 10) <= 40 &&
      parseInt(style.right, 10) <= 40;

    if (
      (text.includes('Edit with Base44') && text.length < 40) ||
      (text.includes('Built with Base44') && text.length < 40) ||
      (isBottomRight && el.tagName === 'IFRAME')
    ) {
      el.style.setProperty('display', 'none', 'important');
      el.remove();
    }
  });
};

hideBadge();
setInterval(hideBadge, 300);
