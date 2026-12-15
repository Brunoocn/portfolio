/* YDisesare Studio · comportamento
   Três lugares: a página inicial, a página de agendamento e uma página por
   maquiagem. A troca acontece pelo endereço, então o botão voltar funciona. */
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
  const nameHTML = (n) => esc(n).replace(" + ", ' <span class="plus">+</span> ').replace(" / ", ' <span class="plus">/</span> ');
  const shot = (src, alt, sizes) =>
    `<img src="${src}-1400.webp" srcset="${src}-800.webp 800w, ${src}-1400.webp 1400w" sizes="${sizes}" alt="${esc(alt)}" loading="lazy" width="1000" height="1250">`;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const P = C.payment, BK = C.booking, S = C.services, A = C.about, SC = C.seasonalCampaign || {};
  const header = $("#siteHeader");
  const hours = BK.durationMinutes / 60;
  const durText = `cerca de ${String(hours).replace(".", ",")} ${hours === 1 ? "hora" : "horas"}`;

  /* ---------- comuns ---------- */
  $("#ribbon").hidden = !SC.enabled;
  $("#festas").hidden = !SC.enabled;
  if (SC.enabled) {
    $("#ribbonText").textContent = SC.title;
    $("#fxDates").textContent = SC.text || "";
  }
  $("#year").textContent = new Date().getFullYear();
  $("#footWhere").textContent = (C.service_area && C.service_area.short) || "São Paulo";

  const waNumber = (n) => {
    const d = String(n || "").replace(/\D/g, "");
    const m = d.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
    return m ? `(${m[1]}) ${m[2]}-${m[3]}` : d;
  };
  const waHref = C.brand.whatsapp ? `https://wa.me/${C.brand.whatsapp}?text=${encodeURIComponent("Olá, Yasmim! Vi o site da " + C.brand.name + " e quero agendar um horário.")}` : "";
  if (waHref) [$("#waFloat"), $("#mobileWa")].forEach((f) => { if (f) { f.href = waHref; f.target = "_blank"; f.rel = "noopener"; } });
  const links = [];
  if (C.brand.whatsapp) links.push(`<a href="${waHref}" target="_blank" rel="noopener">${waNumber(C.brand.whatsapp)}</a>`);
  if (C.brand.instagram) links.push(`<a href="${esc(C.brand.instagram)}" target="_blank" rel="noopener">Instagram</a>`);
  $("#footLinks").innerHTML = links.length ? links.join("") : '<a href="#agenda">Pedir horário pelo site</a>';

  /* ---------- envio pelo WhatsApp ---------- */
  function sendMessage(text, title) {
    $("#sendTitle").textContent = title || "Solicitação pronta";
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
    const q = e.target.closest("[data-ask]"); if (!q) return;
    const s = S.find((x) => x.id === q.dataset.ask);
    sendMessage(`Olá, Yasmim! Vi o site da ${C.brand.name} e quero saber o valor de ${s.name}.`, "Consulta de valor");
  });

  /* ---------- foto ampliada ---------- */
  const lb = $("#lightbox"); let list = [], idx = 0;
  const show = (i) => { idx = (i + list.length) % list.length; const p = list[idx]; $("#lbImg").src = p.src + "-1400.webp"; $("#lbImg").alt = p.alt; $("#lbCap").textContent = p.category || ""; };
  document.addEventListener("click", (e) => {
    const s = e.target.closest("[data-shot]"); if (!s) return;
    const [sid, k] = s.dataset.shot.split(":"); const sv = S.find((x) => x.id === sid);
    list = sv.images.map((p) => ({ ...p, category: sv.name })); show(Number(k)); lb.showModal();
  });
  $("#lbClose").addEventListener("click", () => lb.close());
  $("#lbPrev").addEventListener("click", () => show(idx - 1));
  $("#lbNext").addEventListener("click", () => show(idx + 1));
  lb.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(idx - 1); if (e.key === "ArrowRight") show(idx + 1); });
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
  let tx = null;
  lb.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); tx = null; });

  /* ---------- a maquiadora ---------- */
  $("#aboutLead").textContent = A.lead;
  $("#aboutBody").innerHTML = A.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");
  if (C.service_area) {
    $("#areaTitle").textContent = C.service_area.title;
    $("#areaText").textContent = C.service_area.text;
    $("#areaNote").textContent = C.service_area.note || "";
  }

  /* ---------- as maquiagens: a foto é o caminho para a página de cada uma ---------- */
  {
    // uma foto por maquiagem, nenhuma repetida
    const used = new Set(C.reservedImages || []);
    const taken = new Set(), tiles = [];
    S.forEach((s) => {
      const k = s.images.findIndex((p) => !used.has(p.src) && !taken.has(p.src));
      tiles.push({ s, k });
      if (k >= 0) taken.add(s.images[k].src);
    });
    $("#workGrid").innerHTML = tiles.map(({ s, k }, i) => {
      const p = k >= 0 ? s.images[k] : null;
      return `<li class="wk__fig reveal" style="--d:${i * 85}ms"><a class="wk__a" href="#tecnica-${s.id}">
        <span class="wk__frame arch">${p ? shot(p.src, p.alt, "(max-width: 880px) 44vw, 23vw") : '<span class="wk__soon"><span>foto em breve</span></span>'}</span>
        <span class="wk__cap">
          <span class="wk__name">${nameHTML(s.name)}</span>
          <span class="wk__price">${s.price == null ? "Sob consulta" : "A partir de " + money(s.price)}</span>
        </span>
      </a></li>`;
    }).join("");
  }

  /* ---------- páginas das maquiagens ---------- */
  $("#techViews").innerHTML = S.map((s, i) => {
    const n = s.images.length, next = S[(i + 1) % S.length];
    const book = s.price == null
      ? `<button type="button" class="pill" data-ask="${s.id}">Consultar valor</button>`
      : `<button type="button" class="pill" data-book="${s.id}">Reservar horário</button>`;
    const first = s.images[0];
    const rest = s.images.slice(1, 3);
    const extras = (s.extras || []).map((e) => `<li><span>${esc(e.name)}</span><b>+ ${money(e.price)}</b></li>`).join("");
    return `<div class="view" data-view="t-${s.id}" hidden>
      <section class="tp" id="tecnica-${s.id}" aria-labelledby="th-${s.id}">
        <a class="back" href="#estilos"><span aria-hidden="true">&#8592;</span> todas as maquiagens</a>
        <div class="tp__in">
          <div class="tp__txt">
            <p class="tp__meta"><span>${pad(i + 1)}</span><span>${durText}</span>${pending(s) ? `<span>${pending(s)}</span>` : ""}</p>
            <h1 class="tp__name" id="th-${s.id}">${nameHTML(s.name)}</h1>
            <p class="tp__occ">${esc(s.occasion || "")}</p>
            <p class="tp__desc">${esc(s.description)}</p>
            <p class="tp__act">${book}<span class="tp__price">${s.price == null ? "Valor sob consulta" : "A partir de " + money(s.price)}</span></p>
          </div>
          ${first ? `<figure class="tp__fig arch">
            <button type="button" data-shot="${s.id}:0" aria-label="Ampliar: ${esc(first.alt)}">${shot(first.src, first.alt, "(max-width: 1080px) 82vw, 44vw")}</button>
          </figure>` : ""}
        </div>
      </section>

      <section class="td" aria-label="Detalhes de ${esc(s.name)}">
        ${rest.length ? `<div class="tp__pair tp__pair--${rest.length}">${rest.map((p, k) => `<figure class="arch" style="color:var(--cacau)">
          <button type="button" data-shot="${s.id}:${k + 1}" aria-label="Ampliar: ${esc(p.alt)}">${shot(p.src, p.alt, "(max-width: 880px) 44vw, 30vw")}</button>
        </figure>`).join("")}</div>` : ""}
        <div class="td__in">
          ${s.technique ? `<div>
            <p class="td__lbl">a técnica</p>
            <p class="td__tech">${esc(s.technique)}</p>
            ${s.note ? `<p class="td__note">${esc(s.note)}</p>` : ""}
          </div>` : (s.note ? `<div><p class="td__lbl">bom saber</p><p class="td__tech">${esc(s.note)}</p></div>` : "")}
          <div>
            <p class="td__lbl">inclui</p>
            <ul class="td__inc">${(s.includes || []).map((t) => `<li><span>${esc(t)}</span></li>`).join("")}</ul>
            ${extras ? `<p class="td__lbl" style="margin-top:26px">você pode somar</p><ul class="td__extras">${extras}</ul>` : ""}
          </div>
          <div>
            <dl class="td__specs">
              <dt>Valor</dt><dd>${s.price == null ? "Sob consulta" : money(s.price)}</dd>
              <dt>Duração</dt><dd>${durText.replace("cerca de ", "")}</dd>
              <dt>Onde</dt><dd>A domicílio</dd>
            </dl>
          </div>
        </div>
      </section>

      <a class="tn" href="#tecnica-${next.id}">
        <span><span class="tn__lbl">próxima maquiagem</span><span class="tn__name">${nameHTML(next.name)}</span></span>
        <span class="tn__go" aria-hidden="true">&#8594;</span>
      </a>
    </div>`;
  }).join("");

  /* ---------- combinados ---------- */
  const bits = [];
  if (P.depositRequired) bits.push(P.depositAmount != null ? `Sinal de ${money(P.depositAmount)} para garantir o horário.` : "Sinal para garantir o horário, informado na confirmação.");
  bits.push(P.remainingPayment);
  if (P.methods && P.methods.length) bits.push("Formas de pagamento: " + P.methods.join(", ") + ".");
  $("#sumPay").textContent = bits[0];
  $("#policiesList").innerHTML = P.policies.map((p) => {
    let t = p.title === "Sinal" ? bits.join(" ") : p.text;
    if (p.title === "Remarcação" && P.reschedulingFee != null) t += ` Taxa de remarcação: ${money(P.reschedulingFee)}.`;
    return `<div><dt>${esc(p.title)}</dt><dd>${esc(t)}</dd></div>`;
  }).join("") + (C.service_area && C.service_area.note ? `<div><dt>Deslocamento</dt><dd>${esc(C.service_area.note)}</dd></div>` : "");

  /* ---------- navegação ---------- */
  const viewOf = (id) => { const el = document.getElementById(id); const v = el && el.closest(".view"); return v ? v.dataset.view : "inicio"; };
  const topIds = new Set(["inicio", "agenda", ...S.map((s) => "tecnica-" + s.id)]);
  const marks = ["inicio", "estilos", "onde"];
  let current = "inicio";
  const revObs = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("is-in"); revObs.unobserve(x.target); } }), { threshold: .1 });

  const BASE_TITLE = document.title;
  function setTitle(v) {
    const s = S.find((x) => "t-" + x.id === v);
    document.title = s ? `${s.name} · ${C.brand.name}` : v === "agenda" ? `Agendar horário · ${C.brand.name}` : BASE_TITLE;
  }
  function go(id, opts = {}) {
    if (!id || !document.getElementById(id)) id = "inicio";
    const v = viewOf(id), changed = v !== current;
    if (changed) {
      $$(".view").forEach((x) => { x.hidden = x.dataset.view !== v; });
      current = v; setTitle(v);
    }
    const target = document.getElementById(id);
    const top = topIds.has(id) ? 0 : Math.max(0, target.getBoundingClientRect().top + scrollY - (header.offsetHeight + 14));
    scrollTo({ top, behavior: changed || reduced || opts.instant ? "auto" : "smooth" });
    if (opts.push !== false) { try { history.pushState(null, "", "#" + id); } catch (e) { location.hash = id; } }
    if (changed) { $$(`.view[data-view="${v}"] .reveal:not(.is-in)`).forEach((el) => revObs.observe(el)); setTimeout(onScroll, 60); }
    mark();
  }
  function mark() {
    let key = null;
    if (current === "inicio") { key = marks[0]; marks.forEach((m) => { const el = document.getElementById(m); if (el && el.getBoundingClientRect().top <= header.offsetHeight + 90) key = m; }); }
    else if (current.startsWith("t-")) key = "estilos";
    $$("#siteNav ul a").forEach((a) => a.setAttribute("aria-current", String(key !== null && a.getAttribute("href") === "#" + key)));
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute("href").length < 2) return;
    e.preventDefault(); setMenu(false); go(a.getAttribute("href").slice(1));
  });
  addEventListener("popstate", () => go(location.hash.slice(1), { push: false, instant: true }));

  const nav = $("#siteNav"), toggle = $("#menuToggle");
  function setMenu(open) {
    nav.classList.toggle("is-open", open); document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    $(".hd__label").textContent = open ? "fechar" : "menu";
  }
  toggle.addEventListener("click", () => {
    const open = !nav.classList.contains("is-open");
    setMenu(open);
    if (open) setTimeout(() => { const first = $("a", nav); if (first) first.focus(); }, 60);
  });
  document.addEventListener("keydown", (e) => {
    if (!nav.classList.contains("is-open")) return;
    if (e.key === "Escape") { setMenu(false); toggle.focus(); return; }
    if (e.key !== "Tab") return;
    const f = $$("a, button", header).filter((el) => el.offsetParent !== null);  // na ordem do documento
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  const inView = (el) => { if (!el || el.offsetParent === null) return false; const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
  function onScroll() {
    const y = scrollY;
    header.classList.toggle("is-solid", y > 8);
    $("#mobileBar").classList.toggle("is-visible", y > 300 && current !== "agenda" && !inView($(".ft")));
    mark();
  }
  addEventListener("scroll", onScroll, { passive: true });

  /* ---------- agenda ---------- */
  const bookable = S.filter((s) => s.price != null);
  const state = { service: null, extras: new Set(), date: null, time: null };
  if (BK.mode === "demo") $("#demoFlag").hidden = false;

  $("#serviceChoices").innerHTML = bookable.map((s) => `<label class="svc">
      <input type="radio" name="service" value="${s.id}">
      <span class="svc__name">${nameHTML(s.name)}</span>
      <span class="svc__price">${money(s.price)}</span>
    </label>`).join("");
  const find = (id) => bookable.find((s) => s.id === id);

  function renderExtras() {
    const box = $("#extraChoices"), ex = state.service ? state.service.extras || [] : [];
    box.hidden = !ex.length;
    box.innerHTML = ex.length ? '<p class="extras__label">quer somar?</p>' + ex.map((e) => `<label class="tick"><input type="checkbox" value="${e.id}" ${state.extras.has(e.id) ? "checked" : ""}><span>${esc(e.name)} <b>+ ${money(e.price)}</b></span></label>`).join("") : "";
  }
  $("#serviceChoices").addEventListener("change", (e) => { state.service = find(e.target.value); state.extras.clear(); renderExtras(); $("#errService").hidden = true; update(); });
  $("#extraChoices").addEventListener("change", (e) => { e.target.checked ? state.extras.add(e.target.value) : state.extras.delete(e.target.value); update(); });
  const select = (id) => { const r = $(`#serviceChoices input[value="${id}"]`); if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event("change", { bubbles: true })); } };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-book]"); if (!b) return;
    select(b.dataset.book); go("agenda");
    setTimeout(() => $("#stepDate").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" }), 260);
  });

  const today = new Date(); today.setHours(0, 0, 0, 0);
  const start = (() => { const s = parseISO(BK.startDate); return s > today ? s : today; })();
  const end = parseISO(BK.endDate);
  const dayFmt = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long" });
  const wkFmt = new Intl.DateTimeFormat("pt-BR", { weekday: "short" });
  const monFmt = new Intl.DateTimeFormat("pt-BR", { month: "long" });
  const dayFmtY = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  // o ano entra sempre que a data não for do ano corrente, para não haver dúvida
  const dayText = (d, always) => (always || d.getFullYear() !== new Date().getFullYear()) ? dayFmtY.format(d) : dayFmt.format(d);

  // Dois períodos: o que resta do ano corrente e, se estiver ligado, o ano seguinte.
  const NY = BK.nextYear || {};
  const nyStart = NY.enabled ? (() => { const d = parseISO(NY.startDate); return d > today ? d : today; })() : null;
  const nyEnd = NY.enabled ? parseISO(NY.endDate) : null;
  const periods = [];
  if (end >= start) periods.push({ key: "atual", year: start.getFullYear(), label: "Últimos horários de " + start.getFullYear(), start, end, blocked: BK.blockedDates || [], months: false });
  if (NY.enabled && nyEnd >= nyStart) periods.push({ key: "prox", year: NY.year || nyStart.getFullYear(), label: "Agenda de " + (NY.year || nyStart.getFullYear()), start: nyStart, end: nyEnd, blocked: BK.blockedDatesNext || [], months: true, note: NY.note });
  state.period = 0;
  state.month = null;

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
  const P0 = () => periods[state.period] || periods[0];
  const dayOk = (d) => { const p = P0(); return d >= p.start && d <= p.end && !BK.closedWeekdays.includes(d.getDay()) && !p.blocked.includes(iso(d)) && slotsFor(iso(d)).some((s) => s.ok); };
  const daysOf = (p, month) => {
    const out = [];
    for (let d = new Date(p.start); d <= p.end; d.setDate(d.getDate() + 1)) {
      if (month == null || d.getMonth() === month) out.push(new Date(d));
    }
    return out;
  };
  const monthsOf = (p) => {
    const out = [];
    for (let d = new Date(p.start); d <= p.end; d.setDate(d.getDate() + 1)) {
      if (!out.includes(d.getMonth()) && daysOf(p, d.getMonth()).some(dayOk)) out.push(d.getMonth());
    }
    return out;
  };

  function renderCal() {
    const p = P0();
    $("#calYears").innerHTML = periods.length > 1
      ? periods.map((x, i) => `<button type="button" class="cal__year" data-period="${i}" aria-pressed="${i === state.period}">${x.year}</button>`).join("")
      : "";
    $("#calLabel").textContent = p.label;
    const box = $("#calMonths");
    if (p.months) {
      const ms = monthsOf(p);
      if (state.month == null || !ms.includes(state.month)) state.month = ms[0] ?? null;
      box.hidden = false;
      box.innerHTML = ms.map((m) => {
        const nm = monFmt.format(new Date(p.year, m, 1));
        return `<button type="button" class="cal__month" data-month="${m}" aria-pressed="${m === state.month}" aria-label="${nm}">${nm.slice(0, 3)}</button>`;
      }).join("");
    } else { box.hidden = true; box.innerHTML = ""; state.month = null; }
    const note = $("#calNote");
    note.hidden = !p.note; note.textContent = p.note || "";
    renderDays();
  }
  $("#calYears").addEventListener("click", (e) => {
    const b = e.target.closest("[data-period]"); if (!b) return;
    state.period = Number(b.dataset.period); state.month = null; state.date = null; state.time = null;
    renderCal(); renderSlots(); update();
    if ($("#days").getBoundingClientRect().bottom > innerHeight) $("#days").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
  });
  $("#calMonths").addEventListener("click", (e) => {
    const b = e.target.closest("[data-month]"); if (!b) return;
    state.month = Number(b.dataset.month); state.date = null; state.time = null;
    renderCal(); renderSlots(); update();
  });

  function renderDays() {
    const p = P0();
    $("#days").innerHTML = daysOf(p, state.month).map((dt) => {
      const k = iso(dt), ok = dayOk(dt), free = ok ? slotsFor(k).filter((s) => s.ok).length : 0;
      return `<button type="button" class="day" data-date="${k}" ${ok ? "" : "disabled"} aria-pressed="${state.date === k}" aria-label="${dayFmt.format(dt)}${ok ? `, ${free} ${free === 1 ? "horário" : "horários"}` : ", sem horário"}">
        <span class="day__wk">${wkFmt.format(dt).replace(".", "")}</span><span class="day__n">${dt.getDate()}</span><span class="day__free">${ok ? free + (free === 1 ? " horário" : " horários") : "sem horário"}</span></button>`;
    }).join("");
  }
  $("#days").addEventListener("click", (e) => {
    const b = e.target.closest(".day"); if (!b || b.disabled) return;
    state.date = b.dataset.date; state.time = null; $("#errDate").hidden = true;
    renderDays(); renderSlots(); update();
    const st = $("#stepTime"); if (st.getBoundingClientRect().top > innerHeight * .7) st.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
  });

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
    const sd = $("#stepData"); if (sd.getBoundingClientRect().top > innerHeight * .75) sd.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  });

  const occ = () => { const r = $('input[name="occasion"]:checked'); return r ? r.value : ""; };
  const dataOk = () => $("#fName").value.trim() && $("#fPhone").value.replace(/\D/g, "").length >= 10;
  const total = () => state.service ? (state.service.price || 0) + [...state.extras].reduce((a, id) => a + state.service.extras.find((e) => e.id === id).price, 0) : 0;
  const gap = (t) => `<span class="gap">${t}</span>`;
  function update() {
    const s = state.service, ex = s ? [...state.extras].map((id) => s.extras.find((e) => e.id === id).name) : [];
    const a = state.time ? toMin(state.time) : 0;
    $("#sentence").innerHTML = `Quero ${s ? `<b>${esc(s.name)}</b>` : gap("a maquiagem")}${ex.length ? `, com <b>${esc(ex.join(" e ").toLowerCase())}</b>` : ""}, ${state.date ? `<b>${dayText(parseISO(state.date))}</b>` : gap("no dia")}, ${state.time ? `das <b>${hShort(a)} às ${hShort(a + BK.durationMinutes)}</b>` : gap("no horário")}.`;
    $("#sTotal").textContent = money(total());
    const done = { service: !!s, date: !!state.date, time: !!state.time, data: !!dataOk() };
    $$("#ticketSteps li").forEach((li) => li.classList.toggle("is-done", done[li.dataset.k]));
    $("#mobileInfo").textContent = s ? `${s.name} · ${money(total())}` : (SC.enabled ? SC.title : "Atendimento a domicílio");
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
    const lines = [`Olá, Yasmim! Gostaria de solicitar um horário na ${C.brand.name}.`, "", `Maquiagem: ${s.name}`, ex.length ? `Adicionais: ${ex.join(", ")}` : null,
      `Dia: ${dayText(parseISO(state.date), true)}`, `Horário: das ${hShort(a)} às ${hShort(a + BK.durationMinutes)}`, `Valor: ${money(total())}`, "",
      `Nome: ${name}`, `WhatsApp: ${phone}`, v("#fPlace") ? `Onde vou me arrumar: ${v("#fPlace")}` : null, occ() ? `Ocasião: ${occ()}` : null,
      v("#fNotes") ? `Informações adicionais: ${v("#fNotes")}` : null, "", "Fico no aguardo da confirmação da data e do horário."].filter((l) => l !== null);
    $("#formStatus").textContent = "";
    sendMessage(lines.join("\n"));
  });

  renderCal(); renderSlots(); update();
  go(location.hash.slice(1) || "inicio", { push: false, instant: true });
  $$(`.view[data-view="${current}"] .reveal`).forEach((el) => revObs.observe(el));
  if (!location.hash) scrollTo(0, 0);
  onScroll();
})();
