/* ==========================================================================
   BemEstar Centro de Beleza e Estética
   ========================================================================== */

/* ---------- CONFIGURAÇÃO: preencha e pronto ----------
   whatsapp: só dígitos, com 55 + DDD. Ex.: "5583999999999"
   telefone: como deve aparecer na tela. Ex.: "(83) 99999-9999"
   instagram: usuário sem @. Ex.: "bemestar.jp"                          */
const CONFIG = {
  whatsapp: "",
  telefone: "",
  instagram: "",
  mensagem: "Olá! Vim pelo site e gostaria de agendar um horário no BemEstar.",
};

/* Horário de funcionamento. Índice 0 = domingo. */
const HORARIOS = [
  null,               // domingo
  null,               // segunda
  ["08:30", "18:00"], // terça
  ["08:30", "18:00"], // quarta
  ["08:30", "18:00"], // quinta
  ["08:30", "18:00"], // sexta
  ["08:30", "18:00"], // sábado
];
const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Contatos ---------- */
  if (CONFIG.whatsapp) {
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensagem)}`;
    $$("[data-whatsapp]").forEach((a) => {
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
    });
    const float = $("[data-float]");
    if (float) float.hidden = false;
  }
  if (CONFIG.instagram) {
    $$("[data-instagram]").forEach((a) => {
      a.href = `https://www.instagram.com/${CONFIG.instagram}/`;
      a.target = "_blank";
      a.rel = "noopener";
      a.hidden = false;
    });
  }
  if (CONFIG.telefone) {
    $$("[data-phone]").forEach((el) => {
      const link = document.createElement("a");
      link.href = `tel:+${CONFIG.whatsapp || CONFIG.telefone.replace(/\D/g, "")}`;
      link.textContent = CONFIG.telefone;
      el.replaceChildren(link);
    });
  }

  /* ---------- Menu mobile ---------- */
  const toggle = $(".menu-toggle");
  const menu = $("#menu");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("open", open);
    $(".sr-only", toggle).textContent = open ? "Fechar menu" : "Abrir menu";
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* Borda no cabeçalho ao rolar */
  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Filtro de serviços ---------- */
  const filterBtns = $$("[data-filter]");
  const cards = $$(".service-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      cards.forEach((c) => { c.hidden = f !== "todos" && c.dataset.cat !== f; });
    });
  });

  /* ---------- Aberto agora / horário de hoje ---------- */
  const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const now = new Date();
  const hoje = now.getDay();
  const minutos = now.getHours() * 60 + now.getMinutes();
  const h = HORARIOS[hoje];
  const aberto = !!h && minutos >= toMin(h[0]) && minutos < toMin(h[1]);

  let proximo = "";
  if (!aberto) {
    for (let k = 0; k < 8; k++) {
      const d = (hoje + k) % 7;
      const hd = HORARIOS[d];
      if (hd && (k > 0 || minutos < toMin(hd[0]))) {
        const quando = k === 0 ? "hoje" : k === 1 ? "amanhã" : DIAS[d];
        proximo = `${quando} às ${hd[0]}`;
        break;
      }
    }
  }

  const status = aberto ? `Aberto agora, até as ${h[1]}.` : `Fechado agora. Abre ${proximo}.`;
  $$("[data-status]").forEach((el) => { el.textContent = status; });
  $$("[data-status-short]").forEach((el) => { el.textContent = aberto ? "Aberto" : "Fechado"; });
  $$("[data-status-sub]").forEach((el) => { el.textContent = aberto ? `até as ${h[1]}` : `abre ${proximo}`; });
  if (!aberto) $$(".dot").forEach((d) => d.classList.add("closed"));
  const linhaHoje = $(`.hours tr[data-day="${hoje}"]`);
  if (linhaHoje) linhaHoje.classList.add("today");

  /* ---------- Galeria (lightbox) ---------- */
  const dialog = $(".lightbox");
  if (dialog && typeof dialog.showModal === "function") {
    const img = $("img", dialog);
    $$(".gallery-grid button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const thumb = $("img", btn);
        img.src = btn.dataset.full;
        img.alt = thumb.alt;
        dialog.showModal();
      });
    });
    $(".lightbox-close", dialog).addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  }

  /* ---------- Mapa: só carrega o Google Maps quando a pessoa pede ---------- */
  const mapBtn = $("[data-load-map]");
  if (mapBtn) {
    mapBtn.addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.src = "https://www.google.com/maps?q=" +
        encodeURIComponent("Av. Pres. Afonso Pena, 920 - Bessa, João Pessoa - PB, 58035-030") +
        "&output=embed";
      iframe.title = "Mapa com a localização do BemEstar no Bessa, João Pessoa";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      $(".map").replaceChildren(iframe);
    });
  }

  /* ---------- Ano no rodapé ---------- */
  $$("[data-year]").forEach((el) => { el.textContent = String(now.getFullYear()); });
})();
