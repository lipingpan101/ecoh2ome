(() => {
  const list = document.getElementById("papers");
  const query = document.getElementById("query");
  const year = document.getElementById("year");
  const more = document.getElementById("more");
  const status = document.getElementById("status");
  const limit = Number(list.dataset.limit) || 12;
  let visible = limit;
  const papers = [
    {
      title: "Revealing seasonal plasticity of whole-plant hydraulic properties using sap-flow and stem water-potential monitoring",
      authors: "Zhechen Zhang, Huade Guan, Erik Veneklaas, Kamini Singha and Okke Batelaan",
      journal: "Hydrology and Earth System Sciences", year: 2025,
      doi: "10.5194/hess-29-3975-2025"
    },
    {
      title: "Environmental Benefits of Water Sensitive Urban Design Features in the City of Mitcham",
      authors: "Huade Guan, Zhechen Zhang, Wenjing Yang, Xanthia Gleeson, Binrui Liu and Wenjie Liu",
      journal: "Commissioned report", year: 2025,
      url: "https://researchnow.flinders.edu.au/en/publications/environmental-benefits-of-water-sensitive-urban-design-features-i/"
    },
    {
      title: "Temporal and spatial patterns of air temperature in a coastal city with a slope base setting",
      authors: "Huade Guan, Vinodkumar, Roger Clay, Christopher Kent, John Bennett, Caecilia Ewen, Graeme Hopkins and Craig T. Simmons",
      journal: "Journal of Geophysical Research: Atmospheres", year: 2016,
      doi: "10.1002/2016JD025139"
    }
  ];

  function render() {
    const terms = (query?.value || "").trim().toLowerCase().split(/\s+/);
    const results = papers.filter(p => {
      if (year?.value && String(p.year) !== year.value) return false;
      const text = [p.title, p.authors, p.journal, p.doi].join(" ").toLowerCase();
      return terms.every(term => text.includes(term));
    });
    list.replaceChildren();
    for (const p of results.slice(0, visible)) {
      const link = document.createElement("a");
      link.className = "paper";
      link.href = p.url || "https://doi.org/" + p.doi;
      for (const value of [p.year, p.title, p.authors, p.journal]) {
        const span = document.createElement("span");
        span.textContent = value;
        link.append(span);
      }
      list.append(link);
    }
    if (!results.length) list.textContent = "No matching papers. Try another year or a shorter search.";
    if (more) more.hidden = results.length <= visible;
  }

  function refresh() {
    papers.sort((a,b) => b.year - a.year || (b.date || "").localeCompare(a.date || ""));
    if (year) {
      const selected = year.value;
      year.replaceChildren(new Option("All years", ""));
      for (const y of new Set(papers.map(p => p.year))) year.add(new Option(y, y));
      year.value = selected;
    }
    render();
  }

  for (const control of [query, year]) {
    control?.addEventListener("input", () => { visible = limit; render(); });
  }
  more?.addEventListener("click", () => { visible += limit; render(); });
  refresh();

  async function sync() {
    const params = new URLSearchParams({
      filter: "orcid:0000-0001-5425-6974", sort: "published", order: "desc",
      rows: query ? "1000" : "12", select: "DOI,title,author,container-title,published"
    });
    const response = await fetch("https://api.crossref.org/works?" + params, {
      signal: AbortSignal.timeout(12000)
    });
    if (!response.ok) throw new Error("Crossref unavailable");
    const records = (await response.json()).message.items;
    if (!records.length) throw new Error("Empty response");
    const seen = new Set(papers.map(p => p.doi?.toLowerCase()));
    for (const item of records) {
      const date = item.published?.["date-parts"]?.[0];
      const title = item.title?.[0];
      const doi = item.DOI?.toLowerCase();
      if (!date?.[0] || !title || !doi || seen.has(doi)) continue;
      seen.add(doi);
      const authors = (item.author || []).map(a => a.name || [a.given,a.family].filter(Boolean).join(" ")).join(", ");
      const paper = {title, authors, doi, journal:item["container-title"]?.[0] || "",
        year:date[0], date:date.map(x => String(x).padStart(2,"0")).join("-")};
      const existing = papers.find(p => p.title.toLowerCase() === title.toLowerCase());
      if (existing) Object.assign(existing, paper);
      else papers.push(paper);
    }
    refresh();
    if (status) status.textContent = "Crossref updates loaded.";
  }
  sync().catch(() => {
    if (status) status.textContent = "Crossref is unavailable. Showing selected work only.";
  });
})();
