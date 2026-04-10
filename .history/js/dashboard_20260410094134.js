import { jobs } from './data.js';

const STORAGE_KEY = 'savedJobs';
const savedJobsList = document.getElementById('savedJobsList');
const appliedJobsList = document.getElementById('appliedJobsList');
const STATUS_OPTIONS = ['Saved', 'Applied', 'Interview', 'Rejected', 'Offer'];

const getSavedJobRecords = () => {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];

  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.warn('Failed to parse saved jobs from localStorage', error);
    return [];
  }
};

const setSavedJobRecords = (records) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
};

const getSavedJobs = () => {
  return getSavedJobRecords()
    .map((record) => {
      const job = jobs.find((item) => item.id === record.id);
      return job ? { ...job, status: record.status || 'Saved' } : null;
    })
    .filter(Boolean);
};

const getAppliedJobs = () => {
  return getSavedJobs().filter((job) => job.status !== 'Saved');
};

const renderStatusPicker = (job) => {
  return `
    <label class="status-select-label" for="status-${job.id}">Status</label>
    <select id="status-${job.id}" data-job-id="${job.id}" class="status-select">
      ${STATUS_OPTIONS.map((status) => `
        <option value="${status}" ${job.status === status ? 'selected' : ''}>${status}</option>
      `).join('')}
    </select>
  `;
};

const renderSavedJobs = () => {
  if (!savedJobsList) return;
  const savedJobs = getSavedJobs();

  if (!savedJobs.length) {
    savedJobsList.innerHTML = '<p class="empty-state">No saved jobs yet. Save roles from the jobs page to see them here.</p>';
    return;
  }

  savedJobsList.innerHTML = savedJobs
    .map((job) => `
      <article class="job-card dashboard-card">
        <div class="job-card-header">
          <div>
            <h2>${job.title}</h2>
            <p class="job-company">${job.company}</p>
          </div>
          <span class="job-type">${job.type}</span>
        </div>
        <p class="job-location">${job.location}</p>
        <div class="job-stack">${job.stack.map((tech) => `<span>${tech}</span>`).join('')}</div>
        <div class="job-detail-links">
          <a class="button secondary" href="job-detail.html?id=${job.id}">View Details</a>
          <a class="button outline" href="${job.url}" target="_blank" rel="noopener noreferrer">Visit site</a>
        </div>
        <div class="dashboard-job-actions">
          ${renderStatusPicker(job)}
          <button class="button secondary apply-now" data-job-id="${job.id}" type="button">Apply Now</button>
          <button class="button outline remove-saved" data-job-id="${job.id}" type="button">Remove</button>
        </div>
      </article>
    `)
    .join('');
};

const renderAppliedJobs = () => {
  if (!appliedJobsList) return;
  const appliedJobs = getAppliedJobs();

  if (!appliedJobs.length) {
    appliedJobsList.innerHTML = '<p class="empty-state">No active application statuses yet. Use the saved jobs panel to update progress.</p>';
    return;
  }

  appliedJobsList.innerHTML = appliedJobs
    .map((job) => `
      <article class="job-card dashboard-card">
        <div class="job-card-header">
          <div>
            <h2>${job.title}</h2>
            <p class="job-company">${job.company}</p>
          </div>
          <span class="job-type">${job.status}</span>
        </div>
        <p class="job-location">${job.location}</p>
        <div class="job-stack">${job.stack.map((tech) => `<span>${tech}</span>`).join('')}</div>
        <div class="job-detail-links">
          <a class="button secondary" href="job-detail.html?id=${job.id}">View Details</a>
          <a class="button outline" href="${job.url}" target="_blank" rel="noopener noreferrer">Visit site</a>
        </div>
      </article>
    `)
    .join('');
};

const updateJobStatus = (jobId, status) => {
  const records = getSavedJobRecords();
  const record = records.find((item) => item.id === jobId);

  if (!record) return;
  record.status = status;
  setSavedJobRecords(records);
  renderSavedJobs();
  renderAppliedJobs();
};

const removeSavedJob = (jobId) => {
  const records = getSavedJobRecords().filter((item) => item.id !== jobId);
  setSavedJobRecords(records);
  renderSavedJobs();
  renderAppliedJobs();
};

savedJobsList?.addEventListener('change', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLSelectElement) || !target.dataset.jobId) return;
  updateJobStatus(Number(target.dataset.jobId), target.value);
});

savedJobsList?.addEventListener('click', (event) => {
  const target = event.target;

  if (!(target instanceof HTMLElement) || !target.dataset.jobId) return;
  const jobId = Number(target.dataset.jobId);

  if (target.classList.contains('apply-now')) {
    updateJobStatus(jobId, 'Applied');
  }

  if (target.classList.contains('remove-saved')) {
    removeSavedJob(jobId);
  }
});

renderSavedJobs();
renderAppliedJobs();
