const PROFILE_KEY = "nepaljobs_seeker_profile";
const SAVED_KEY = "nepaljobs_saved_jobs";
const APPLICATIONS_KEY = "nepaljobs_applications";
const NOTIFICATIONS_KEY = "nepaljobs_notifications";

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getSeekerProfile(user) {
  const profiles = readStorage(PROFILE_KEY, {});

  return (
    profiles[user?.id] || {
      fullName: user?.name || "",
      email: user?.email || "",
      phone: "",
      location: "",
      headline: "",
      bio: "",
      skills: [],
      education: "",
      experience: "",
      photo: "",
    }
  );
}

export function saveSeekerProfile(userId, profile) {
  const profiles = readStorage(PROFILE_KEY, {});

  profiles[userId] = profile;

  writeStorage(PROFILE_KEY, profiles);
  return profile;
}

export function getSavedJobs(userId) {
  const all = readStorage(SAVED_KEY, {});

  return (all[userId] || []).map(String);
}

export function toggleSavedJob(userId, jobId) {
  const all = readStorage(SAVED_KEY, {});
  const current = (all[userId] || []).map(String);

  const normalizedId = String(jobId);

  all[userId] = current.includes(normalizedId)
    ? current.filter((id) => id !== normalizedId)
    : [...current, normalizedId];

  writeStorage(SAVED_KEY, all);

  return all[userId];
}

export function getApplications(userId) {
  const all = readStorage(APPLICATIONS_KEY, []);

  return all.filter((item) => String(item.userId) === String(userId));
}

export function applyForJob(userId, jobId) {
  const all = readStorage(APPLICATIONS_KEY, []);

  const alreadyApplied = all.some(
    (item) =>
      String(item.userId) === String(userId) &&
      String(item.jobId) === String(jobId),
  );

  if (alreadyApplied) {
    return {
      success: false,
      message: "You have already applied for this job.",
    };
  }

  all.unshift({
    id: Date.now(),
    userId,
    jobId,
    status: "PENDING",
    appliedAt: new Date().toISOString(),
  });

  writeStorage(APPLICATIONS_KEY, all);

  return {
    success: true,
    message: "Application submitted successfully.",
  };
}

export function getNotifications(userId) {
  const all = readStorage(NOTIFICATIONS_KEY, {});

  if (!all[userId]) {
    all[userId] = [
      {
        id: 1,
        title: "Welcome to NepalJobs!",
        message:
          "Complete your profile to improve your chances of getting hired.",
        date: new Date().toISOString(),
        read: false,
      },
      {
        id: 2,
        title: "Explore new opportunities",
        message: "Browse the latest jobs and save positions that interest you.",
        date: new Date().toISOString(),
        read: false,
      },
    ];

    writeStorage(NOTIFICATIONS_KEY, all);
  }

  return all[userId];
}

export function markNotificationRead(userId, notificationId) {
  const all = readStorage(NOTIFICATIONS_KEY, {});

  all[userId] = (all[userId] || []).map((notification) =>
    String(notification.id) === String(notificationId)
      ? { ...notification, read: true }
      : notification,
  );

  writeStorage(NOTIFICATIONS_KEY, all);
}

export function markAllNotificationsRead(userId) {
  const all = readStorage(NOTIFICATIONS_KEY, {});

  all[userId] = (all[userId] || []).map((notification) => ({
    ...notification,
    read: true,
  }));

  writeStorage(NOTIFICATIONS_KEY, all);
}
