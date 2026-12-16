(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const poster = v => `media/poster/${v}.jpg`;
  const vid = v => `media/video/${v}.mp4`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const playIcon = `<span class="play"><i></i></span>`;

  /* ---------- Featured ---------- */
  $("#featured").innerHTML = UNGGULAN.map(f => `
    <article class="feat rv" data-video="${f.v}" data-title="${esc(f.t)}" data-desc="${esc(f.d)}">
      <div class="thumb"><img loading="lazy" src="${poster(f.v)}" alt="${esc(f.t)}">${playIcon}</div>
      <div class="body"><span class="role">${esc(f.role)}</span><h3>${esc(f.t)}</h3><p>${esc(f.d)}</p></div>
    </article>`).join("");

  /* ---------- Archive grid + filters ---------- */
  const cats = [["all", "Semua"], ...Object.entries(KATEGORI)];
  $("#filters").innerHTML = cats.map(([k, n], i) => `<button data-f="${k}" class="${i ? "" : "on"}">${n}</button>`).join("");
  $("#grid").innerHTML = VIDEO.map(x => `
    <article class="card" data-k="${x.k}" data-video="${x.v}" data-title="${esc(x.t)}" data-desc="${esc(x.d)}${x.cut ? " (cuplikan)" : ""}">
      <div class="thumb ${x.vert ? "vert" : ""}"><img loading="lazy" src="${poster(x.v)}" alt="${esc(x.t)}">${playIcon}<span class="dur" data-dur="${x.v}">${x.cut ? "cuplikan" : ""}</span></div>
      <div class="meta"><small>${KATEGORI[x.k]}</small><h4>${esc(x.t)}</h4></div>
    </article>`).join("");
  $("#filters").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#filters button").forEach(x => x.classList.toggle("on", x === b));
    $$("#grid .card").forEach(c => c.classList.toggle("hide", b.dataset.f !== "all" && c.dataset.k !== b.dataset.f));
  });

  /* ---------- TikTok ---------- */
  $("#phones").innerHTML = TIKTOK.map(x => `
    <div class="phone" data-video="${x.v}" data-title="${esc(x.t)}" data-desc="${esc(x.d)}">
      <div class="screen"><img loading="lazy" src="${poster(x.v)}" alt="${esc(x.t)}">${playIcon}</div>
      <h4>${esc(x.t)}</h4><small>${esc(x.d)}</small>
    </div>`).join("") + TIKTOK_LANDSCAPE.map(x => `
    <div class="phone" style="flex-basis:420px" data-video="${x.v}" data-title="${esc(x.t)}" data-desc="${esc(x.d)}">
      <div class="screen" style="aspect-ratio:16/9;border-radius:18px"><img loading="lazy" src="${poster(x.v)}" alt="${esc(x.t)}">${playIcon}</div>
      <h4>${esc(x.t)}</h4><small>${esc(x.d)}</small>
    </div>`).join("");
  $("#shots").innerHTML = STARSTONE_SHOTS.map(s => `<img loading="lazy" src="media/foto/${s}.jpg" data-img="media/foto/${s}.jpg" data-title="Video Starstone" alt="Cuplikan layar video Starstone">`).join("");

  const tt = KONTAK.tiktok.replace(/^@/, "");
  const h = $("#ttHandle");
  if (tt) { h.href = `https://www.tiktok.com/@${tt}`; $("#ttName").textContent = "@" + tt; }
  else { h.removeAttribute("href"); h.style.cursor = "default"; }

  /* ---------- Photos ---------- */
  $("#masonry").innerHTML = FOTO.map(f => `<figure class="rv" data-img="media/foto/${f}.jpg" data-title="Miphograf.id"><img loading="lazy" src="media/foto/${f}.jpg" alt="Foto karya Miphograf.id"></figure>`).join("");

  /* ---------- Timeline ---------- */
  $("#timeline").innerHTML = PENGALAMAN.map(p => `
    <div class="tl rv"><span class="when">${esc(p.w)}</span>
      <div><h4>${esc(p.t)}</h4><p>${esc(p.d)}${p.link ? ` <a class="link" href="${p.link}" target="_blank" rel="noopener">Tonton ↗</a>` : ""}</p></div>
      <span class="job">${esc(p.j)}</span></div>`).join("");

  $("#edu").innerHTML = PENDIDIKAN.map(p => `
    <div class="tl rv"><span class="when">${esc(p.w)}</span><div><h4>${esc(p.t)}</h4><p>${esc(p.d)}</p></div><span class="job"></span></div>`).join("");

  const ytCard = x => `
    <article class="card" data-yt="${x.id}" data-title="${esc(x.t)}" data-desc="${esc(x.d)}">
      <div class="thumb"><img loading="lazy" src="https://i.ytimg.com/vi/${x.id}/hqdefault.jpg" alt="${esc(x.t)}"><span class="dur">YouTube</span></div>
      <div class="meta"><small>${esc(x.g)}</small><h4>${esc(x.t)}</h4></div>
    </article>`;
  $("#ytMagang").innerHTML = YOUTUBE.filter(x => x.g.startsWith("Magang")).map(ytCard).join("");
  $("#ytKampus").innerHTML = YOUTUBE.filter(x => !x.g.startsWith("Magang")).map(ytCard).join("");
  $("#reels").innerHTML = REELS.map(x => `
    <article class="card" data-ig="${x.ig}" data-title="${esc(x.t)}" data-desc="${esc(x.d)} Kru produksi: penataan kamera, lighting, dan setup studio/lokasi syuting.">
      <div class="thumb reel"><img loading="lazy" src="media/foto/ig-${x.ig}.jpg" alt="${esc(x.t)}"><span class="dur">Reel</span></div>
      <div class="meta"><small>Instagram @goenrock</small><h4>${esc(x.t)}</h4></div>
    </article>`).join("");

  /* ---------- Contact ---------- */
  const waText = encodeURIComponent("Halo Mipho, saya lihat portofoliomu dan ingin diskusi proyek.");
  $("#waBtn").href = `https://wa.me/${KONTAK.whatsapp}?text=${waText}`;
  $("#mailBtn").href = `mailto:${KONTAK.email}?subject=${encodeURIComponent("Tawaran kerja sama")}`;
  const soc = [
    tt && ["TikTok", "@" + tt, `https://www.tiktok.com/@${tt}`],
    ["Instagram", "@" + KONTAK.instagram, `https://instagram.com/${KONTAK.instagram}`],
    ["Instagram foto & video", "@" + KONTAK.instagramBisnis, `https://instagram.com/${KONTAK.instagramBisnis}`],
    KONTAK.linkedin && ["LinkedIn", "M. Ilham Ramadhan", KONTAK.linkedin],
    KONTAK.youtube && ["YouTube", "Channel", KONTAK.youtube],
    ["Email", KONTAK.email, `mailto:${KONTAK.email}`],
  ].filter(Boolean);
  $("#socials").innerHTML = soc.map(([a, b, u]) => `<a href="${u}" target="_blank" rel="noopener"><small>${a}</small>${esc(b)}</a>`).join("");
  $("#yr").textContent = new Date().getFullYear();

  /* ---------- Modal ---------- */
  const modal = $("#modal"), body = $("#mbody"), cap = $("#mcap");
  const open = el => {
    const t = el.dataset.title || "", d = el.dataset.desc || "";
    body.innerHTML = el.dataset.ig
      ? `<iframe class="ig" src="https://www.instagram.com/reel/${el.dataset.ig}/embed/" allowfullscreen scrolling="no"></iframe>`
      : el.dataset.yt
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${el.dataset.yt}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`
      : el.dataset.video
      ? `<video src="${vid(el.dataset.video)}" poster="${poster(el.dataset.video)}" controls autoplay playsinline></video>`
      : `<img src="${el.dataset.img}" alt="${esc(t)}">`;
    cap.innerHTML = t ? `<b>${esc(t)}</b><span>${esc(d)}</span>` : "";
    modal.classList.add("open"); document.body.style.overflow = "hidden";
  };
  const close = () => { modal.classList.remove("open"); body.innerHTML = ""; document.body.style.overflow = ""; };
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-video],[data-img],[data-yt],[data-ig]");
    if (el && !modal.contains(el)) { e.preventDefault(); open(el); }
  });
  $("#mx").onclick = close;
  modal.addEventListener("click", e => { if (e.target === modal) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });

  /* ---------- Durations (read from video metadata lazily) ---------- */
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
  const durIO = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; durIO.unobserve(en.target);
    const span = en.target, v = document.createElement("video");
    v.preload = "metadata"; v.src = vid(span.dataset.dur);
    v.onloadedmetadata = () => { span.textContent = (span.textContent ? "cuplikan · " : "") + fmt(v.duration); v.src = ""; };
  }), { rootMargin: "200px" });
  $$("[data-video] .dur").forEach(s => durIO.observe(s));

  /* ---------- Nav, reveal, counters, hero video ---------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("solid", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $("#burger").onclick = () => $("#menu").classList.toggle("open");
  $$("#menu a").forEach(a => a.onclick = () => $("#menu").classList.remove("open"));

  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12 });
  $$(".rv").forEach(el => io.observe(el));

  const cio = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; cio.unobserve(en.target);
    const el = en.target, end = +el.dataset.count, t0 = performance.now();
    const tick = t => { const p = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + (p === 1 && el.dataset.plus ? "+" : ""); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .5 });
  $$("[data-count]").forEach(el => cio.observe(el));

  const hv = $("#heroVid");
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    hv.src = vid("showreel-bg"); hv.play().catch(() => {});
  }
})();
