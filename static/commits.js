// Shows my GitHub commit count in every [data-commits] element.
// heartrate.js keeps it live. This hourly number from .github/workflows/commits.yaml
// is only used until a live count arrives.
(async () => {
  const response = await fetch("https://raw.githubusercontent.com/mbdalpha/mbdalpha.github.io/stats/commits.json");
  if (!response.ok) return;
  const { commits } = await response.json();
  for (const el of document.querySelectorAll('[data-commits=""]')) el.textContent = commits;
})();
