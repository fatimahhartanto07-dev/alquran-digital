const THEME_KEY = "quranly_theme";

export function initTheme() {
  const toggleBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  if (!toggleBtn) return;

  // 1. Cek preferensi tersimpan di localStorage (atau ikuti tema sistem perangkat)
  const savedTheme = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

  applyTheme(initialTheme, toggleBtn, themeIcon);

  // 2. Ubah tema saat tombol diklik
  toggleBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme, toggleBtn, themeIcon);
    localStorage.setItem(THEME_KEY, nextTheme);
  });
}

function applyTheme(theme, button, iconImg) {
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    iconImg.src = "css/light.png";
    iconImg.alt = "tema terang";
    button.setAttribute("aria-label", "Aktifkan Mode Terang");
  } else {
    document.documentElement.removeAttribute("data-theme");
    iconImg.src = "css/dark.png";
    iconImg.alt = "tema gelap";
    button.setAttribute("aria-label", "Aktifkan Mode Malam");
  }
}