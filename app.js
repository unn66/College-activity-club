// ================= DATABASE =================
const DB = {
  get: (k) => {
    try {
      const data = localStorage.getItem(k);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),

  // USERS
  getUsers: () => DB.get("cc_users") || [],
  saveUsers: (d) => DB.set("cc_users", d),

  // CLUBS
  getClubs: () => DB.get("cc_clubs") || [],
  saveClubs: (d) => DB.set("cc_clubs", d),

  // MEMBERS
  getMembers: () => DB.get("cc_members") || [],
  saveMembers: (d) => DB.set("cc_members", d),

  // EVENTS
  getEvents: () => DB.get("cc_events") || [],
  saveEvents: (d) => DB.set("cc_events", d),

  // ANNOUNCEMENTS
  getAnnouncements: () => DB.get("cc_announcements") || [],
  saveAnnouncements: (d) => DB.set("cc_announcements", d),

  // ================= SESSION =================
  setSession: (user) => {
    localStorage.setItem("cc_session", JSON.stringify(user));
  },

  getSession: () => {
    try {
      const data = localStorage.getItem("cc_session");
      if (!data) return null;

      const user = JSON.parse(data);

      // safety check
      if (!user || !user.username) return null;

      return user;
    } catch {
      return null;
    }
  },

  clearSession: () => localStorage.removeItem("cc_session")
};


// ================= AUTH GUARD =================
function requireAuth() {
  const user = DB.getSession();

  if (!user) {
    window.location.href = "login.html";
    return null;
  }

  return user;
}


// ================= UTIL =================
function nextId(arr) {
  return arr.length ? Math.max(...arr.map(x => x.id)) + 1 : 1;
}


// ================= LOGOUT =================
function logout() {
  DB.clearSession();
  window.location.href = "login.html";
}