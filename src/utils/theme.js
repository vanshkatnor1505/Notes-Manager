export function toggleTheme() {
  const current = document.body.dataset.theme;
  const next = current === "dark" ? "light" : "dark";

  document.body.dataset.theme = next;
  localStorage.setItem("theme", next);
}
