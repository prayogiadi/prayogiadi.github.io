'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const works = WORKS.filter(w => DRAFT || !w.pending);

/* sidebar */
$("[data-sidebar-btn]").addEventListener("click", e => {
  const open = $("[data-sidebar]").classList.toggle("active");
  e.currentTarget.setAttribute("aria-expanded", open);
});

/* cards */
const poster = w => w.file || w.p ? `./assets/images/poster/${w.file || w.p}.jpg` : `https://i.ytimg.com/vi/${w.yt}/hqdefault.jpg`;
function card(w) {
  const li = document.createElement("li");
  li.className = "project-item active"; li.dataset.category = w.k;
  li.innerHTML = `<button class="project-btn" type="button">
    <figure class="project-img${w.v ? " vertical" : ""}">
      <div class="project-item-icon-box"><ion-icon name="play"></ion-icon></div>
      <img alt="" loading="lazy">${w.v ? '<img class="fg" alt="" loading="lazy">' : ""}
      ${w.pending ? '<span class="draft-badge">Draft: needs OK</span>' : ""}
    </figure><h3 class="project-title"></h3><p class="project-category"></p></button>`;
  li.querySelectorAll("img").forEach(i => i.src = poster(w));
  li.querySelector("h3").textContent = w.t;
  li.querySelector("p").textContent = `${w.r} · ${w.c} · ${w.y}`;
  li.querySelector("button").addEventListener("click", () => openWork(w));
  return li;
}
works.forEach(w => $("[data-project-list]").append(card(w)));
works.filter(w => w.f).forEach(w => $("[data-featured]").append(card(w)));

/* filters */
const cats = ["all", ...["commercials","motion","trailers","reels","vlogs","long-form","events","weddings","on-set / DIT"].filter(c => works.some(w => w.k === c))];
cats.forEach((c, i) => {
  const li = document.createElement("li"); li.className = "filter-item";
  const b = document.createElement("button"); b.textContent = c; b.type = "button"; if (!i) b.className = "active";
  b.addEventListener("click", () => {
    $$(".filter-item button").forEach(x => x.classList.toggle("active", x === b));
    $$("[data-project-list] .project-item").forEach(x => x.classList.toggle("active", c === "all" || x.dataset.category === c));
  });
  li.append(b); $("[data-filters]").append(li);
});

/* player */
const dlg = $("[data-player]");
function openWork(w) {
  const box = $("[data-player-media]");
  box.className = "player-media" + (w.v ? " vertical" : "");
  let m;
  if (w.yt) {
    m = document.createElement("iframe");
    m.src = `https://www.youtube-nocookie.com/embed/${w.yt}?autoplay=1&rel=0${w.end ? "&end=" + w.end : ""}`;
    m.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; m.allowFullscreen = true; m.title = w.t;
    m.referrerPolicy = "strict-origin-when-cross-origin";
  } else {
    m = document.createElement("video");
    Object.assign(m, {src: `./assets/video/${w.file}.mp4`, controls: true, autoplay: true, playsInline: true, poster: poster(w)});
  }
  box.replaceChildren(m);
  $("[data-player-title]").textContent = w.t;
  $("[data-player-meta]").textContent = `${w.r} · ${w.c} · ${w.y}`;
  const a = $("[data-player-link]"); a.hidden = !w.yt; if (w.yt) a.href = `https://www.youtube.com/watch?v=${w.yt}`;
  dlg.showModal();
}
dlg.addEventListener("close", () => $("[data-player-media]").replaceChildren());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
$("[data-player-close]").addEventListener("click", () => dlg.close());

/* pages */
function go(p, push) {
  if (!$(`[data-page="${p}"]`)) p = "about";
  $$("[data-page]").forEach(x => x.classList.toggle("active", x.dataset.page === p));
  $$("[data-nav]").forEach(x => x.classList.toggle("active", x.dataset.nav === p));
  if (push) history.pushState(null, "", "#" + p);
  window.scrollTo(0, 0);
}
$$("[data-nav],[data-goto]").forEach(b => b.addEventListener("click", () => go(b.dataset.nav || b.dataset.goto, true)));
addEventListener("popstate", () => go(location.hash.slice(1) || "about"));
go(location.hash.slice(1) || "about");

/* language */
$$("[data-id]").forEach(e => e.dataset.en = e.innerHTML);
function lang(l) {
  document.documentElement.lang = l;
  $$("[data-id]").forEach(e => e.innerHTML = e.dataset[l]);
  $("[data-lang]").textContent = l === "en" ? "ID" : "EN";
  try { localStorage.setItem("lang", l); } catch {}
}
$("[data-lang]").addEventListener("click", () => lang(document.documentElement.lang === "en" ? "id" : "en"));
try { if (localStorage.getItem("lang") === "id") lang("id"); } catch {}

/* contact: opens WhatsApp or the visitor's own email app */
$("[data-form]").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target), name = f.get("fullname"), msg = f.get("message");
  if (e.submitter?.value === "wa") {
    const hi = document.documentElement.lang === "id" ? `Halo Prayogi, saya ${name}.` : `Hi Prayogi, I'm ${name}.`;
    open(`https://wa.me/6282111178881?text=${encodeURIComponent(hi + "\n\n" + msg)}`, "_blank", "noopener");
  } else {
    location.href = `mailto:prayogiadip@gmail.com?subject=${encodeURIComponent("Project enquiry from " + name)}&body=${encodeURIComponent(msg + "\n\n" + name)}`;
  }
});
