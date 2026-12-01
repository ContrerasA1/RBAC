function login(username, password) {
  let role;

  if (username === "admin" && password === "admin123") {
    role = "admin";
  } else if (username === "staff" && password === "staff123") {
    role = "staff";
  } else if (username === "user" && password === "user123") {
    role = "user";
  } else {
    return null;
  }

  const session = { username: username, role: role };
  sessionStorage.setItem("session", JSON.stringify(session));
  return session;
}

function getSession() {
  const savedSession = sessionStorage.getItem("session");
  if (!savedSession) {
    return null;
  }

  try {
    const session = JSON.parse(savedSession);
    if (session && session.role) {
      return session;
    }
  } catch {
    // If the saved text isn't valid JSON, treat it as signed out.
  }

  return null;
}

function requireRole(role) {
  const session = getSession();
  if (!session) {
    window.location.href = "../index.html";
  } else if (session.role !== role) {
    window.location.href = session.role + "-dashboard.html";
  }
}

function logout() {
  sessionStorage.removeItem("session");
  window.location.href = "../index.html";
}