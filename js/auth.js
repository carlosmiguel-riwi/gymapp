import { SESSION_STORAGE_KEY } from "./config.js";

const SESSION_DURATION_MS = 30 * 60 * 1000;

function clearSession() {
  localStorage.removeItem(SESSION_STORAGE_KEY);
}

function isSessionExpired(session) {
  const elapsed = Date.now() - Date.parse(session.loginAt);
  return elapsed < 0 || elapsed > SESSION_DURATION_MS;
}

export function getSession() {
  const storedSession = localStorage.getItem(SESSION_STORAGE_KEY);
  if (!storedSession) {
    return null;
  }

  let session;
  try {
    session = JSON.parse(storedSession);
  } catch (error) {
    clearSession();
    return null;
  }

  if (
    !session ||
    typeof session !== "object" ||
    session.id === undefined ||
    session.id === null ||
    typeof session.user !== "string" ||
    !session.user.trim() ||
    typeof session.loginAt !== "string" ||
    !Number.isFinite(Date.parse(session.loginAt))
  ) {
    clearSession();
    return null;
  }

  return {
    id: session.id,
    user: session.user,
    loginAt: session.loginAt
  };
}

export function requireAuth() {
  const session = getSession();
  if (!session || isSessionExpired(session)) {
    clearSession();
    window.location.replace("login.html");
    return null;
  }
  return session;
}

export function redirectIfLogged() {
  const session = getSession();
  if (!session) {
    return null;
  }

  if (isSessionExpired(session)) {
    clearSession();
    return null;
  }

  window.location.replace("panel.html");
  return session;
}

export function logout() {
  clearSession();
  window.location.replace("login.html");
}
