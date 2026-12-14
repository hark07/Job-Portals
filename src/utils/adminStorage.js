import { categories as defaultCategories } from "../data/categories";
import { jobs as demoJobs } from "../data/jobs";

const USERS_KEY = "nepaljobs_users";
const JOBS_KEY = "nepaljobs_employer_jobs";
const CATEGORIES_KEY = "nepaljobs_admin_categories";
const APPLICATIONS_KEY = "nepaljobs_applications";
const COMPANIES_KEY = "nepaljobs_employer_companies";

function read(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getAdminUsers() {
  return read(USERS_KEY, []);
}

export function updateUserStatus(userId, status) {
  const users = getAdminUsers();

  const updated = users.map((user) =>
    String(user.id) === String(userId) ? { ...user, status } : user,
  );

  write(USERS_KEY, updated);
  return updated;
}

export function getAdminJobs() {
  return read(JOBS_KEY, []);
}

export function updateAdminJobStatus(jobId, status) {
  const jobs = getAdminJobs();

  const updated = jobs.map((job) =>
    String(job.id) === String(jobId)
      ? {
          ...job,
          status,
          moderatedAt: new Date().toISOString(),
        }
      : job,
  );

  write(JOBS_KEY, updated);
  return updated;
}

export function deleteAdminJob(jobId) {
  const jobs = getAdminJobs();

  const updated = jobs.filter((job) => String(job.id) !== String(jobId));

  write(JOBS_KEY, updated);
  return updated;
}

export function getAdminCategories() {
  return read(CATEGORIES_KEY, defaultCategories);
}

export function saveAdminCategories(categories) {
  write(CATEGORIES_KEY, categories);
}

export function getAdminApplications() {
  return read(APPLICATIONS_KEY, []);
}

export function getAdminCompanies() {
  return read(COMPANIES_KEY, {});
}

export function updateEmployerVerification(userId, verificationStatus) {
  const users = getAdminUsers();

  const updated = users.map((user) =>
    String(user.id) === String(userId) ? { ...user, verificationStatus } : user,
  );

  write(USERS_KEY, updated);
  return updated;
}

export function getAdminStatistics() {
  const users = getAdminUsers();
  const employerJobs = getAdminJobs();
  const applications = getAdminApplications();

  const allJobs = [...demoJobs, ...employerJobs];

  return {
    totalUsers: users.length,

    jobSeekers: users.filter((user) => user.role === "JOB_SEEKER").length,

    employers: users.filter((user) => user.role === "EMPLOYER").length,

    totalJobs: allJobs.length,

    activeJobs:
      demoJobs.length +
      employerJobs.filter((job) => job.status === "ACTIVE").length,

    pendingJobs: employerJobs.filter((job) => job.status === "PENDING").length,

    totalApplications: applications.length,

    suspendedUsers: users.filter((user) => user.status === "SUSPENDED").length,
  };
}
