// Follows the visitor's device until they choose light or dark themselves.
// Runs in the head, so the page never flashes the wrong colors.
document.documentElement.classList.add("has-script");
const deviceIsDark = matchMedia("(prefers-color-scheme: dark)");

function chosenTheme() {
  try { return localStorage.getItem("theme"); } catch { return null; }
}
function showTheme() {
  document.documentElement.dataset.theme = chosenTheme() || (deviceIsDark.matches ? "dark" : "light");
}
function switchTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", next); } catch { /* storage is blocked, so it lasts for this page only */ }
  document.documentElement.dataset.theme = next;
}

deviceIsDark.addEventListener("change", showTheme);
showTheme();
