const USERS_KEY = "nepaljobs_users";
const SESSION_KEY = "nepaljobs_current_user";

const demoUsers = [
  {
    id: 1,
    name: "Admin User",
    email: "admin@nepaljobs.com",
    password: "Admin@123",
    role: "ADMIN",
    status: "ACTIVE",
  },
  {
    id: 2,
    name: "Ram Sharma",
    email: "jobseeker@nepaljobs.com",
    password: "User@123",
    role: "JOB_SEEKER",
    status: "ACTIVE",
  },
  {
    id: 3,
    name: "Tech Solutions",
    email: "employer@nepaljobs.com",
    password: "Employer@123",
    role: "EMPLOYER",
    status: "ACTIVE",
    company: "Tech Solutions Nepal",
  },
];

function readUsers() {
  try {
    const stored = localStorage.getItem(USERS_KEY);

    if (!stored) {
      localStorage.setItem(USERS_KEY, JSON.stringify(demoUsers));
      return demoUsers;
    }

    const users = JSON.parse(stored);

    if (!Array.isArray(users)) {
      throw new Error("Invalid user data");
    }

    return users;
  } catch {
    localStorage.setItem(USERS_KEY, JSON.stringify(demoUsers));

    return demoUsers;
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function sanitizeUser(user) {
  if (!user) return null;

  const { password, ...safeUser } = user;

  return safeUser;
}

export function getUsers() {
  return readUsers();
}

export function registerUser(userData) {
  const users = readUsers();

  const email = userData.email?.trim().toLowerCase();

  if (!email || !userData.password) {
    throw new Error("Email and password are required.");
  }

  const exists = users.some((user) => user.email?.toLowerCase() === email);

  if (exists) {
    throw new Error("An account with this email already exists.");
  }

  if (!["JOB_SEEKER", "EMPLOYER"].includes(userData.role)) {
    throw new Error("Invalid registration role.");
  }

  const newUser = {
    ...userData,
    id: Date.now(),
    email,
    status: "ACTIVE",
    createdAt: new Date().toISOString(),
  };

  writeUsers([...users, newUser]);

  return sanitizeUser(newUser);
}

export function loginUser(email, password) {
  const users = readUsers();

  const normalizedEmail = email?.trim().toLowerCase();

  const user = users.find(
    (item) =>
      item.email?.toLowerCase() === normalizedEmail &&
      item.password === password,
  );

  if (!user) {
    throw new Error("Invalid email or password.");
  }

  if (user.status === "SUSPENDED") {
    throw new Error("Your account has been suspended. Please contact support.");
  }

  if (user.status && user.status !== "ACTIVE") {
    throw new Error("Your account is not active.");
  }

  const safeUser = sanitizeUser(user);

  localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));

  return safeUser;
}

export function getCurrentUser() {
  try {
    const stored = localStorage.getItem(SESSION_KEY);

    if (!stored) return null;

    const sessionUser = JSON.parse(stored);

    const currentUsers = readUsers();

    const actualUser = currentUsers.find(
      (user) => String(user.id) === String(sessionUser.id),
    );

    if (!actualUser || actualUser.status === "SUSPENDED") {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }

    return sanitizeUser(actualUser);
  } catch {
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
}

export function getDemoAccounts() {
  return demoUsers.map(sanitizeUser);
}
