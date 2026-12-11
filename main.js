(() => {
  "use strict";
  const content = window.RALLYTT_CONTENT;
  const byId = id => document.getElementById(id);
  const icons = {
    paper: '<path d="M7 3h7l4 4v14H6V3h1Zm6 0v5h5M9 12h6m-6 4h6"/>',
    supplementary: '<path d="M8 3h10v15H8zM5 7H3v14h11v-2m-3-12h4m-4 4h4m-4 4h4"/>',
    dataset: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 4 16 4 16 0V5M4 12v7c0 4 16 4 16 0v-7"/>',
    code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/>',
    contact: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>'
  };
  function icon(id) {
    const span = document.createElement("span");
    span.className = "resource-icon";
    span.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[id] || icons.paper}</svg>`;
    return span;
  }
  function safeUrl(value) {
    if (!value || !value.trim()) return "";
    const raw = value.trim();
    try {
      const url = new URL(raw, document.baseURI);
      return ["http:", "https:", "file:", "mailto:"].includes(url.protocol) ? raw : "";
    } catch { return ""; }
  }
  byId("publication-title").textContent = content.title;
  byId("venue").textContent = content.venue;
  byId("affiliation").textContent = content.affiliation;
  byId("authors").replaceChildren();
  content.authors.forEach(author => {
    const url = safeUrl(author.url);
    const el = document.createElement(url ? "a" : "span");
    el.className = "author";
    el.textContent = author.name;
    if (url) { el.href = url; el.target = "_blank"; el.rel = "noopener noreferrer"; }
    if (author.corresponding) {
      const mark = document.createElement("sup");
      mark.textContent = "†";
      mark.setAttribute("aria-label", "Corresponding author");
      el.append(mark);
    }
    byId("authors").append(el);
  });
  content.resources.forEach(resource => {
    const url = safeUrl(resource.url);
    const el = document.createElement(url ? "a" : "span");
    el.className = `resource${url ? "" : " unavailable"}`;
    el.append(icon(resource.id), document.createTextNode(resource.label));
    if (url) {
      el.href = url;
      if (!url.startsWith("mailto:")) { el.target = "_blank"; el.rel = "noopener noreferrer"; }
    }
    else { el.setAttribute("aria-disabled", "true"); el.title = "Link to be added"; }
    byId("resources").append(el);
  });
  function media(item, title) {
    const wrapper = document.createElement("div");
    wrapper.className = "media-frame";
    const src = safeUrl(item.src);
    if (src) {
      const video = document.createElement("video");
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.muted = Boolean(item.muted);
      video.src = src;
      if (safeUrl(item.poster)) video.poster = item.poster;
      video.setAttribute("aria-label", title);
      const fallback = document.createElement("a");
      fallback.href = src;
      fallback.textContent = "Download video";
      video.append(fallback);
      wrapper.append(video);
    } else {
      wrapper.classList.add("media-placeholder");
      if (safeUrl(item.poster)) {
        const img = document.createElement("img");
        img.src = item.poster;
        img.alt = title;
        wrapper.append(img);
      } else {
        const graphic = document.createElement("div");
        graphic.className = "placeholder-graphic";
        graphic.innerHTML = '<svg viewBox="0 0 72 56" fill="none" aria-hidden="true"><rect x="6" y="7" width="60" height="42" rx="6" stroke="currentColor" stroke-width="1.5"/><path d="m31 20 14 8-14 8V20Z" stroke="currentColor" stroke-width="1.5"/></svg>';
        if (item.kind === "figure") {
          graphic.innerHTML = '<svg viewBox="0 0 72 56" fill="none" aria-hidden="true"><rect x="6" y="7" width="60" height="42" rx="6" stroke="currentColor" stroke-width="1.5"/><circle cx="48" cy="20" r="4" stroke="currentColor" stroke-width="1.5"/><path d="m12 42 15-17 11 12 8-7 14 12" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';
        }
        const label = document.createElement("p");
        label.className = "placeholder-title";
        label.textContent = item.placeholder || "Project overview video";
        const note = document.createElement("p");
        note.className = "placeholder-note";
        note.textContent = item.note || "Video to be added";
        wrapper.append(graphic, label, note);
      }
    }
    return wrapper;
  }
  byId("overview-media").append(media(content.overview, "RallyTT project overview"));
  byId("overview-caption").textContent = content.overview.caption;
  content.abstract.forEach(text => {
    const p = document.createElement("p"); p.textContent = text; byId("abstract").append(p);
  });
  byId("dataset-intro").textContent = content.collection.intro;
  content.stats.forEach(stat => {
    const group = document.createElement("div");
    const value = document.createElement("dd"); value.textContent = stat.value;
    const label = document.createElement("dt"); label.textContent = stat.label;
    group.append(label, value); byId("stats").append(group);
  });
  function demo(item) {
    const article = document.createElement("article");
    article.className = "demo";
    if (item.title) {
      const heading = document.createElement("h3"); heading.textContent = item.title;
      article.append(heading);
    }
    if (item.description) {
      const description = document.createElement("p"); description.textContent = item.description;
      article.append(description);
    }
    article.append(media(item, item.title || "Research demonstration"));
    return article;
  }
  function figure(item) {
    const el = document.createElement("figure");
    el.className = "research-figure";
    const src = safeUrl(item.src);
    if (src) {
      const link = document.createElement("a");
      link.href = src;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", "Open full-size image: " + item.alt);
      const img = document.createElement("img");
      img.src = src;
      img.alt = item.alt;
      img.loading = "lazy";
      link.append(img);
      el.append(link);
    } else {
      const placeholder = media({ placeholder: item.placeholder, note: "Figure to be added", kind: "figure" }, item.alt);
      placeholder.classList.add("figure-placeholder");
      el.append(placeholder);
    }
    if (item.caption) {
      const caption = document.createElement("figcaption");
      caption.textContent = item.caption;
      el.append(caption);
    }
    return el;
  }
  function explain(id, title, paragraphs) {
    const heading = document.createElement("h3"); heading.textContent = title;
    byId(id).append(heading);
    paragraphs.forEach(text => {
      const p = document.createElement("p"); p.textContent = text; byId(id).append(p);
    });
  }
  byId("equipment-figure").append(figure(content.collection.equipment));
  explain("equipment-description", content.collection.equipmentTitle, content.collection.equipmentParagraphs);
  explain("protocol-description", content.collection.protocolTitle, content.collection.protocolParagraphs);
  byId("protocol-figure").append(figure(content.collection.protocol));
  byId("explore-intro").textContent = content.distribution.intro;
  const distribution = byId("distribution");
  content.distribution.groups.forEach(groupData => {
    const group = document.createElement("section");
    group.className = "distribution-group";
    const heading = document.createElement("h3"); heading.textContent = groupData.title;
    const list = document.createElement("div"); list.className = "distribution-list";
    const max = Math.max(...groupData.categories.map(item => item.count));
    groupData.categories.forEach(item => {
      const row = document.createElement("div"); row.className = "distribution-row";
      row.setAttribute("aria-label", `${item.name}: ${item.count} motion streams`);
      const label = document.createElement("span"); label.className = "distribution-label";
      label.append(document.createTextNode(`${item.id} · ${item.name}`));
      const value = document.createElement("span"); value.className = "distribution-count"; value.textContent = item.count.toLocaleString();
      const track = document.createElement("span"); track.className = "distribution-track";
      const bar = document.createElement("span"); bar.className = "distribution-bar";
      bar.style.width = `${Math.max(2, item.count / max * 100)}%`;
      track.append(bar); row.append(label, track, value); list.append(row);
    });
    group.append(heading, list); distribution.append(group);
  });
  const distNote = document.createElement("p"); distNote.className = "distribution-note";
  distNote.textContent = `${content.distribution.total.toLocaleString()} motion streams in total. Paired-interaction counts include one stream per player.`;
  distribution.append(distNote);
  byId("control-intro").textContent = content.control.intro;
  byId("control-pipeline").append(figure(content.control.pipeline));

  const retargetGallery = content.control.retargetGallery;
  byId("retarget-gallery-title").textContent = retargetGallery.title;
  byId("retarget-gallery-description").textContent = retargetGallery.description;
  const skillGroups = byId("retarget-skill-groups");
  const skillButtons = new Map();
  ["Forehand", "Backhand", "Paired interaction"].forEach(side => {
    const group = document.createElement("section");
    group.className = "skill-group";
    const heading = document.createElement("h4");
    heading.textContent = side;
    const list = document.createElement("div");
    list.className = "skill-chips";
    list.setAttribute("aria-label", `${side} skills`);
    retargetGallery.skills.filter(skill => skill.side === side).forEach(skill => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "skill-chip";
      button.setAttribute("aria-pressed", "false");
      button.setAttribute("aria-label", `Skill ${skill.id}: ${skill.name}`);
      const id = document.createElement("span");
      id.className = "skill-chip-id";
      id.textContent = String(skill.id);
      const name = document.createElement("span");
      name.className = "skill-chip-name";
      name.textContent = skill.side === "Paired interaction" ? skill.name : skill.name.replace(/^Forehand |^Backhand /, "");
      button.append(id, name);
      button.addEventListener("click", () => showRetargetSkill(skill));
      list.append(button);
      skillButtons.set(skill.id, button);
    });
    group.append(heading, list);
    skillGroups.append(group);
  });

  function showRetargetSkill(skill) {
    byId("retarget-selected-id").textContent = `SKILL ${skill.id}`;
    byId("retarget-selected-name").textContent = skill.name;
    byId("retarget-selected-side").textContent = skill.side;
    skillButtons.forEach((button, id) => button.setAttribute("aria-pressed", String(id === skill.id)));
    const animation = byId("retarget-animation");
    const image = byId("retarget-demo-gif");
    const code = String(skill.id).padStart(2, "0");
    animation.classList.toggle("is-paired", skill.kind === "paired");
    image.width = skill.kind === "paired" ? 800 : 640;
    image.height = skill.kind === "paired" ? 450 : 780;
    image.alt = skill.kind === "paired"
      ? `Synchronized two-player ${skill.name.toLowerCase()} motion preview`
      : `${skill.name} retargeted motion preview`;
    image.removeAttribute("src");
    requestAnimationFrame(() => { image.src = `assets/retarget/skill-${code}.gif`; });
    byId("retarget-demo-caption").textContent = skill.kind === "paired"
      ? "Two matching characters retargeted from synchronized RallyTT motion capture, preserving the recorded player positions, orientations, and timing."
      : "Looping retargeted character motion.";
  }
  showRetargetSkill(retargetGallery.skills[0]);

  content.control.singleSkillDemos.forEach(item => byId("single-skill-demos").append(demo(item)));
  byId("multi-skill-demo").append(demo(content.control.multiSkillDemo));
  byId("interaction-description").textContent = content.interaction.description;
  // byId("interaction-pipeline").append(figure(content.interaction.pipeline));
  byId("rally-demo").append(demo(content.interaction.rallyDemo));
  byId("bibtex").textContent = content.bibtex;
  byId("copy-citation").addEventListener("click", async () => {
    const button = byId("copy-citation");
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(content.bibtex);
      button.textContent = "Copied";
      byId("copy-status").textContent = "Citation copied to clipboard.";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange(); range.selectNodeContents(byId("bibtex"));
      selection.removeAllRanges(); selection.addRange(range);
      button.textContent = "Citation selected";
      byId("copy-status").textContent = "Press Control+C or Command+C to copy the selected citation.";
    }
    setTimeout(() => { button.textContent = "Copy citation"; }, 2500);
  });
})();
