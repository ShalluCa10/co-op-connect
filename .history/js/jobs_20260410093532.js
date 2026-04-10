import { jobs } from './data.js';

const STORAGE_KEY = 'savedJobs';
const provinceFilter = document.getElementById('provinceFilter');
const stackFilter = document.getElementById('stackFilter');
const clearFilters = document.getElementById('clearFilters');
const jobList = document.getElementById('jobList');

const getSavedJobRecords = () => {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (!saved) return [];

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const setSavedJobRecords = (records) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
};

const isSavedJob = (jobId) => {
  return getSavedJobRecords().some((record) => record.id === jobId);
};

const toggleSavedJob = (jobId) => {
  const records = getSavedJobRecords();
  const existingIndex = records.findIndex((record) => record.id === jobId);

  if (existingIndex >= 0) {
    records.splice(existingIndex, 1);
  } else {
    records.push({ id: jobId, status: 'Saved' });
  }

  setSavedJobRecords(records);
  updateJobList();
};

const getProvinceOptions = () => {
  return [...new Set(jobs.map((job) => job.location.split(', ')[1]))].sort();
};

const getStackOptions = () => {
  return [...new Set(jobs.flatMap((job) => job.stack))].sort();
};

const renderOptions = (selectElement, values) => {
  values.forEach((value) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    selectElement.appendChild(option);
  });
};

const filterJobs = () => {
  const selectedProvince = provinceFilter.value;
  const selectedStack = stackFilter.value;

  return jobs.filter((job) => {
    const matchesProvince = selectedProvince ? job.location.includes(selectedProvince) : true;
    const matchesStack = selectedStack ? job.stack.includes(selectedStack) : true;

    return matchesProvince && matchesStack;
  });
};

const renderJobCards = (filteredJobs) => {
  jobList.innerHTML = '';

  if (!filteredJobs.length) {
    jobList.innerHTML = '<p class="empty-state">No jobs match the selected filters.</p>';
    return;
  }

  filteredJobs.forEach((job) => {
    const saved = isSavedJob(job.id);
    const card = document.createElement('article');
    card.dataset.jobId = String(job.id);
    card.className = 'job-card clickable';
    card.innerHTML = `
      <div class="job-card-header">
        <div>
          <h2>${job.title}</h2>
          <p class="job-company">${job.company}</p>
        </div>
        <span class="job-type">${job.type}</span>
      </div>
      <p class="job-location">${job.location}</p>
      <div class="job-stack">${job.stack.map((tech) => `<span>${tech}</span>`).join('')}</div>
      <div class="job-card-footer">
        <button type="button" class="button outline save-job" data-job-id="${job.id}" aria-label="${saved ? 'Remove saved job' : 'Save job'}">
          ${saved ? 'Saved' : 'Save'}
        </button>
        <a class="button secondary" href="job-detail.html?id=${job.id}">View Details</a>
      </div>
    `;

    jobList.appendChild(card);
  });
};

const updateJobList = () => {
  const filtered = filterJobs();
  renderJobCards(filtered);
};

const resetFilters = () => {
  provinceFilter.value = '';
  stackFilter.value = '';
  updateJobList();
};

if (provinceFilter && stackFilter && jobList) {
  renderOptions(provinceFilter, getProvinceOptions());
  renderOptions(stackFilter, getStackOptions());
  updateJobList();

  provinceFilter.addEventListener('change', updateJobList);
  stackFilter.addEventListener('change', updateJobList);
  clearFilters.addEventListener('click', resetFilters);

  jobList.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const saveButton = target.closest('.save-job');
    if (saveButton) {
      const jobId = Number(saveButton.getAttribute('data-job-id'));
      if (!jobId) return;
      toggleSavedJob(jobId);
      return;
    }

    const card = target.closest('.job-card.clickable');
    if (!card) return;

    const innerAction = target.closest('a, button');
    if (innerAction) return;

    const jobId = Number(card.dataset.jobId);
    if (!jobId) return;

    window.location.href = `job-detail.html?id=${jobId}`;
  });
}
