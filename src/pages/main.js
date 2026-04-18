const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");
const themeIcon = document.querySelector(".qc-theme-icon");
const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const isDark = savedTheme ? savedTheme === "dark" : prefersDark;

root.classList.toggle("dark", isDark);

const syncThemeIcon = (enabled) => {
  if (!themeIcon) return;
  themeIcon.classList.toggle("fa-sun", !enabled);
  themeIcon.classList.toggle("fa-moon", enabled);
  themeIcon.style.color = enabled
    ? "var(--color-primary)"
    : "var(--color-warning)";
};

syncThemeIcon(isDark);

if (toggle) {
  toggle.checked = isDark;
  toggle.addEventListener("change", (event) => {
    const enabled = event.target.checked;
    root.classList.toggle("dark", enabled);
    syncThemeIcon(enabled);
    localStorage.setItem("theme", enabled ? "dark" : "light");
  });
}
