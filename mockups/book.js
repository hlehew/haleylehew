/*
  Shared by all three mockups: the book's content, the table of contents,
  page turning, and the "line boil" that makes drawn lines wiggle.
  Each mockup supplies its own art and CSS.
*/
(function () {
  const INTRO = `
    <p class="kicker">Title page</p>
    <h1>Hi, I'm Haley!</h1>
    <p>I'm an educator and researcher. Currently, I research K-12 computer science
    education at Harvard's <a href="https://creativecomputing.gse.harvard.edu/">Creative Computing Lab</a>.
    I'm also a teaching fellow for a course about constructionism called
    <a href="https://kbrennan.scholars.harvard.edu/courses#t550">Designing for Learning by Creating</a>.</p>
    <p class="hint">Pick a chapter to turn the page.</p>`;

  const SECTIONS = [
    {
      id: "projects", title: "Projects", pg: 3, color: "var(--c1)",
      html: `
        <article class="entry">
          <p class="meta">Summer 2026 <span class="status">done</span></p>
          <h3>AI-Assisted Coding Workshop</h3>
          <p>Three sessions where high school students and teachers explored creativity and
          building through AI-assisted coding.</p>
          <p class="role">Summer Fellow, City of Boston Office of Emerging Technology</p>
        </article>
        <article class="entry">
          <p class="meta">Ongoing <span class="status">building</span></p>
          <h3>Workshop Curriculum Website</h3>
          <p>Curriculum materials from the workshop, to be released under a Creative Commons license.</p>
        </article>
        <article class="entry">
          <p class="meta">Fall 2026 <span class="status">teaching</span></p>
          <h3>T550: Designing for Learning by Creating</h3>
          <p class="role">Teaching Fellow, Harvard Graduate School of Education</p>
        </article>`
    },
    {
      id: "research", title: "Research", pg: 11, color: "var(--c2)",
      html: `
        <p>Questions I keep coming back to:</p>
        <ol class="questions">
          <li>When AI can write the code, what do learners still need to understand?</li>
          <li>Is "vibe coding" the same thing as AI-assisted coding?</li>
          <li>How do metacognition and self-regulation show up in computational thinking?</li>
          <li>What does responsible AI look like in a programming classroom?</li>
        </ol>
        <article class="entry">
          <p class="meta">SIGCSE TS 2027 <span class="status">accepted</span></p>
          <h3>Tinkering Together: Reflections on a High School AI-Assisted Coding Workshop</h3>
          <p>Lehew, H., Habib, A., Berger, M., Ohiomoba, O., Evans, M.L., and Brennan, K. Poster and extended abstract.</p>
        </article>
        <article class="entry">
          <p class="meta">Earlier research</p>
          <p class="ref">Mele, A., … Lehew, H., … Teter, K. (2026). Protein disulfide isomerase dissolves and detoxifies oligomeric assemblies of amyloid beta peptide. <em>FEBS Lett.</em> <a href="https://doi.org/10.1002/1873-3468.70311">doi</a></p>
          <p class="ref">Kocher MR, … Lehew H, … Burt JR. (2021). Normative Values of Pediatric Thoracic Aortic Diameters Indexed to Body Surface Area Using Computed Tomography. <em>J Thorac Imaging.</em> <a href="https://doi.org/10.1097/rti.0000000000000623">doi</a></p>
        </article>`
    },
    {
      id: "writings", title: "Writings", pg: 24, color: "var(--c3)",
      html: `
        <article class="entry">
          <p class="meta">Paper <span class="status">in prep</span></p>
          <h3>Generative AI in K-12 Computer Science Education: A Conceptual Review</h3>
        </article>
        <article class="entry">
          <p class="meta">Paper <span class="status">in progress</span></p>
          <h3>Ethical, Social, and Expressive Implications of AI in Programming Education</h3>
          <p>Four pillars: integrity and authorship, offloading and deskilling, equity, and expression.</p>
        </article>
        <p class="note">Articles go here: titles + links needed.</p>`
    },
    {
      id: "tools", title: "Tools", pg: 37, color: "var(--c4)",
      html: `
        <p>This chapter is still blank.</p>
        <p class="note">To decide: tools I've made? Tools I teach with? Both?</p>`
    },
    {
      id: "connect", title: "Connect", pg: 42, color: "var(--c5)",
      html: `
        <p class="big">Let's build something together.</p>
        <ul class="links">
          <li><a href="mailto:haley.lehew@gmail.com">haley.lehew@gmail.com</a></li>
          <li><a href="https://www.linkedin.com/in/haleylehew/">LinkedIn</a></li>
        </ul>`
    }
  ];

  const book = document.getElementById("book");
  const toc = document.getElementById("toc");
  const page = document.getElementById("page");
  const tabs = document.getElementById("tabs");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const narrow = () => matchMedia("(max-width: 760px)").matches;
  const roman = ["I", "II", "III", "IV", "V", "VI"];
  const num = (i) => (book.dataset.numerals === "roman" ? roman[i] : String(i + 1));

  toc.innerHTML =
    SECTIONS.map((s, i) => `
      <li style="--chapter:${s.color}"><a href="#${s.id}" data-id="${s.id}">
        <span class="num">${num(i)}</span><span class="t">${s.title}</span>
        <span class="dots" aria-hidden="true"></span><span class="pg">${s.pg}</span>
      </a></li>`).join("") +
    `<li class="toc-later" aria-hidden="true"><span class="num">${num(5)}</span>
      <span class="t">something artsy</span><span class="dots"></span><span class="pg">soon</span></li>`;

  if (tabs) {
    tabs.innerHTML = SECTIONS.map((s) =>
      `<a class="tab" href="#${s.id}" data-id="${s.id}" style="--chapter:${s.color}">${s.title}</a>`
    ).join("") + `<span class="tab tab--later" aria-hidden="true">?</span>`;
  }

  const order = (id) => SECTIONS.findIndex((s) => s.id === id);
  let current;

  function render(id) {
    const i = order(id);
    const s = SECTIONS[i];
    page.innerHTML = `<a class="back" href="#">← Contents</a>` + (s
      ? `<p class="kicker">Chapter ${num(i)} · p. ${s.pg}</p><h2>${s.title}</h2>${s.html}`
      : INTRO);
    page.scrollTop = 0;
    document.body.style.setProperty("--chapter", s ? s.color : "var(--c0, currentColor)");
    book.dataset.view = s ? "page" : "toc";
    document.body.dataset.section = s ? s.id : "intro";
    document.querySelectorAll("[data-id]").forEach((a) => {
      if (a.dataset.id === id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function go(id, animate) {
    if (id === current) return;
    const forward = order(id) > order(current);
    current = id;
    if (!animate || reduce || narrow()) { render(id); return; }
    book.classList.remove("turning", "turning-back");
    void book.offsetWidth;
    book.classList.add(forward ? "turning" : "turning-back");
    setTimeout(() => render(id), 330);
    setTimeout(() => book.classList.remove("turning", "turning-back"), 720);
  }

  const fromHash = () => {
    const id = location.hash.slice(1);
    return order(id) >= 0 ? id : null;
  };
  window.addEventListener("hashchange", () => go(fromHash(), true));
  go(fromHash(), false);

  // Line boil: cycle the noise seed so outlines shimmer like hand-drawn animation.
  const boilers = [...document.querySelectorAll("[data-boil]")];
  if (boilers.length && !reduce) {
    const seeds = [2, 9, 17];
    let k = 0;
    setInterval(() => {
      k = (k + 1) % seeds.length;
      boilers.forEach((b) => b.setAttribute("seed", seeds[k]));
    }, 170);
  }
})();
