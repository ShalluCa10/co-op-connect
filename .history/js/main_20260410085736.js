const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

const setNavigationState = (expanded) => {
  if (!menuToggle || !navMenu) return;
  menuToggle.setAttribute('aria-expanded', String(expanded));
  navMenu.classList.toggle('active', expanded);
  navMenu.setAttribute('aria-hidden', String(!expanded));
};

const initNavigation = () => {
  if (!menuToggle || !navMenu) return;
  setNavigationState(false);

  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    setNavigationState(!expanded);
  });

  navMenu.querySelectorAll('a').forEach((navLink) => {
    navLink.addEventListener('click', () => {
      setNavigationState(false);
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      setNavigationState(false);
    }
  });
};

initNavigation();

export { initNavigation };
