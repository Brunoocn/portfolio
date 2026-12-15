/* YDisesare Studio · comportamento do site
   Uma página só, com várias vistas: Início, uma página para cada técnica,
   Noivas e Festas de fim de ano (com a agenda). A troca acontece pelo endereço
   (#tecnica-natural-make, #festas, #agenda), então o botão voltar funciona. */
(function () {
  "use strict";
  const C = typeof SITE_CONFIG !== "undefined" ? SITE_CONFIG : window.SITE_CONFIG;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (v) => v == null ? "Sob consulta" : "R$ " + Number(v).toLocaleString("pt-BR", { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
  const pad = (n) => String(n).padStart(2, "0");
  const toMin = (h) => { const [a, b] = h.split(":").map(Number); return a * 60 + b; };
  const toHHMM = (m) => pad(Math.floor(m / 60)) + ":" + pad(m % 60);
  const hShort = (m) => Math.floor(m / 60) + "h" + (m % 60 ? pad(m % 60) : "");
  const iso = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const parseISO = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const pending = (s) => C.draft && s.status === "preliminar" ? '<span class="tag-pending">a confirmar</span>' : "";
  const img = (src, w) => `${src}-${w}.webp`;
  const nameHTML = (n) => esc(n).replace(" + ", ' <span class="plus">+</span> ').replace(" / ", ' <span class="plus">/</span> ');
  const cta = (label, attrs = "", cls = "") => `<button type="button" class="cta ${cls}" ${attrs}><span class="cta__label">${label}</span><span class="cta__line" aria-hidden="true"></span></button>`;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const P = C.payment, BK = C.booking, S = C.services;
  const allServices = [...S];
  const header = $("#siteHeader");
  const hours = BK.durationMinutes / 60;
  const durText = `cerca de ${String(hours).replace(".", ",")} ${hours === 1 ? "hora" : "horas"}`;
  const areaShort = (C.service_area && C.service_area.short) || "São Paulo";

  /* ---------- Abertura ---------- */
  const intro = $("#intro");
  let seen = false;
  try { seen = sessionStorage.getItem("yd-intro") === "1"; sessionStorage.setItem("yd-intro", "1"); } catch (e) {}
  if (reduced || seen || location.hash.length > 1) { intro.remove(); document.body.classList.add("is-ready"); }
  else {
    document.body.classList.add("is-intro");
    requestAnimationFrame(() => intro.classList.add("is-writing"));
    setTimeout(() => { intro.classList.add("is-open"); document.body.classList.add("is-ready"); }, 2300);
    setTimeout(() => { intro.remove(); document.body.classList.remove("is-intro"); }, 3500);
  }

  /* ---------- Conteúdo comum ---------- */
  $("#draftNote").hidden = !C.draft;
  $("#ribbon").hidden = !(C.seasonalCampaign && C.seasonalCampaign.enabled);
  $("#year").textContent = new Date().getFullYear();
  $("#footWhere").textContent = areaShort;
  const waNumber = (n) => {
    const d = String(n || "").replace(/\D/g, "");
    const m = d.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
    return m ? `(${m[1]}) ${m[2]}-${m[3]}` : d;
  };
  const waHref = C.brand.whatsapp ? `https://wa.me/${C.brand.whatsapp}?text=${encodeURIComponent("Olá, Yasmim! Vi o site da " + C.brand.name + " e quero agendar um horário.")}` : "";
  if (waHref) { const f = $("#waFloat"); f.href = waHref; f.target = "_blank"; f.rel = "noopener"; }
  const links = [];
  if (C.brand.whatsapp) links.push(`<a href="${waHref}" target="_blank" rel="noopener">${waNumber(C.brand.whatsapp)}</a>`);
  if (C.brand.instagram) links.push(`<a href="${esc(C.brand.instagram)}" target="_blank" rel="noopener">Instagram</a>`);
  $("#footLinks").innerHTML = links.length ? links.join("") : '<a href="#agenda">Pedir horário pelo site</a>';

  /* ---------- Envio pelo WhatsApp ---------- */
  function sendMessage(text, title) {
    $("#sendTitle").textContent = title || "Pedido pronto";
    $("#sendMsg").textContent = text;
    const wa = $("#waLink");
    if (C.brand.whatsapp) {
      wa.href = `https://wa.me/${C.brand.whatsapp}?text=${encodeURIComponent(text)}`; wa.hidden = false;
      $("#sendText").textContent = "Toque em Abrir o WhatsApp para enviar a mensagem abaixo para a Yasmim.";
    } else {
      wa.hidden = true;
      $("#sendText").textContent = "O número de WhatsApp ainda não foi configurado no site. Copie a mensagem abaixo para enviar.";
    }
    $("#sendModal").showModal();
  }
  $("#closeModal").addEventListener("click", () => $("#sendModal").close());
  $("#copyBtn").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText($("#sendMsg").textContent); $("#copyBtn").textContent = "Mensagem copiada"; }
    catch (e) { const r = document.createRange(); r.selectNodeContents($("#sendMsg")); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); $("#copyBtn").textContent = "Texto selecionado, é só copiar"; }
    setTimeout(() => { $("#copyBtn").textContent = "Copiar mensagem"; }, 2800);
  });
  document.addEventListener("click", (e) => {
    const q = e.target.closest("[data-quote], [data-ask]"); if (!q) return;
    const s = allServices.find((x) => x.id === (q.dataset.quote || q.dataset.ask));
    sendMessage(`Olá, Yasmim! Vi o site da ${C.brand.name} e quero saber mais sobre ${s.name}.${q.dataset.quote ? " Podemos marcar uma conversa?" : " Qual é o valor?"}`, q.dataset.quote ? "Pedido de conversa" : "Consulta de valor");
  });

  const roman = (n) => ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"][n] || String(n + 1);
  const shotImg = (p, cls, sizes, lazy = true) => `<img class="${cls}" src="${p.src}-1400.webp" srcset="${p.src}-800.webp 800w, ${p.src}-1400.webp 1400w" sizes="${sizes}" alt="${esc(p.alt)}" ${lazy ? 'loading="lazy"' : ""} width="1120" height="1400">`;
  const cutImg = (p, cls, sizes, lazy = true) => `<img class="${cls}" src="${p.cut}-1600.webp" srcset="${p.cut}-900.webp 700w, ${p.cut}-1600.webp 1100w" sizes="${sizes}" alt="${esc(p.alt)}" ${lazy ? 'loading="lazy"' : ""} width="1000" height="1450">`;

  /* ---------- Foto ampliada ---------- */
  const lb = $("#lightbox"); let list = [], idx = 0;
  const show = (i) => { idx = (i + list.length) % list.length; const p = list[idx]; $("#lbImg").src = img(p.src, 1400); $("#lbImg").alt = p.alt; $("#lbCap").textContent = p.category || ""; };
  function openLb(l, i) { list = l; show(i); lb.showModal(); }
  document.addEventListener("click", (e) => {
    const s = e.target.closest("[data-shot]"); if (!s) return;
    const [sid, k] = s.dataset.shot.split(":"); const sv = S.find((x) => x.id === sid);
    openLb(sv.images.map((p) => ({ ...p, category: sv.name })), Number(k));
  });
  $("#lbClose").addEventListener("click", () => lb.close());
  $("#lbPrev").addEventListener("click", () => show(idx - 1));
  $("#lbNext").addEventListener("click", () => show(idx + 1));
  lb.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(idx - 1); if (e.key === "ArrowRight") show(idx + 1); });
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
  let tx = null;
  lb.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); tx = null; });

  /* ---------- Início: sobre, estilos, onde ---------- */
  const A = C.about;
  $("#aboutLead").textContent = A.lead;
  $("#aboutBody").innerHTML = A.paragraphs.map((p) => `<p class="${A.pending && /^\[/.test(p) ? "pending" : ""}">${esc(p)}</p>`).join("");
  if (A.quote) { $("#aboutQuote").textContent = A.quote; $("#aboutQuote").hidden = false; }

  $("#menuList").innerHTML = S.map((s, i) => {
    const im = s.images[0];
    return `<li class="reveal" style="--d:${i * 80}ms"><a href="#tecnica-${s.id}" data-i="${i}">
      <span class="menu__thumb" aria-hidden="true"><span class="menu__thumb-echo"></span>${im ? `<img src="${im.src}-800.webp" alt="" loading="lazy" width="300" height="420">` : `<img class="menu__thumb-mono" src="assets/logo/mono-chocolate.svg" alt="" width="40" height="33">`}</span>
      <span class="menu__n">${roman(i)}</span>
      <span class="menu__name">${nameHTML(s.name)}</span>
      <span class="menu__tag">${esc(s.tagline || "")}</span>
      <span class="menu__price">${s.price == null ? "valor sob consulta" : "a partir de " + money(s.price)}</span>
    </a></li>`;
  }).join("");
  {
    const withPics = S.map((s, i) => ({ s, i })).filter((x) => x.s.images.length);
    const peek = (el, p) => { if (!p) return; const old = $("img", el); const im = document.createElement("img"); im.src = p.cut + "-1600.webp"; im.alt = ""; el.appendChild(im); requestAnimationFrame(() => im.classList.add("is-on")); if (old) { old.classList.remove("is-on"); setTimeout(() => old.remove(), 900); } };
    peek($("#peekL"), withPics[0] && withPics[0].s.images[0]);
    peek($("#peekR"), withPics[withPics.length - 1] && withPics[withPics.length - 1].s.images[0]);
    let last = null;
    $("#menuList").addEventListener("pointerover", (e) => {
      const a = e.target.closest("a[data-i]"); if (!a || a === last) return; last = a;
      const s = S[Number(a.dataset.i)]; if (!s.images.length) return;
      peek(Number(a.dataset.i) % 2 ? $("#peekR") : $("#peekL"), s.images[0]);
    });
  }
  if (C.service_area)  if (C.service_area) { $("#areaTitle").textContent = C.service_area.title; $("#areaText").textContent = C.service_area.text; }

  /* ---------- Páginas das técnicas ---------- */
  $("#techViews").innerHTML = S.map((s, i) => {
    const n = s.images.length, next = S[(i + 1) % S.length], dark = ["resistente", "lux", "social", "debutante"].includes(s.theme);
    const figs = n ? `<div class="framed th__figs" data-figs="${s.id}">${s.images.map((p, k) => shotImg(p, "th__fig" + (k ? "" : " is-on"), "(max-width: 860px) 78vw, 30vw", k > 0)).join("")}</div>`
                   : `<div class="framed th__soon"><img src="assets/logo/mono-${dark ? "rosa" : "chocolate"}.svg" alt="" width="200" height="166"></div>`;
    const dots = n > 1 ? `<div class="th__dots" role="group" aria-label="Trocar modelo">${s.images.map((p, k) => `<button type="button" data-dot="${k}" aria-label="Modelo ${k + 1}" aria-pressed="${k === 0}"></button>`).join("")}</div>` : "";
    const tech = s.technique ? `<p class="tk__tech">${esc(s.technique)}</p>`
      : (C.draft ? `<p class="tk__tech tk__tech--pending">[Texto da Yasmim sobre a técnica: o que ela faz de diferente, os produtos e o cuidado com cada tipo de pele.]</p>` : "");
    const extras = (s.extras || []).map((e) => `<li><span>${esc(e.name)}</span><b>+ ${money(e.price)}</b></li>`).join("");
    const book = s.price == null ? cta("Consultar valor", `data-ask="${s.id}"`) : cta("Reservar horário", `data-book="${s.id}"`);
    const photo = n ? s.images[n > 1 ? 1 : 0] : null;
    return `<div class="view view--tech theme-${s.theme}" data-view="t-${s.id}" data-tone="${dark ? "dark" : "light"}" hidden>
      <section class="th" id="tecnica-${s.id}" aria-labelledby="th-${s.id}">
        <a class="th__back" href="#estilos"><span aria-hidden="true">←</span> O menu</a>
        <div class="th__head">
          <p class="th__kicker">${roman(i)} · ${s.price == null ? "valor sob consulta" : "a partir de " + money(s.price)} · ${durText}${pending(s) ? " · " + pending(s) : ""}</p>
          <h1 class="th__name" id="th-${s.id}">${nameHTML(s.name)}</h1>
          <p class="th__title">${esc(s.tagline || "")}</p>
        </div>
        ${figs}
        <div class="th__foot">
          ${book}
          ${dots}
        </div>
      </section>

      <section class="tk" aria-label="Detalhes de ${esc(s.name)}">
        <div class="tk__photo">${photo
          ? `<button type="button" data-shot="${s.id}:${n > 1 ? 1 : 0}" aria-label="Ampliar foto"><img src="${img(photo.src, 1400)}" srcset="${img(photo.src, 800)} 800w, ${img(photo.src, 1400)} 1400w" sizes="(max-width: 860px) 86vw, 34vw" alt="${esc(photo.alt)}" loading="lazy" width="1120" height="1400"></button>`
          : `<div class="tk__photo-soon"><p>${esc(s.tagline || "")}</p><span>As fotos desta técnica chegam em breve</span></div>`}</div>
        <div class="tk__card">
          <p class="kicker"><span aria-hidden="true">&#8594;</span> a técnica</p>
          <p class="tk__desc">${esc(s.description)}</p>
          ${tech}
          <p class="label">Inclui</p>
          <ul class="tk__inc">${(s.includes || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          ${extras ? `<p class="label tk__sub">Você pode somar</p><ul class="tk__extras">${extras}</ul>` : ""}
          ${s.note ? `<p class="tk__note">${esc(s.note)}</p>` : ""}
          <dl class="tk__specs">
            <div><dt>Valor</dt><dd>${s.price == null ? "Sob consulta" : money(s.price)}</dd></div>
            <div><dt>Duração</dt><dd>${durText.replace("cerca de ", "")}</dd></div>
            <div><dt>Onde</dt><dd>A domicílio</dd></div>
          </dl>
          ${book}
        </div>
      </section>

      <a class="tn" href="#tecnica-${next.id}">
        <span class="tn__text">
          <span class="tn__label">Próxima técnica</span>
          <span class="tn__name">${nameHTML(next.name)} <span class="tn__go" aria-hidden="true">→</span></span>
        </span>
        ${next.images[0] ? `<span class="framed tn__thumb" aria-hidden="true"><img src="${next.images[0].src}-800.webp" alt="" loading="lazy" width="400" height="500"></span>` : ""}
      </a>
    </div>`;
  }).join("");
  // troca das modelos na capa de cada técnica
  const figTimers = {};
  function setFig(id, k) {
    const box = $(`[data-figs="${id}"]`); if (!box) return;
    const ims = $$(".th__fig", box), cur = ims.findIndex((x) => x.classList.contains("is-on"));
    if (k === cur) return;
    ims.forEach((x) => x.classList.remove("is-prev"));
    if (cur >= 0) { ims[cur].classList.remove("is-on"); ims[cur].classList.add("is-prev"); }
    ims[k].classList.add("is-on");
    $$(`#tecnica-${id} [data-dot]`).forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.dot) === k)));
  }
  function autoFig(view) {
    Object.values(figTimers).forEach(clearInterval);
    const s = S.find((x) => "t-" + x.id === view); if (!s || s.images.length < 2 || reduced) return;
    let k = 0; figTimers[s.id] = setInterval(() => { k = (k + 1) % s.images.length; setFig(s.id, k); }, 4200);
  }
  document.addEventListener("click", (e) => {
    const d = e.target.closest("[data-dot]"); if (!d) return;
    const id = d.closest(".th").id.replace("tecnica-", ""); Object.values(figTimers).forEach(clearInterval); setFig(id, Number(d.dataset.dot));
  });

  /* ---------- Combinados ---------- */
  const bits = [];
  if (P.depositRequired) bits.push(P.depositAmount != null ? `Sinal de ${money(P.depositAmount)} para garantir o horário.` : "Sinal para garantir o horário, informado na confirmação.");
  bits.push(P.remainingPayment);
  if (P.methods && P.methods.length) bits.push("Formas de pagamento: " + P.methods.join(", ") + ".");
  $("#policiesList").innerHTML = P.policies.map((p) => {
    let t = p.title === "Sinal" ? bits.join(" ") : p.text;
    if (p.title === "Remarcação" && P.reschedulingFee != null) t += ` Taxa de remarcação: ${money(P.reschedulingFee)}.`;
    return `<div class="reveal"><dt>${esc(p.title)}</dt><dd>${esc(t)}</dd></div>`;
  }).join("") + (C.service_area && C.service_area.note ? `<div class="reveal"><dt>Deslocamento</dt><dd>${esc(C.service_area.note)}</dd></div>` : "");

  /* ---------- Navegação entre vistas ---------- */
  const viewOf = (id) => { const el = document.getElementById(id); const v = el && el.closest(".view"); return v ? v.dataset.view : "inicio"; };
  const topIds = new Set(["inicio", "festas", ...S.map((s) => "tecnica-" + s.id)]);
  let current = "inicio";
  function go(id, opts = {}) {
    if (!id || !document.getElementById(id)) id = "inicio";
    const v = viewOf(id), changed = v !== current;
    if (changed) {
      $$(".view").forEach((x) => { x.hidden = x.dataset.view !== v; });
      document.body.dataset.view = v; current = v;
      autoFig(v);
    }
    const target = document.getElementById(id);
    const top = topIds.has(id) ? 0 : target.getBoundingClientRect().top + scrollY - 24;
    scrollTo({ top, behavior: changed || reduced || opts.instant ? "auto" : "smooth" });
    if (opts.push !== false) { try { history.pushState(null, "", "#" + id); } catch (e) { location.hash = id; } }
    const navKey = v.startsWith("t-") ? "#estilos" : v === "festas" ? "#festas" : null;
    $$(".site-nav ul a").forEach((a) => a.setAttribute("aria-current", String(a.getAttribute("href") === navKey || (!navKey && a.getAttribute("href") === "#" + id))));
    header.classList.remove("is-hidden");
    if (changed) { $$(`.view[data-view="${v}"] .reveal:not(.is-in)`).forEach((el) => revObs.observe(el)); setTimeout(onScroll, 60); }
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute("href").length < 2) return;
    e.preventDefault(); setMenu(false); go(a.getAttribute("href").slice(1));
  });
  addEventListener("popstate", () => go(location.hash.slice(1), { push: false, instant: true }));

  /* ---------- Menu e cabeçalho ---------- */
  const nav = $("#siteNav"), toggle = $("#menuToggle");
  function setMenu(open) {
    nav.classList.toggle("is-open", open); document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open)); $(".menu-toggle__label").textContent = open ? "Fechar" : "Menu";
    document.body.style.overflow = open ? "hidden" : "";
  }
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); } });

  const inView = (el) => { if (!el || el.offsetParent === null) return false; const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
  let lastY = scrollY;
  function onScroll() {
    const y = scrollY, view = $(`.view[data-view="${current}"]`), first = view && view.firstElementChild;
    const firstEl = first && first.classList.contains("stack") ? first.firstElementChild : first;
    const end = firstEl ? firstEl.offsetHeight - 80 : 0;
    // o cabeçalho some ao descer e volta ao subir, para não passar por cima da capa
    if (!document.body.classList.contains("menu-open")) header.classList.toggle("is-hidden", y > 120 && y > lastY + 2);
    if (y < lastY - 2 || y < 120) header.classList.remove("is-hidden");
    lastY = y;
    header.classList.toggle("is-solid", y > end);
    header.classList.toggle("is-dark", view && view.dataset.tone === "dark" && y <= end);
    $("#mobileBar").classList.toggle("is-visible", y > end && !inView($("#agenda")) && !inView($(".site-footer")));
    if (current === "inicio" && !reduced) {
      const k = Math.min(y, innerHeight);
      $("#coverWord").style.setProperty("--sy", (k * 0.28) + "px");
      $("#coverFigure").style.setProperty("--sy", (k * -0.06) + "px");
      $(".cover").style.setProperty("--cp", (k / innerHeight).toFixed(3));
    }
  }
  addEventListener("scroll", onScroll, { passive: true });

  if (!reduced && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const cover = $(".cover");
    cover.addEventListener("pointermove", (e) => {
      const r = cover.getBoundingClientRect();
      cover.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3)); cover.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    cover.addEventListener("pointerleave", () => { cover.style.setProperty("--mx", 0); cover.style.setProperty("--my", 0); });
  }
  const revObs = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("is-in"); revObs.unobserve(x.target); } }), { threshold: 0.12 });

  /* ---------- Agenda ---------- */
  const bookable = S.filter((s) => s.price != null);
  const state = { service: null, extras: new Set(), date: null, time: null };
  if (BK.mode === "demo") $("#demoFlag").hidden = false;
  $("#fxLead").textContent = C.seasonalCampaign.lead || C.seasonalCampaign.text;
  $("#serviceChoices").innerHTML = bookable.map((s) => {
    const im = s.images && s.images[0];
    return `<label class="svc__item">
      <input type="radio" name="service" value="${s.id}">
      <span class="svc__media">${im ? `<img src="${im.src}-800.webp" alt="" loading="lazy" width="400" height="560">` : `<span class="svc__mono" aria-hidden="true"></span>`}</span>
      <span class="svc__name">${nameHTML(s.name)}</span>
      <span class="svc__price">${money(s.price)}</span>
    </label>`;
  }).join("");
  const find = (id) => bookable.find((s) => s.id === id);

  function renderExtras() {
    const box = $("#extraChoices"), ex = state.service ? state.service.extras || [] : [];
    box.hidden = !ex.length;
    box.innerHTML = ex.length ? '<p class="extras__label">Quer somar?</p>' + ex.map((e) => `<label class="tick"><input type="checkbox" value="${e.id}" ${state.extras.has(e.id) ? "checked" : ""}><span>${esc(e.name)} <b>+ ${money(e.price)}</b></span></label>`).join("") : "";
  }
  $("#serviceChoices").addEventListener("change", (e) => { state.service = find(e.target.value); state.extras.clear(); renderExtras(); $("#errService").hidden = true; update(); });
  $("#extraChoices").addEventListener("change", (e) => { e.target.checked ? state.extras.add(e.target.value) : state.extras.delete(e.target.value); update(); });
  const select = (id) => { const r = $(`#serviceChoices input[value="${id}"]`); if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event("change", { bubbles: true })); } };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-book]"); if (!b) return;
    select(b.dataset.book); go("agenda");
    setTimeout(() => { const d = $("#stepDate"); d.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" }); }, 250);
  });

  const today = new Date(); today.setHours(0, 0, 0, 0);
  const start = (() => { const s = parseISO(BK.startDate); return s > today ? s : today; })();
  const end = parseISO(BK.endDate);
  const dayFmt = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long" });
  const wkFmt = new Intl.DateTimeFormat("pt-BR", { weekday: "short" });

  function slotsFor(d) {
    const open = toMin(BK.openingTime), close = toMin(BK.closingTime), du = BK.durationMinutes, step = BK.slotStepMinutes || du;
    const booked = BK.mode === "demo" ? (BK.demoBookedSlots[d] || []).map(toMin) : [];
    const now = new Date(), isToday = d === iso(now), nowMin = now.getHours() * 60 + now.getMinutes(), out = [];
    for (let t = open; t + du <= close; t += step) {
      const clash = booked.some((b) => t < b + du && b < t + du);
      out.push({ time: toHHMM(t), ok: !clash && !(isToday && t <= nowMin + 60) });
    }
    return out;
  }
  const dayOk = (d) => d >= start && d <= end && !BK.closedWeekdays.includes(d.getDay()) && !BK.blockedDates.includes(iso(d)) && slotsFor(iso(d)).some((s) => s.ok);
  const allDays = []; for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) allDays.push(new Date(d));

  function renderDays() {
    $("#days").innerHTML = allDays.map((dt) => {
      const k = iso(dt), ok = dayOk(dt), free = ok ? slotsFor(k).filter((s) => s.ok).length : 0;
      return `<button type="button" class="day" data-date="${k}" ${ok ? "" : "disabled"} aria-pressed="${state.date === k}" aria-label="${dayFmt.format(dt)}${ok ? `, ${free} ${free === 1 ? "horário livre" : "horários livres"}` : ", sem horário"}">
        <span class="day__wk">${wkFmt.format(dt).replace(".", "")}</span><span class="day__n">${dt.getDate()}</span><span class="day__free">${ok ? free + (free === 1 ? " livre" : " livres") : "sem horário"}</span></button>`;
    }).join("");
  }
  function pickDate(k, scroll) {
    state.date = k; state.time = null; $("#errDate").hidden = true;
    renderDays(); renderSlots(); update();
    if (scroll) { const st = $("#stepTime"); if (st.getBoundingClientRect().top > innerHeight * 0.7) st.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" }); }
  }
  $("#days").addEventListener("click", (e) => { const b = e.target.closest(".day"); if (b && !b.disabled) pickDate(b.dataset.date, true); });

  function renderSlots() {
    if (!state.date) { $("#slots").innerHTML = ""; $("#timeHint").textContent = "Escolha um dia para ver os horários."; return; }
    $("#timeHint").textContent = `${dayFmt.format(parseISO(state.date))}. Cada bloco é um atendimento de ${durText}.`;
    $("#slots").innerHTML = slotsFor(state.date).map((s) => {
      const a = toMin(s.time), b = a + BK.durationMinutes;
      return `<button type="button" class="slot" data-time="${s.time}" ${s.ok ? "" : "disabled"} aria-pressed="${state.time === s.time}" aria-label="Das ${hShort(a)} às ${hShort(b)}${s.ok ? "" : ", ocupado"}">
        <span class="slot__from">${hShort(a)}</span><span class="slot__to">até ${hShort(b)}</span><span class="slot__st">${s.ok ? "livre" : "ocupado"}</span></button>`;
    }).join("");
  }
  $("#slots").addEventListener("click", (e) => {
    const b = e.target.closest(".slot"); if (!b || b.disabled) return;
    state.time = b.dataset.time; $("#errTime").hidden = true; renderSlots(); update();
    const sd = $("#stepData"); if (sd.getBoundingClientRect().top > innerHeight * 0.75) sd.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  });

  const occ = () => { const r = $('input[name="occasion"]:checked'); return r ? r.value : ""; };
  const dataOk = () => $("#fName").value.trim() && $("#fPhone").value.replace(/\D/g, "").length >= 10;
  const total = () => state.service ? (state.service.price || 0) + [...state.extras].reduce((a, id) => a + state.service.extras.find((e) => e.id === id).price, 0) : 0;
  const gap = (t) => `<span class="gap">${t}</span>`;
  function update() {
    const s = state.service, ex = s ? [...state.extras].map((id) => s.extras.find((e) => e.id === id).name) : [];
    const a = state.time ? toMin(state.time) : 0;
    $("#sentence").innerHTML = `Quero ${s ? `<b>${esc(s.name)}</b>` : gap("a técnica")}${ex.length ? `, com <b>${esc(ex.join(" e ").toLowerCase())}</b>` : ""}, ${state.date ? `<b>${dayFmt.format(parseISO(state.date))}</b>` : gap("no dia")}, ${state.time ? `das <b>${hShort(a)} às ${hShort(a + BK.durationMinutes)}</b>` : gap("no horário")}.`;
    $("#sTotal").textContent = money(total());
    const done = { service: !!s, date: !!state.date, time: !!state.time, data: !!dataOk() };
    $$("#ticketSteps li").forEach((li) => li.classList.toggle("is-done", done[li.dataset.k]));
    $("#mobileInfo").textContent = s ? `${s.name} · ${money(total())}` : C.seasonalCampaign.title;
    $("#mobileCta").textContent = s ? "Continuar" : "Agendar";
  }
  ["#fName", "#fPhone"].forEach((id) => $(id).addEventListener("input", () => { $(id).removeAttribute("aria-invalid"); update(); }));
  $("#fPhone").addEventListener("input", (e) => {
    const d = e.target.value.replace(/\D/g, "").slice(0, 11);
    e.target.value = d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
  });
  $("#bookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#fName").value.trim(), phone = $("#fPhone").value.trim(), phoneOk = phone.replace(/\D/g, "").length >= 10;
    const checks = [["#errService", !state.service, "#serviceChoices input"], ["#errDate", !state.date, "#days button:not([disabled])"], ["#errTime", !state.time, "#slots button:not([disabled])"], ["#errName", !name, "#fName"], ["#errPhone", !phoneOk, "#fPhone"]];
    let bad = null; checks.forEach(([err, b, f]) => { $(err).hidden = !b; if (b && !bad) bad = f; });
    if (!name) $("#fName").setAttribute("aria-invalid", "true");
    if (!phoneOk) $("#fPhone").setAttribute("aria-invalid", "true");
    if (bad) {
      const el = $(bad) || $("#stepService");
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
      if (el.focus) el.focus({ preventScroll: true });
      $("#formStatus").textContent = "Falta completar alguns passos, marcados em vermelho.";
      return;
    }
    const s = state.service, ex = [...state.extras].map((id) => s.extras.find((x) => x.id === id).name), v = (id) => $(id).value.trim(), a = toMin(state.time);
    const lines = [`Olá, Yasmim! Quero pedir um horário na ${C.brand.name}.`, "", `Serviço: ${s.name}`, ex.length ? `Adicionais: ${ex.join(", ")}` : null,
      `Dia: ${dayFmt.format(parseISO(state.date))}`, `Horário: das ${hShort(a)} às ${hShort(a + BK.durationMinutes)}`, `Valor: ${money(total())}`, "",
      `Nome: ${name}`, `WhatsApp: ${phone}`, v("#fPlace") ? `Onde vou me arrumar: ${v("#fPlace")}` : null, occ() ? `Ocasião: ${occ()}` : null, v("#fNotes") ? `Observações: ${v("#fNotes")}` : null].filter((l) => l !== null);
    $("#formStatus").textContent = "";
    sendMessage(lines.join("\n"));
  });

  renderDays(); renderSlots(); update();
  go(location.hash.slice(1) || "inicio", { push: false, instant: true });
  $$(`.view[data-view="${current}"] .reveal`).forEach((el) => revObs.observe(el));
  if (!location.hash) scrollTo(0, 0);
  onScroll();
})();
