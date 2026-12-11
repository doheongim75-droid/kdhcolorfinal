/* =========================================================
   역대 수상자 페이지
   주소 끝에 #2024 처럼 연도를 붙이면 그 해가 바로 열립니다.
   ========================================================= */

(function () {
  const years = WINNERS.map((w) => w.year);
  const $ = (s) => document.querySelector(s);
  let current = years[years.length - 1];

  function renderTimeline() {
    const wrap = $("#timeline");
    let html = "";
    WINNERS.forEach((w, i) => {
      const prev = WINNERS[i - 1];
      if (prev && w.year - prev.year > 1) {
        html += `<li class="tl-gap" aria-hidden="true"><span></span><span></span><span></span></li>`;
      }
      html += `<li><button type="button" class="tl-year" data-year="${w.year}">
          <span class="tl-dot"></span><span class="tl-label">${w.year}</span>
        </button></li>`;
    });
    wrap.innerHTML = html;
    wrap.addEventListener("click", (e) => {
      const b = e.target.closest(".tl-year");
      if (b) show(+b.dataset.year);
    });
  }

  function show(year, highlight) {
    const w = WINNERS.find((x) => x.year === year);
    if (!w) return;
    current = year;
    const idx = years.indexOf(year);

    $("#edition-en").textContent = `The ${ordinal(w.edition)} Grammy Awards`;
    $("#year").textContent = w.year;
    $("#edition-ko").textContent = `제${w.edition}회 그래미 어워드`;
    $("#meta").textContent = `${w.date} · ${w.venue}`;

    const prev = years[idx - 1];
    const next = years[idx + 1];
    const pb = $("#prev");
    const nb = $("#next");
    pb.disabled = !prev;
    nb.disabled = !next;
    pb.querySelector("span").textContent = prev || "";
    nb.querySelector("span").textContent = next || "";

    const q = (highlight || "").toLowerCase();
    $("#winner-list").innerHTML = CATEGORIES.map((c) => {
      const item = w[c.key];
      const folder = c.key === "bna" ? "artists" : "covers";
      const img = `images/${folder}/${slugify(item.title)}.jpg`;
      const hit = q && (item.title + " " + item.artist).toLowerCase().includes(q);
      const sub = c.key === "bna" && item.artist === item.title ? "" : item.artist;
      return `<li class="winner${hit ? " is-hit" : ""}">
          ${coverHTML(img, item.title)}
          <div class="w-cat"><small>${c.en}</small><strong>${c.ko}</strong></div>
          <div class="w-main"><h3>${item.title}</h3>${sub ? `<p>${sub}</p>` : ""}</div>
          <a class="circle-btn" href="detail.html?year=${w.year}&cat=${c.key}" aria-label="${item.title} 앨범 정보 보기">${ICON.arrow}</a>
        </li>`;
    }).join("");

    document.querySelectorAll(".tl-year").forEach((b) => {
      const on = +b.dataset.year === year;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-current", on ? "true" : "false");
      // 모바일에서 타임라인이 가로로 스크롤될 때 선택한 연도를 가운데로
      if (on) {
        const ul = $("#timeline");
        if (ul.scrollWidth > ul.clientWidth) {
          ul.scrollTo({ left: b.parentElement.offsetLeft - ul.clientWidth / 2 + b.offsetWidth / 2, behavior: "smooth" });
        }
      }
    });

    // 바뀔 때 부드럽게 나타나기
    const stage = $("#stage");
    stage.classList.remove("swap");
    void stage.offsetWidth;
    stage.classList.add("swap");

    history.replaceState(null, "", location.pathname + location.search + "#" + year);
  }

  function ordinal(n) {
    const s = ["th", "st", "nd", "rd"], v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  }

  function step(d) {
    const i = years.indexOf(current) + d;
    if (years[i]) show(years[i]);
  }

  /* 상단 검색창에서 넘어온 검색어 처리 */
  function fromSearch() {
    const q = new URLSearchParams(location.search).get("q");
    if (!q) return false;
    const input = document.querySelector(".search input");
    if (input) input.value = q;
    const t = q.trim().toLowerCase();
    const found = [...WINNERS].reverse().find((w) =>
      String(w.year) === t ||
      CATEGORIES.some((c) => (w[c.key].title + " " + w[c.key].artist).toLowerCase().includes(t))
    );
    if (found) {
      show(found.year, String(found.year) === t ? "" : t);
    } else {
      show(current);
      toast(`'${q}' 검색 결과가 없어요.`);
    }
    return true;
  }

  renderTimeline();
  $("#prev").addEventListener("click", () => step(-1));
  $("#next").addEventListener("click", () => step(1));
  document.addEventListener("keydown", (e) => {
    if (e.target.matches("input")) return;
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  window.addEventListener("hashchange", () => {
    const y = +location.hash.slice(1);
    if (y && y !== current) show(y);
  });

  if (!fromSearch()) {
    const y = +location.hash.slice(1);
    show(years.includes(y) ? y : current);
  }
})();
