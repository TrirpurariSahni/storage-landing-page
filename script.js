// ==========================================
// 1. LOCALSTORAGE (Name & Password)
// ==========================================
const nameInput = document.getElementById("nameInput");
const passwordInput = document.getElementById("passwordInput");
const saveLocalBtn = document.getElementById("saveLocalBtn");
const clearLocalBtn = document.getElementById("clearLocalBtn");
const localStatus = document.getElementById("localStatus");

function updateLocalUI() {
  const savedName = localStorage.getItem("userName") || "None";
  const savedPassword = localStorage.getItem("userPassword") || "None";
  localStatus.textContent = `Saved Name: ${savedName} | Password: ${savedPassword}`;
}
updateLocalUI();

saveLocalBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const password = passwordInput.value.trim();

  if (name) localStorage.setItem("userName", name);
  if (password) localStorage.setItem("userPassword", password);

  nameInput.value = "";
  passwordInput.value = "";
  updateLocalUI();
});

clearLocalBtn.addEventListener("click", () => {
  localStorage.removeItem("userName");
  localStorage.removeItem("userPassword");
  updateLocalUI();
});

// ==========================================
// 2. SESSIONSTORAGE (Only for current tab)
// ==========================================
const sessionNoteInput = document.getElementById("sessionNoteInput");
const sessionStatus = document.getElementById("sessionStatus");

let visits = Number(sessionStorage.getItem("tabVisits") || 0) + 1;
sessionStorage.setItem("tabVisits", visits);
sessionStatus.textContent = `Tab Loads: ${visits} (saved for this tab only)`;

sessionNoteInput.value = sessionStorage.getItem("tempNote") || "";
sessionNoteInput.addEventListener("input", () => {
  sessionStorage.setItem("tempNote", sessionNoteInput.value);
  sessionStatus.textContent = `Tab Loads: ${visits} | Note saved in SessionStorage.`;
});

// ==========================================
// 3. CACHE API (Stores assets/responses)
// ==========================================
const CACHE_NAME = "storage-cache-v1";
const CACHE_KEY = "/sample-data.txt";

const saveCacheBtn = document.getElementById("saveCacheBtn");
const readCacheBtn = document.getElementById("readCacheBtn");
const clearCacheBtn = document.getElementById("clearCacheBtn");
const cacheStatus = document.getElementById("cacheStatus");

saveCacheBtn.addEventListener("click", async () => {
  if (!("caches" in window)) {
    cacheStatus.textContent = "Cache API needs localhost or HTTPS.";
    return;
  }
  try {
    const cache = await caches.open(CACHE_NAME);
    await cache.add("style.css");
    await cache.put(CACHE_KEY, new Response("Hello from Cache API!"));
    cacheStatus.textContent = "Saved style.css & sample data to Cache!";
  } catch (err) {
    cacheStatus.textContent = `Cache error: ${err.message}`;
  }
});

readCacheBtn.addEventListener("click", async () => {
  if (!("caches" in window)) {
    cacheStatus.textContent = "Cache API needs localhost or HTTPS.";
    return;
  }
  const cache = await caches.open(CACHE_NAME);
  const res = await cache.match(CACHE_KEY);
  if (res) {
    const text = await res.text();
    cacheStatus.textContent = `From Cache: ${text}`;
  } else {
    cacheStatus.textContent = "Nothing in cache yet.";
  }
});

clearCacheBtn.addEventListener("click", async () => {
  if (!("caches" in window)) return;
  await caches.delete(CACHE_NAME);
  cacheStatus.textContent = "Cache cleared!";
});

// ==========================================
// 4. COOKIES (Small data with expiry)
// ==========================================
const setCookieBtn = document.getElementById("setCookieBtn");
const checkCookieBtn = document.getElementById("checkCookieBtn");
const deleteCookieBtn = document.getElementById("deleteCookieBtn");
const cookieStatus = document.getElementById("cookieStatus");

function setCookie(name, value, days) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value}; expires=${date.toUTCString()}; path=/`;
}

function getCookie(name) {
  const cookies = document.cookie.split("; ");
  for (const c of cookies) {
    const [key, val] = c.split("=");
    if (key === name) return val;
  }
  return null;
}

function updateCookieUI() {
  const consent = getCookie("userCookie");
  cookieStatus.textContent = consent
    ? `Cookie Status: userCookie=${consent}`
    : "Cookie Status: Not set";
}
updateCookieUI();

setCookieBtn.addEventListener("click", () => {
  setCookie("userCookie", "active", 7);
  updateCookieUI();
});

checkCookieBtn.addEventListener("click", () => {
  updateCookieUI();
});

deleteCookieBtn.addEventListener("click", () => {
  setCookie("userCookie", "", -1);
  updateCookieUI();
});
