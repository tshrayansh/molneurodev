/**
 * Accessible Navigation Controller
 * Handles mobile drawer toggle, ARIA states, keyboard traps, and Escape handling.
 */

export function initNav() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const drawer = document.querySelector('.mobile-nav-drawer');
  
  if (!menuBtn || !drawer) return;

  let lastActiveElement = null;

  function openMenu() {
    lastActiveElement = document.activeElement;
    menuBtn.setAttribute('aria-expanded', 'true');
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Focus first link in drawer
    const firstLink = drawer.querySelector('a');
    if (firstLink) {
      firstLink.focus();
    }
  }

  function closeMenu() {
    menuBtn.setAttribute('aria-expanded', 'false');
    drawer.classList.remove('open');
    document.body.style.overflow = '';

    if (lastActiveElement && typeof lastActiveElement.focus === 'function') {
      lastActiveElement.focus();
    }
  }

  menuBtn.addEventListener('click', () => {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close when clicking outside drawer or on links
  drawer.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      closeMenu();
    }
  });

  // Keyboard navigation & trap inside drawer
  window.addEventListener('keydown', (e) => {
    if (menuBtn.getAttribute('aria-expanded') !== 'true') return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeMenu();
      return;
    }

    if (e.key === 'Tab') {
      const focusable = drawer.querySelectorAll('a, button, [tabindex="0"]');
      if (focusable.length === 0) return;

      const firstElem = focusable[0];
      const lastElem = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === firstElem) {
        e.preventDefault();
        lastElem.focus();
      } else if (!e.shiftKey && document.activeElement === lastElem) {
        e.preventDefault();
        firstElem.focus();
      }
    }
  });
}
