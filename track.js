// Show the LLGo branch while preserving historical URLs and archive paths.
(function () {
  const track = new URLSearchParams(location.search).get("track");
  const dev = track === "dev" || track === "newgen";
  const branch = dev ? "dev" : "main";
  const nav = document.querySelector(".site-nav");
  const currentPage = nav.querySelector('[aria-current="page"]').getAttribute("href");
  const switcher = document.createElement("nav");
  switcher.className = "track-switch";
  switcher.setAttribute("aria-label", "LLGo branch");
  switcher.innerHTML = '<span class="label">LLGo branch</span>';
  for (const name of ["main", "dev"]) {
    const link = document.createElement("a");
    link.textContent = name;
    link.href = currentPage + (name === "dev" ? "?track=dev" : "") + location.hash;
    if (name === branch) link.setAttribute("aria-current", "true");
    switcher.append(link);
  }
  nav.before(switcher);

  document.body.dataset.track = branch;
  document.body.dataset.dataRoot = dev ? "newgen/data/" : "data/";
  document.title += " · " + branch;
  if (!dev) return;
  nav.querySelectorAll("a").forEach(function (link) {
    link.setAttribute("href", link.getAttribute("href") + "?track=dev");
  });
  document.querySelectorAll('footer a[href^="data/"]').forEach(function (link) {
    link.setAttribute("href", "newgen/" + link.getAttribute("href"));
  });
})();
