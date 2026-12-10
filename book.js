/*
  The book: content for every chapter, the chapter tabs, page turning,
  and the "line boil" that makes drawn lines wiggle.

  The opening spread is the title page (left) and table of contents (right).
  Each chapter fills both pages: `left` and `right` below.
*/
(function () {
  const INTRO = `
    <h1>Hi, I'm Haley!</h1>
    <p class="bio">I'm an educator and researcher. Currently, I research K-12 computer science
    education at Harvard's <a href="https://creativecomputing.gse.harvard.edu/" target="_blank" rel="noopener">Creative Computing Lab</a>.
    I'm also a teaching fellow for a course about constructionism called
    <a href="https://kbrennan.scholars.harvard.edu/courses#t550" target="_blank" rel="noopener">Designing for Learning by Creating</a>.</p>
    <p class="hint">Pick a chapter →</p>`;

  // Chapter contents are placeholders for now.
  const SOON = { left: `<p class="big">coming soon!</p>`, right: `` };
  const SECTIONS = [
    { id: "projects", title: "Projects", pg: 3, ...SOON },
    {
      id: "research", title: "Research", pg: 11,
      left: `
        <article class="paper">
          <p class="tags"><span class="tag">CS education</span><span class="tag tag--hot">first author!</span></p>
          <h3>Tinkering Together: Reflections on a High School AI-Assisted Coding Workshop</h3>
          <p class="cite"><span class="me">Lehew, H.</span>, Habib, A., Berger, M., Ohiomoba, O., Evans, M.L., and Brennan, K. (2027).
          ACM Technical Symposium on Computer Science Education (SIGCSE TS 2027). Accepted poster; extended abstract in conference proceedings.</p>
        </article>`,
      right: `
        <article class="paper">
          <p class="tags"><span class="tag">molecular bio</span></p>
          <h3><a href="https://doi.org/10.1002/1873-3468.70311" target="_blank" rel="noopener">Protein disulfide isomerase dissolves and detoxifies oligomeric assemblies of amyloid beta peptide</a></h3>
          <p class="cite">Mele, A., Serrano, A., Zabala-Rodriguez, M.C., Evangelista, B.A., <span class="me">Lehew, H.</span>, Kovacevic, J.,
          Taylor, M., Tatulian, S.A. and Teter, K. (2026). <em>FEBS Lett.</em></p>
        </article>
        <article class="paper">
          <p class="tags"><span class="tag">clinical</span></p>
          <h3><a href="https://doi.org/10.1097/rti.0000000000000623" target="_blank" rel="noopener">Normative Values of Pediatric Thoracic Aortic Diameters Indexed to Body Surface Area Using Computed Tomography</a></h3>
          <p class="cite">Kocher MR, Waltz J, Collins H, Schoepf UJ, Tran T, Guruvadoo K, <span class="me">Lehew H</span>, Kabakus IM,
          Akkaya S, McBee MP, Gregg D, Zahergivar A, Burt JR. (2021). <em>J Thorac Imaging.</em></p>
        </article>`
    },
    { id: "writings", title: "Writings", pg: 24, ...SOON },
    { id: "teaching", title: "Teaching", pg: 37, ...SOON },
    {
      id: "connect", title: "Connect", pg: 42,
      left: `<p class="big">Let's build something together.</p>`,
      right: `
        <ul class="links">
          <li>
            <svg class="icon icon--mail" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="M3.5 6.5 L12 13 L20.5 6.5" /></svg>
            <a href="mailto:haley.lehew@gmail.com">Email</a>
          </li>
          <li>
            <svg class="icon icon--linkedin" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="4" /><circle class="cut" cx="7" cy="7" r="1.8" /><rect class="cut" x="5.4" y="10" width="3.2" height="8.6" /><path class="cut" d="M11 10h3v1.4c.6-1 1.8-1.7 3.2-1.7 2.4 0 3.3 1.5 3.3 4v4.9h-3.2v-4.4c0-1.1-.3-1.9-1.4-1.9s-1.7.8-1.7 1.9v4.4H11z" /></svg>
            <a href="https://www.linkedin.com/in/haleylehew/" target="_blank" rel="noopener">LinkedIn</a>
          </li>
          <li>
            <svg class="icon icon--orcid" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" /><circle class="cut" cx="7.6" cy="6.9" r="1.15" /><rect class="cut" x="6.8" y="9.2" width="1.6" height="8.2" /><path class="cut-line" d="M11.4 10 h2.3 c2.3 0 3.6 1.4 3.6 3.3 s-1.3 3.3 -3.6 3.3 h-2.3 z" /></svg>
            <a href="https://orcid.org/0009-0007-1709-8584" target="_blank" rel="noopener">ORCID</a>
          </li>
        </ul>`
    }
  ];

  const book = document.getElementById("book");
  const left = document.getElementById("left");
  const right = document.getElementById("right");
  const tabs = document.getElementById("tabs");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const narrow = () => matchMedia("(max-width: 760px)").matches;

  const TOC = `
    <h2 class="toc-title">Contents
      <svg viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true"><path d="M2 10 C 40 2, 90 14, 130 6 S 190 8, 198 4" /></svg>
    </h2>
    <ol class="toc">
      ${SECTIONS.map((s, i) => `
        <li><a href="#${s.id}" data-id="${s.id}">
          <span class="num">${i + 1}</span><span class="t">${s.title}</span>
          <span class="dots" aria-hidden="true"></span>
        </a></li>`).join("")}
    </ol>`;

  tabs.innerHTML =
    `<a class="tab tab--home" href="#" data-id="">Contents</a>` +
    SECTIONS.map((s) => `<a class="tab" href="#${s.id}" data-id="${s.id}">${s.title}</a>`).join("");

  // Home spread: just the tips of the tabs peek out from the right edge.
  document.getElementById("nubs").innerHTML =
    SECTIONS.map((s) => `<a class="nub" href="#${s.id}">${s.title}</a>`).join("");

  const order = (id) => SECTIONS.findIndex((s) => s.id === id);
  const ART = "art"; // the closed book, showing the back cover
  const backCover = document.getElementById("back");
  let current;

  function render(id) {
    const i = order(id);
    const s = SECTIONS[i];
    if (s) {
      left.innerHTML = `<a class="back" href="#">← Contents</a>
        <p class="kicker">Chapter ${i + 1}</p><h2>${s.title}</h2>${s.left}`;
      right.innerHTML = s.right;
    } else {
      left.innerHTML = INTRO;
      right.innerHTML = TOC;
    }
    left.scrollTop = right.scrollTop = 0;
    const art = id === ART;
    book.dataset.view = s ? "chapter" : "home";
    document.body.dataset.view = art ? "back" : book.dataset.view;
    backCover.setAttribute("aria-hidden", String(!art));
    book.inert = art;
    document.querySelectorAll("[data-id]").forEach((a) => {
      if (a.dataset.id === (id || "")) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    document.title = art ? "Art & crochet · Haley Lehew" : s ? `${s.title} · Haley Lehew` : "Haley Lehew";
  }

  function go(id, animate) {
    if (id === current) return;
    const forward = order(id) > order(current);
    const closingOrOpening = id === ART || current === ART;
    current = id;
    if (!animate || reduce || narrow() || closingOrOpening) { render(id); if (animate && narrow()) window.scrollTo(0, 0); return; }
    book.classList.remove("turning", "turning-back");
    void book.offsetWidth;
    book.classList.add(forward ? "turning" : "turning-back");
    setTimeout(() => render(id), 330);
    setTimeout(() => book.classList.remove("turning", "turning-back"), 720);
  }

  const fromHash = () => {
    const id = location.hash.slice(1);
    return id === ART || order(id) >= 0 ? id : null;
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
