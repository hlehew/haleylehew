document.addEventListener("DOMContentLoaded", async () => {
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  loadResearch();

  try {
    const response = await fetch("content.txt");
    if (!response.ok) {
      throw new Error(`Failed to load content.txt: ${response.status}`);
    }

    const text = await response.text();
    const content = parseContent(text);

    setText("hero-title", content["Hero headline"]);
    setHTML("hero-description", content["Hero description"]);

    const primaryLinks = content["Primary links"] || [];
    if (primaryLinks[0]) setText("primary-link-1", primaryLinks[0]);
    if (primaryLinks[1]) setText("primary-link-2", primaryLinks[1]);
    if (primaryLinks[2]) setText("primary-link-3", primaryLinks[2]);

    const workItems = content.workItems || [];
    for (let i = 0; i < workItems.length; i += 1) {
      const item = workItems[i];
      if (item && item.tag) {
        const tagEl = document.getElementById(`work-tag-${i + 1}`);
        const titleEl = document.getElementById(`work-title-${i + 1}`);
        const bodyEl = document.getElementById(`work-body-${i + 1}`);

        if (tagEl) tagEl.textContent = item.tag;
        if (titleEl) titleEl.textContent = item.title;
        if (bodyEl) bodyEl.textContent = item.body;
      }
    }

    setText("about-heading", content["About heading"]);
    setText("about-copy-1", content["About paragraph 1"]);
    setText("about-copy-2", content["About paragraph 2"]);

    setText("contact-heading", content["Contact heading"]);
    const contactLinks = content["Contact links"] || [];
    if (contactLinks[0]) {
      const email = document.getElementById("contact-email");
      if (email) {
        email.textContent = contactLinks[0];
        email.href = `mailto:${contactLinks[0]}`;
      }
    }
    if (contactLinks[1]) {
      const linkedIn = document.getElementById("contact-linkedin");
      if (linkedIn) {
        linkedIn.textContent = "LinkedIn";
        linkedIn.href = contactLinks[1];
      }
    }
    if (contactLinks[2]) {
      const github = document.getElementById("contact-github");
      if (github) github.textContent = contactLinks[2];
    }

    if (content.Footer) {
      const footerText = document.getElementById("footer-text");
      if (footerText) footerText.textContent = content.Footer;
    }
  } catch (error) {
    console.warn("Content could not be loaded from content.txt:", error);
  }
});

function setText(id, value) {
  const el = document.getElementById(id);
  if (el && value) {
    el.textContent = value;
  }
}

function setHTML(id, value) {
  const el = document.getElementById(id);
  if (el && value) {
    el.innerHTML = value;
  }
}

function parseContent(rawText) {
  const lines = rawText.split(/\r?\n/).map((line) => line.trim());
  const data = {};
  let currentKey = null;

  for (const line of lines) {
    if (!line) continue;

    if (line.endsWith(":")) {
      currentKey = line.slice(0, -1);
      data[currentKey] = [];
      continue;
    }

    if (currentKey) {
      data[currentKey].push(line);
    }
  }

  const normalized = {};
  Object.entries(data).forEach(([key, values]) => {
    normalized[key] = values.join(" ");
  });

  const workItems = [];
  const workLineKeys = ["Web design", "Product thinking", "Storytelling"];

  let inSelectedWork = false;
  let currentWork = null;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (trimmed === "Selected work:") {
      inSelectedWork = true;
      continue;
    }

    if (trimmed === "How I work:") {
      inSelectedWork = false;
      continue;
    }

    if (inSelectedWork) {
      if (workLineKeys.includes(trimmed)) {
        if (currentWork && currentWork.tag && currentWork.title && currentWork.body) {
          workItems.push(currentWork);
        }
        currentWork = { tag: trimmed };
      } else if (currentWork && !currentWork.title) {
        currentWork.title = trimmed;
      } else if (currentWork && !currentWork.body) {
        currentWork.body = trimmed;
      }
    }
  }

  if (currentWork && currentWork.tag && currentWork.title && currentWork.body) {
    workItems.push(currentWork);
  }

  normalized.workItems = workItems;

  normalized["Primary links"] = [
    normalized["Primary links"] && normalized["Primary links"].split(" ")[0] ? normalized["Primary links"] : "",
  ];

  const primaryLinks = [];
  const primaryLabelIndex = lines.findIndex((line) => line === "Primary links:");
  if (primaryLabelIndex !== -1) {
    for (let i = primaryLabelIndex + 1; i < lines.length; i += 1) {
      const value = lines[i].trim();
      if (!value) continue;
      if (value === "Selected work:") break;
      primaryLinks.push(value);
    }
  }
  normalized["Primary links"] = primaryLinks;

  const contactLinks = [];
  const contactLabelIndex = lines.findIndex((line) => line === "Contact links:");
  if (contactLabelIndex !== -1) {
    for (let i = contactLabelIndex + 1; i < lines.length; i += 1) {
      const value = lines[i].trim();
      if (!value) continue;
      if (value === "Footer:") break;
      contactLinks.push(value);
    }
  }
  normalized["Contact links"] = contactLinks;

  const footerIndex = lines.findIndex((line) => line === "Footer:");
  if (footerIndex !== -1) {
    normalized.Footer = lines.slice(footerIndex + 1).join(" ").trim();
  }

  return normalized;
}

async function loadResearch() {
  try {
    const response = await fetch("research.txt");
    if (!response.ok) throw new Error(`Failed to load research.txt: ${response.status}`);

    // Any line ending in ":" starts a new group; lines below it are entries.
    const groups = [];
    let current = null;

    for (const raw of (await response.text()).split(/\r?\n/)) {
      const line = raw.trim();
      if (!line || line.startsWith("#")) continue;
      if (line.endsWith(":")) {
        current = { heading: line.slice(0, -1), entries: [] };
        groups.push(current);
      } else if (current) {
        current.entries.push(line);
      }
    }

    const filled = groups.filter((group) => group.entries.length > 0);
    const container = document.getElementById("research-groups");
    if (!container || filled.length === 0) return;

    container.innerHTML = filled
      .map(
        (group) => `
          <div class="research-group">
            <h3>${escapeHTML(group.heading)}</h3>
            <ul class="research-list">${group.entries.map(formatCitation).join("")}</ul>
          </div>`
      )
      .join("");

    document.getElementById("research").hidden = false;
    document.getElementById("nav-research").hidden = false;
  } catch (error) {
    console.warn("Research could not be loaded from research.txt:", error);
  }
}

function formatCitation(entry) {
  let url = "";
  const urlMatch = entry.match(/\s(https?:\/\/\S+)$/);
  if (urlMatch) {
    url = urlMatch[1];
    entry = entry.slice(0, urlMatch.index);
  }

  const text = escapeHTML(entry)
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/Lehew,? H\b\.?/g, (name) => `<strong>${name}</strong>`);

  const link = url
    ? ` <a class="research-link" href="${escapeHTML(url)}" target="_blank" rel="noreferrer">Link</a>`
    : "";

  return `<li>${text}${link}</li>`;
}

function escapeHTML(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
