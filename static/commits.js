// Shows my GitHub commit count in every [data-commits] element.
// .github/workflows/commits.yaml refreshes the number every hour.
(async () => {
  const response = await fetch("https://raw.githubusercontent.com/mbdalpha/mbdalpha.github.io/stats/commits.json");
  if (!response.ok) return;
  const { commits } = await response.json();
  for (const el of document.querySelectorAll("[data-commits]")) el.textContent = commits;
})();
