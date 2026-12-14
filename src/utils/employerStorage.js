const JOBS_KEY = "nepaljobs_employer_jobs";
const COMPANIES_KEY = "nepaljobs_employer_companies";
const APPLICATIONS_KEY = "nepaljobs_applications";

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

export function getEmployerJobs(userId) {
  return read(JOBS_KEY, []).filter(
    (job) => String(job.employerId) === String(userId),
  );
}

export function getAllEmployerJobs() {
  return read(JOBS_KEY, []);
}

export function getEmployerJobById(userId, jobId) {
  return getEmployerJobs(userId).find(
    (job) => String(job.id) === String(jobId),
  );
}

export function saveEmployerJob(userId, jobData, jobId = null) {
  const all = read(JOBS_KEY, []);

  if (jobId !== null && jobId !== undefined) {
    const index = all.findIndex(
      (job) =>
        String(job.id) === String(jobId) &&
        String(job.employerId) === String(userId),
    );

    if (index === -1) {
      return {
        success: false,
        message: "Job not found.",
      };
    }

    all[index] = {
      ...all[index],
      ...jobData,
      id: all[index].id,
      employerId: all[index].employerId,
      updatedAt: new Date().toISOString(),
    };
  } else {
    all.unshift({
      ...jobData,
      id: Date.now(),
      employerId: userId,
      status: "PENDING",
      createdAt: new Date().toISOString(),
    });
  }

  write(JOBS_KEY, all);

  return {
    success: true,
    message: jobId
      ? "Job updated successfully."
      : "Job submitted for approval.",
  };
}

export function deleteEmployerJob(userId, jobId) {
  const all = read(JOBS_KEY, []);

  const updated = all.filter(
    (job) =>
      !(
        String(job.id) === String(jobId) &&
        String(job.employerId) === String(userId)
      ),
  );

  write(JOBS_KEY, updated);
  return updated;
}

export function updateEmployerJobStatus(userId, jobId, status) {
  const all = read(JOBS_KEY, []);

  const updated = all.map((job) =>
    String(job.id) === String(jobId) &&
    String(job.employerId) === String(userId)
      ? { ...job, status }
      : job,
  );

  write(JOBS_KEY, updated);
  return updated;
}

export function getCompanyProfile(userId, user) {
  const companies = read(COMPANIES_KEY, {});

  return (
    companies[userId] || {
      companyName: user?.company || "",
      industry: "",
      website: "",
      location: "",
      email: user?.email || "",
      phone: "",
      description: "",
      logo: "",
      size: "",
    }
  );
}

export function saveCompanyProfile(userId, profile) {
  const companies = read(COMPANIES_KEY, {});
  companies[userId] = profile;

  write(COMPANIES_KEY, companies);
  return profile;
}

export function getJobApplicants(userId, jobId = null) {
  const jobs = getEmployerJobs(userId);

  const jobIds = jobs.map((job) => String(job.id));
  const applications = read(APPLICATIONS_KEY, []);

  return applications
    .filter((application) => {
      const belongsToEmployer = jobIds.includes(String(application.jobId));

      const matchesJob = !jobId || String(application.jobId) === String(jobId);

      return belongsToEmployer && matchesJob;
    })
    .map((application) => {
      const job = jobs.find(
        (item) => String(item.id) === String(application.jobId),
      );

      return {
        ...application,
        job,
      };
    });
}

export function updateApplicantStatus(applicationId, status) {
  const applications = read(APPLICATIONS_KEY, []);

  const updated = applications.map((application) =>
    String(application.id) === String(applicationId)
      ? { ...application, status }
      : application,
  );

  write(APPLICATIONS_KEY, updated);
  return updated;
}
