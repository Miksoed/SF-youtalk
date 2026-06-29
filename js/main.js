/**
 * YouTalk Blog — Main JS
 * Features: burger menu, tag filter toggle
 */

document.addEventListener('DOMContentLoaded', function () {

  // ========== Burger Menu ==========
  const burgerBtn = document.querySelector('.header__burger');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeBtn = mobileMenu ? mobileMenu.querySelector('.mobile-menu__close') : null;

  function openMenu() {
    if (!mobileMenu || !burgerBtn) return;
    mobileMenu.classList.add('mobile-menu--open');
    burgerBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeMenu() {
    if (!mobileMenu || !burgerBtn) return;
    mobileMenu.classList.remove('mobile-menu--open');
    burgerBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    burgerBtn.focus();
  }

  if (burgerBtn) {
    burgerBtn.addEventListener('click', openMenu);
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeMenu);
  }

  // Close on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('mobile-menu--open')) {
      closeMenu();
    }
  });

  // Close when clicking outside menu content
  if (mobileMenu) {
    mobileMenu.addEventListener('click', function (e) {
      if (e.target === mobileMenu) {
        closeMenu();
      }
    });
  }

  // ========== Tag Filter ==========
  const tagButtons = document.querySelectorAll('.tags__item');

  tagButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      // Remove active from all
      tagButtons.forEach(function (b) {
        b.classList.remove('tags__item--active');
        b.setAttribute('aria-pressed', 'false');
      });

      // Set active on clicked
      btn.classList.add('tags__item--active');
      btn.setAttribute('aria-pressed', 'true');
    });
  });

});
