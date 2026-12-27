// Keep the two histories separate even when a view has no NewGen results yet.
(function () {
  const newgen = new URLSearchParams(location.search).get("track") === "newgen";
  const nav = document.querySelector(".site-nav");
  const currentPage = nav.querySelector('[aria-current="page"]').getAttribute("href");
  const switcher = document.createElement("nav");
  switcher.className = "track-switch";
  switcher.setAttribute("aria-label", "LLGo architecture");
  switcher.innerHTML = '<span class="label">LLGo architecture</span>';
  for (const [label, selected, query] of [["Legacy", !newgen, ""], ["NewGen", newgen, "?track=newgen"]]) {
    const link = document.createElement("a");
    link.textContent = label;
    link.href = currentPage + query + location.hash;
    if (selected) link.setAttribute("aria-current", "true");
    switcher.append(link);
  }
  nav.before(switcher);

  document.body.dataset.track = newgen ? "newgen" : "legacy";
  document.body.dataset.dataRoot = newgen ? "newgen/data/" : "data/";
  if (!newgen) return;
  document.title += " · NewGen";
  nav.querySelectorAll("a").forEach(function (link) {
    link.setAttribute("href", link.getAttribute("href") + "?track=newgen");
  });
  document.querySelectorAll('footer a[href^="data/"]').forEach(function (link) {
    link.setAttribute("href", "newgen/" + link.getAttribute("href"));
  });
})();
