(() => {
  const panel = document.getElementById("updates");
  const posts = [...groupNews].sort((a,b) => b.date.localeCompare(a.date));
  const format = new Intl.DateTimeFormat("en-AU", {dateStyle:"long", timeZone:"UTC"});
  if (!posts.length) panel.textContent = "No group updates yet.";
  for (const post of posts.slice(0, Number(panel.dataset.limit) || posts.length)) {
    const item = document.createElement("div");
    item.className = "story";
    const meta = document.createElement("div");
    const date = document.createElement("time");
    date.dateTime = post.date;
    date.textContent = format.format(new Date(post.date));
    const category = document.createElement("span");
    category.textContent = post.category;
    meta.append(date, category);
    const body = document.createElement("div");
    const title = document.createElement(panel.dataset.limit ? "h3" : "h2");
    title.textContent = post.title;
    const summary = document.createElement("p");
    summary.textContent = post.summary;
    body.append(title, summary);
    if (/^https?:\/\//i.test(post.link)) {
      const link = document.createElement("a");
      link.href = post.link;
      link.className = "link";
      link.textContent = "Read more ↗";
      link.setAttribute("aria-label", "Read more about " + post.title);
      body.append(link);
    }
    item.append(meta,body);
    panel.append(item);
  }
})();

