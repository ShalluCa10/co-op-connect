import { jobs } from './data.js';

const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const featuredJobs = document.getElementById('featuredJobs');

const isMobile = () => window.innerWidth <= 768;

const setNavigationState = (expanded) => {
  if (!menuToggle || !navMenu) return;
  menuToggle.setAttribute('aria-expanded', String(expanded));
  navMenu.classList.toggle('active', expanded);

  if (isMobile()) {
    navMenu.setAttribute('aria-hidden', String(!expanded));
  } else {
    navMenu.setAttribute('aria-hidden', 'false');
  }
};

const renderFeaturedJobs = () => {
  if (!featuredJobs) return;

  featuredJobs.innerHTML = jobs.map((job) => `
    <article class="job-card clickable" data-job-id="${job.id}">
      <div class="job-card-header">
        <div>
          <h3>${job.title}</h3>
          <p class="job-company">${job.company}</p>
        </div>
        <span class="job-type">${job.type}</span>
      </div>
      <p class="job-location">${job.location}</p>
      <div class="job-stack">${job.stack.map((tech) => `<span>${tech}</span>`).join('')}</div>
      <a class="button secondary" href="job-detail.html?id=${job.id}">View Details</a>
    </article>
  `).join('');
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
renderFeaturedJobs();

featuredJobs?.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const card = target.closest('.job-card.clickable');
  if (!card) return;
  const innerAction = target.closest('a, button');
  if (innerAction) return;

  const jobId = Number(card.dataset.jobId);
  if (!jobId) return;

  window.location.href = `job-detail.html?id=${jobId}`;
});

export { initNavigation };
