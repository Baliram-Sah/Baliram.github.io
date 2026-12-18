const $ = (selector) => document.querySelector(selector);

const esc = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

const safe = (value) => {
  try {
    const url = new URL(value, location.href);
    return ["https:", "http:", "mailto:"].includes(url.protocol)
      ? url.href
      : "#";
  } catch {
    return "#";
  }
};

const box = (className, html) => {
  const element = document.createElement("article");
  element.className = className;
  element.innerHTML = html;
  return element;
};

function render(data) {
  const site = data.site || {};

  document.title = `${site.name || "Portfolio"} | ${site.role || "Cybersecurity"}`;

  $("#availability").textContent = site.availability || "";
  $("#intro").textContent = site.intro || "";
  $("#aboutText").textContent = site.about || "";
  $("#contactText").textContent = site.contactText || "";

  $("#facts").replaceChildren(
    ...(data.facts || []).map(item =>
      box("fact", `<b>${esc(item.value)}</b><span>${esc(item.label)}</span>`)
    )
  );

  $("#experienceList").replaceChildren(
    ...(data.experience || []).map(item =>
      box("timeline-item", `
        <div class="timeline-date">${esc(item.date)}</div>
        <div>
          <h3>${esc(item.title)}</h3>
          <div class="org">${esc(item.org)}</div>
          <p>${esc(item.description)}</p>
        </div>
      `)
    )
  );

  $("#skillList").replaceChildren(
    ...(data.skills || []).map(item =>
      box("skill-box", `
        <h3>${esc(item.category)}</h3>
        <div class="skill-tags">
          ${(item.items || []).map(skill =>
            `<span class="tag">${esc(skill)}</span>`
          ).join("")}
        </div>
      `)
    )
  );

  $("#projectList").replaceChildren(
    ...(data.projects || [])
      .filter(item => item.published !== false)
      .map((item, index) =>
        box("project", `
          <div class="project-top">
            <span>PROJECT / ${index + 1}</span><span>↗</span>
          </div>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.description)}</p>
          <div class="stack">${(item.stack || []).map(esc).join(" · ")}</div>
          ${item.repo
            ? `<a href="${esc(safe(item.repo))}" target="_blank" rel="noopener">VIEW PROJECT ↗</a>`
            : ""}
        `)
      )
  );

  $("#reportList").replaceChildren(
    ...(data.reports || [])
      .filter(item => item.published !== false)
      .map(item =>
        box("report", `
          <div class="project-top">
            <span>${esc(item.category)}</span><span>↗</span>
          </div>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.summary)}</p>
          <div class="severity">${esc(item.severity)}</div>
          ${item.url
            ? `<a href="${esc(safe(item.url))}" target="_blank" rel="noopener">VIEW REPORT ↗</a>`
            : ""}
        `)
      )
  );

  $("#certList").replaceChildren(
    ...(data.certifications || []).map(item =>
      box("credential", `
        <div>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.issuer)} · ${esc(item.date)}</p>
        </div>
        ${item.url
          ? `<a href="${esc(safe(item.url))}" target="_blank" rel="noopener">VERIFY ↗</a>`
          : ""}
      `)
    )
  );

  const links = [
    ["EMAIL", site.email ? `mailto:${site.email}` : ""],
    ["GITHUB", site.github],
    ["TRYHACKME", site.tryhackme],
    ["LINKEDIN", site.linkedin],
    ["DOWNLOAD CV", site.cv]
  ];

  const socialElements = links
    .filter(([, url]) => url)
    .map(([label, url]) => {
      const anchor = document.createElement("a");
      anchor.textContent = `${label} ↗`;
      anchor.href = safe(url);

      if (!url.startsWith("mailto:")) {
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
      }

      return anchor;
    });

  $("#socialLinks").replaceChildren(...socialElements);
  $("#year").textContent = new Date().getFullYear();
}

fetch("content/site.json", { cache: "no-store" })
  .then(response => {
    if (!response.ok) {
      throw new Error(`Content request failed: HTTP ${response.status}`);
    }
    return response.json();
  })
  .then(data => {
    render(data);
    console.log("Portfolio content loaded successfully.");
  })
  .catch(error => {
    console.error("Portfolio loading error:", error);
    $("#intro").textContent =
      "Portfolio content could not be loaded. Please refresh.";
  });
