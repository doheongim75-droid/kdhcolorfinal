/* =========================================================
   앨범 정보 페이지
   주소 예: detail.html?year=2026&cat=roty
   cat: aoty(앨범) / roty(레코드) / soty(노래) / bna(신인)
   ========================================================= */

(function () {
  const $ = (s) => document.querySelector(s);
  const keys = CATEGORIES.map((c) => c.key);

  // 모든 수상작을 한 줄로 이어서 이전/다음 이동에 사용
  const all = [];
  WINNERS.forEach((w) => keys.forEach((k) => all.push({ year: w.year, cat: k })));

  const params = new URLSearchParams(location.search);
  let year = +params.get("year") || WINNERS[WINNERS.length - 1].year;
  let cat = keys.includes(params.get("cat")) ? params.get("cat") : "aoty";
  if (!WINNERS.some((w) => w.year === year)) year = WINNERS[WINNERS.length - 1].year;

  $(".ic-back").innerHTML = ICON.left;
  $("#d-prev").innerHTML = ICON.left;
  $("#d-next").innerHTML = ICON.right;

  function ordinal(n) {
    const s = ["th", "st", "nd", "rd"], v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  }

  function coverSrc(item, key, forDetail) {
    if (forDetail && item.album && item.album.cover) return `images/covers/${item.album.cover}.jpg`;
    const folder = key === "bna" && !forDetail ? "artists" : "covers";
    if (key === "bna" && forDetail && !item.album) return `images/artists/${slugify(item.title)}.jpg`;
    return `images/${folder}/${slugify(item.title)}.jpg`;
  }

  function render() {
    const w = WINNERS.find((x) => x.year === year);
    const c = CATEGORIES.find((x) => x.key === cat);
    const item = w[cat];
    const a = item.album;

    document.title = `${a ? a.title : item.title} · AWARD NOTE`;
    $("#crumb-year").textContent = `${year} 수상작`;
    $("#crumb-year").href = `winners.html#${year}`;
    $("#back-link").href = `winners.html#${year}`;

    $("#detail-cover").innerHTML = coverHTML(coverSrc(item, cat, true), a ? a.title : item.title, "cover-lg");
    $("#d-edition").textContent = `The ${ordinal(w.edition)} Grammy Awards`;
    $("#d-award").textContent = `${c.en} · ${c.ko} 수상`;
    $("#d-title").textContent = a ? a.title : item.title;
    $("#d-artist").textContent = a ? a.artist : item.artist;

    const note = $("#d-note");
    if (a && a.wonLabel) {
      note.innerHTML = `수상곡 <span class="gold">${a.wonLabel}</span> ${a.note || ""}`;
    } else if (a) {
      note.textContent = a.note || "";
    } else {
      note.textContent = `${w.date} 제${w.edition}회 그래미 어워드 ${c.ko} 수상`;
    }

    const facts = $("#d-facts");
    const tracksWrap = $("#d-tracks-wrap");
    if (a) {
      facts.hidden = false;
      tracksWrap.hidden = false;
      facts.innerHTML = [
        ["Release", a.release], ["Label", a.label], ["Tracks", a.tracks.length + "곡"], ["Length", a.length],
      ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");

      const list = $("#d-tracks");
      list.style.setProperty("--rows", Math.ceil(a.tracks.length / 2));
      list.innerHTML = a.tracks.map(([t, feat, len], i) => {
        const won = a.won === i + 1;
        return `<li class="${won ? "is-won" : ""}">
            <span class="t-no">${String(i + 1).padStart(2, "0")}</span>
            <span class="t-title">${t}${feat ? `<small>feat. ${feat}</small>` : ""}</span>
            <span class="t-len">${len}</span>
          </li>`;
      }).join("");
    } else {
      facts.hidden = true;
      tracksWrap.hidden = false;
      $("#d-tracks").style.removeProperty("--rows");
      $("#d-tracks").innerHTML = `<li class="t-empty">이 수상작의 앨범 정보는 준비 중이에요.</li>`;
    }

    // 같은 해 수상작 4개
    $("#siblings").innerHTML = CATEGORIES.map((k) => {
      const it = w[k.key];
      const on = k.key === cat;
      return `<li><a href="detail.html?year=${year}&cat=${k.key}" data-cat="${k.key}" class="sibling${on ? " is-active" : ""}" ${on ? 'aria-current="page"' : ""}>
          ${coverHTML(coverSrc(it, k.key, false), it.title, "cover-xs")}
          <span><small>${k.ko}</small><strong>${it.title}</strong></span>
        </a></li>`;
    }).join("");

    const idx = all.findIndex((x) => x.year === year && x.cat === cat);
    $("#d-prev").disabled = idx <= 0;
    $("#d-next").disabled = idx >= all.length - 1;

    const stage = $("#detail-stage");
    stage.classList.remove("swap");
    void stage.offsetWidth;
    stage.classList.add("swap");

    history.replaceState(null, "", `detail.html?year=${year}&cat=${cat}`);
  }

  function go(d) {
    const idx = all.findIndex((x) => x.year === year && x.cat === cat) + d;
    if (!all[idx]) return;
    year = all[idx].year;
    cat = all[idx].cat;
    render();
  }

  $("#siblings").addEventListener("click", (e) => {
    const a = e.target.closest(".sibling");
    if (!a) return;
    e.preventDefault();
    cat = a.dataset.cat;
    render();
  });
  $("#d-prev").addEventListener("click", () => go(-1));
  $("#d-next").addEventListener("click", () => go(1));
  document.addEventListener("keydown", (e) => {
    if (e.target.matches("input")) return;
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  });

  render();
})();
