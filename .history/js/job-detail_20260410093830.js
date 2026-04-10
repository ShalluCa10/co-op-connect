import { jobs } from './data.js';

const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const detailContainer = document.getElementById('jobDetailContent');
const params = new URLSearchParams(window.location.search);
const jobId = Number(params.get('id'));
const job = jobs.find((item) => item.id === jobId);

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
};

const renderJobDetail = () => {
  if (!detailContainer) return;

  if (!job) {
    detailContainer.innerHTML = `
      <div class="empty-state">
        <h2>Job not found</h2>
        <p>We couldn't find that job posting. Please return to the jobs list.</p>
        <div class="detail-actions">
          <a class="button secondary" href="jobs.html">Browse Jobs</a>
          <a class="button outline" href="index.html">Home</a>
        </div>
      </div>
    `;
    return;
  }

  detailContainer.innerHTML = `
    <article class="job-card job-detail-card">
      <div class="job-card-header">
        <div>
          <h1>${job.title}</h1>
          <p class="job-company">${job.company}</p>
        </div>
        <span class="job-type">${job.type}</span>
      </div>
      <p class="job-location">${job.location}</p>
      <div class="job-stack">${job.stack.map((tech) => `<span>${tech}</span>`).join('')}</div>
      <div class="job-detail-body">
        <p>${job.description || 'This role is tailored for students eager to learn, collaborate, and contribute to meaningful projects.'}</p>
        <ul>
          <li><strong>Company:</strong> ${job.company}</li>
          <li><strong>Location:</strong> ${job.location}</li>
          <li><strong>Work type:</strong> ${job.type}</li>
          <li><strong>Tech stack:</strong> ${job.stack.join(', ')}</li>
        </ul>
      </div>
      <div class="detail-actions">
        <a class="button" href="${job.url}" target="_blank" rel="noopener noreferrer">Visit company site</a>
        <a class="button secondary" href="jobs.html">Back to Jobs</a>
      </div>
    </article>
  `;
};

initNavigation();
renderJobDetail();
