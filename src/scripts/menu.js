const root = document.body;
const menuButton = document.querySelector('.menu-button');
const sideMenu = document.getElementById('side-menu');
const backdrop = document.querySelector('.menu-backdrop');

if (menuButton && sideMenu && backdrop) {
  const firstLink = sideMenu.querySelector('a');

  const openMenu = () => {
    root.classList.add('menu-open');
    menuButton.setAttribute('aria-expanded', 'true');
    sideMenu.setAttribute('aria-hidden', 'false');

    if (firstLink) {
      firstLink.focus();
    }
  };

  const closeMenu = () => {
    root.classList.remove('menu-open');
    menuButton.setAttribute('aria-expanded', 'false');
    sideMenu.setAttribute('aria-hidden', 'true');
  };

  menuButton.addEventListener('click', () => {
    if (root.classList.contains('menu-open')) {
      closeMenu();
      return;
    }

    openMenu();
  });

  backdrop.addEventListener('click', closeMenu);

  sideMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && root.classList.contains('menu-open')) {
      closeMenu();
      menuButton.focus();
    }
  });
}
