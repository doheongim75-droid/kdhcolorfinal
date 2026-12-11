/* =========================================================
   올해의 후보 페이지
   ★ 버튼으로 부문마다 한 명씩 수상자를 예측할 수 있고,
   예측은 이 브라우저에 저장됩니다.
   ========================================================= */

(function () {
  const $ = (s) => document.querySelector(s);
  const KEY = "awardnote-picks-69";
  let picks = {};
  try { picks = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { picks = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(picks)); } catch (e) {} };

  let tab = "aoty";

  function renderTabs() {
    $("#tabs").innerHTML = CATEGORIES.map((c) =>
      `<button type="button" role="tab" class="tab" data-key="${c.key}">${c.ko}</button>`
    ).join("");
    $("#tabs").addEventListener("click", (e) => {
      const b = e.target.closest(".tab");
      if (b) show(b.dataset.key);
    });
  }

  function show(key) {
    tab = key;
    const cat = CATEGORIES.find((c) => c.key === key);
    document.querySelectorAll(".tab").forEach((b) => {
      const on = b.dataset.key === key;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on);
    });
    $("#cat-en").textContent = cat.en;
    $("#hint-cat").textContent = cat.ko + " 수상자";

    const folder = key === "bna" ? "artists" : "covers";
    $("#nominee-list").innerHTML = NOMINEES[key].map((n, i) => {
      const num = String(i + 1).padStart(2, "0");
      const picked = picks[key] === i;
      return `<li class="nominee${picked ? " is-picked" : ""}">
          <span class="n-num">${num}</span>
          ${coverHTML(`images/${folder}/${slugify(n.title)}.jpg`, n.title)}
          <div class="n-main"><h3>${n.title}</h3>${n.artist ? `<p>${n.artist}</p>` : ""}</div>
          <button type="button" class="circle-btn star" data-i="${i}" aria-pressed="${picked}"
            aria-label="${n.title} 수상 예측">${ICON.star}</button>
        </li>`;
    }).join("");

    const stage = $("#nominee-stage");
    stage.classList.remove("swap");
    void stage.offsetWidth;
    stage.classList.add("swap");
  }

  $("#nominee-list").addEventListener("click", (e) => {
    const b = e.target.closest(".star");
    if (!b) return;
    const i = +b.dataset.i;
    if (picks[tab] === i) {
      delete picks[tab];
    } else {
      picks[tab] = i;
      toast(`'${NOMINEES[tab][i].title}'을(를) 수상자로 예측했어요.`);
    }
    save();
    show(tab);
  });

  $("#reset").addEventListener("click", () => {
    delete picks[tab];
    save();
    show(tab);
    toast("이 부문의 예측을 초기화했어요.");
  });

  /* ROAD TO 69TH: 오늘 날짜 기준으로 진행 상태 표시 */
  function renderRoad() {
    const today = new Date();
    const d = (s, end) => new Date(s + (end ? "T23:59:59" : "T00:00:00"));
    let progress = 0;
    $("#road-list").innerHTML = ROAD.map((r, i) => {
      const done = today > d(r.end, true);
      const now = today >= d(r.start) && !done;
      if (done || now) progress = i;
      const state = done ? "is-done" : now ? "is-now" : "";
      return `<li class="${state}">
          <span class="r-dot"></span>
          <strong>${r.label}${now ? '<em>진행중</em>' : ""}</strong>
          <small>${r.date}</small>
        </li>`;
    }).join("");
    $("#road-fill").style.width = (progress / ROAD.length) * 100 + "%";
  }

  renderTabs();
  show(tab);
  renderRoad();
})();
