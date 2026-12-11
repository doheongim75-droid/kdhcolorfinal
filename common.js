/* =========================================================
   AWARD NOTE — 모든 페이지 공통 (헤더, 메뉴, 알림, 이미지)
   ========================================================= */

const NAV = [
  { label: "시상식", key: "ceremony", items: [["올해의 후보", "nominees.html"], ["시상식 일정", "nominees.html#road"]] },
  { label: "수상자", key: "winners", items: [["역대 수상자", "winners.html"], ["최근 시상식", "winners.html#2026"]] },
  { label: "아티스트", key: "artists", items: [["아티스트 찾기", null], ["최다 수상자", null]] },
  { label: "역사", key: "history", items: [["그래미의 시작", null], ["명장면", null]] },
  { label: "뉴스", key: "news", href: null },
];

const ICON = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3.2"/><path d="M6.2 18.4c1.4-2 3.4-3 5.8-3s4.4 1 5.8 3"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m6 9 6 6 6-6"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="m15 6-6 6 6 6"/></svg>',
  right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="m9 6 6 6-6 6"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>',
  note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 8.5v7l6-3.5z"/></svg>',
};

function buildHeader() {
  const el = document.getElementById("site-header");
  if (!el) return;
  const active = document.body.dataset.nav || "";

  const navHTML = NAV.map((n) => {
    const cls = n.key === active ? " is-active" : "";
    if (!n.items) {
      return `<li class="nav-item${cls}"><a href="${n.href || "#"}" ${n.href ? "" : 'data-soon'}>${n.label}</a></li>`;
    }
    const sub = n.items
      .map(([t, h]) => `<li><a href="${h || "#"}" ${h ? "" : "data-soon"}>${t}</a></li>`)
      .join("");
    return `<li class="nav-item has-sub${cls}">
        <button type="button" class="nav-btn" aria-expanded="false">${n.label}<i>${ICON.chevron}</i></button>
        <ul class="sub">${sub}</ul>
      </li>`;
  }).join("");

  el.innerHTML = `
    <div class="header-top">
      <a class="logo" href="index.html" aria-label="AWARD NOTE 홈">
        <span class="logo-mark"><span></span></span>
        <span class="logo-text">AWARD NOTE</span>
      </a>
      <form class="search" action="winners.html" method="get" role="search">
        <i>${ICON.search}</i>
        <input type="search" name="q" placeholder="아티스트, 앨범, 연도 검색" aria-label="검색" autocomplete="off">
      </form>
      <div class="util">
        <button type="button" class="util-btn" data-soon="다른 언어는 준비 중이에요.">${ICON.globe}<span>KR</span></button>
        <span class="util-sep"></span>
        <button type="button" class="util-btn" data-soon="로그인 기능은 준비 중이에요.">${ICON.user}<span>로그인</span></button>
      </div>
    </div>
    <nav class="gnb" aria-label="주 메뉴"><ul>${navHTML}</ul></nav>`;

  // 드롭다운: 마우스 오버 + 클릭(모바일) 모두 지원
  el.querySelectorAll(".has-sub").forEach((li) => {
    const btn = li.querySelector(".nav-btn");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = !li.classList.contains("open");
      el.querySelectorAll(".has-sub.open").forEach((o) => {
        o.classList.remove("open");
        o.querySelector(".nav-btn").setAttribute("aria-expanded", "false");
      });
      if (open) {
        li.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
  document.addEventListener("click", () =>
    el.querySelectorAll(".has-sub.open").forEach((o) => o.classList.remove("open"))
  );
}

/* 준비 중인 메뉴/버튼 안내 */
function toast(msg) {
  let t = document.querySelector(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast";
    t.setAttribute("role", "status");
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2400);
}

document.addEventListener("click", (e) => {
  const soon = e.target.closest("[data-soon]");
  if (!soon) return;
  e.preventDefault();
  toast(soon.dataset.soon || "이 페이지는 준비 중이에요.");
});

/* 이미지 파일 이름 만들기: "The Art of Loving" → the-art-of-loving */
function slugify(s) {
  return s
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/* 앨범 커버: 이미지가 없으면 이름 첫 글자로 된 색상 타일을 보여줌 */
function coverHTML(src, label, cls = "") {
  let h = 0;
  for (const c of label) h = (h * 31 + c.charCodeAt(0)) % 360;
  const initials = label.replace(/[^A-Za-z0-9가-힣 ]/g, "").split(/\s+/).filter(Boolean)
    .slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "♪";
  return `<div class="cover ${cls}" style="--h:${h}">
      <span class="cover-fallback">${initials}</span>
      <img src="${src}" alt="" loading="lazy" onerror="this.remove()">
    </div>`;
}

/* 배경 음악 버튼: bgm.mp3 파일이 있으면 재생 */
function buildMusicButton() {
  const btn = document.createElement("button");
  btn.className = "music-btn";
  btn.type = "button";
  btn.setAttribute("aria-label", "배경 음악 켜기/끄기");
  btn.innerHTML = `${ICON.note}<span class="eq"><i></i><i></i><i></i></span>`;
  document.body.appendChild(btn);

  const audio = new Audio();
  audio.preload = "none";
  audio.src = "bgm.mp3";
  audio.loop = true;
  audio.volume = 0.5;

  btn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().then(() => btn.classList.add("playing"))
        .catch(() => toast("bgm.mp3 파일을 넣으면 음악이 재생돼요."));
    } else {
      audio.pause();
      btn.classList.remove("playing");
    }
  });
}

buildHeader();
buildMusicButton();
