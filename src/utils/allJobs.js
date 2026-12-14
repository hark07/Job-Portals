import { jobs as demoJobs } from "../data/jobs";
import { getAllEmployerJobs } from "./employerStorage";

export function getAllJobs() {
  const employerJobs = getAllEmployerJobs().filter(
    (job) => job.status === "ACTIVE",
  );

  return [...employerJobs, ...demoJobs];
}

export function getJobById(id) {
  return getAllJobs().find((job) => String(job.id) === String(id));
}
