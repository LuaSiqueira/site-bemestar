/* ==========================================================================
   BemEstar Centro de Beleza e Estética
   ========================================================================== */

/* ---------- AGENDAMENTO: um WhatsApp por especialidade ----------
   Preencha só com dígitos: 55 + DDD + número. Ex.: "5583999999999".
   Enquanto um número estiver vazio, o botão daquela especialidade
   aparece como "Em breve".                                              */
const AGENDA = {
  estetica:     { nome: "estética facial e corporal, massagem ou drenagem", whatsapp: "" },
  cilios:       { nome: "cílios",                                          whatsapp: "" },
  sobrancelhas: { nome: "sobrancelhas ou depilação",                        whatsapp: "" },
  cabelo:       { nome: "cabelo ou maquiagem",                              whatsapp: "" },
  unhas:        { nome: "manicure ou pedicure",                             whatsapp: "" },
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

  /* ---------- Botões de agendamento ---------- */
  $$("[data-agenda]").forEach((a) => {
    const item = AGENDA[a.dataset.agenda];
    if (item && item.whatsapp) {
      const msg = `Olá! Vim pelo site do BemEstar e gostaria de agendar ${item.nome}.`;
      a.href = `https://wa.me/${item.whatsapp}?text=${encodeURIComponent(msg)}`;
      a.target = "_blank";
      a.rel = "noopener";
    } else if (a.closest(".booking")) {
      a.textContent = "Em breve";
      a.classList.add("is-soon");
      a.removeAttribute("href");
      a.setAttribute("aria-disabled", "true");
    } else {
      a.href = "#agendar";
    }
  });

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

  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Aberto agora ---------- */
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
  $$("[data-status]").forEach((el) => {
    el.textContent = aberto ? `Aberto agora, até as ${h[1]}.` : `Fechado agora. Abre ${proximo}.`;
  });
  $$("[data-status-short]").forEach((el) => { el.textContent = aberto ? "Aberto agora" : "Fechado agora"; });
  $$("[data-status-sub]").forEach((el) => { el.textContent = aberto ? `até as ${h[1]}` : `abre ${proximo}`; });
  if (!aberto) $$(".dot").forEach((d) => d.classList.add("closed"));
  const linhaHoje = $(`.hours tr[data-day="${hoje}"]`);
  if (linhaHoje) linhaHoje.classList.add("today");

  /* ---------- Galeria ampliada ---------- */
  const dialog = $(".lightbox");
  if (dialog && typeof dialog.showModal === "function") {
    const img = $("img", dialog);
    $$(".gallery button").forEach((btn) => {
      btn.addEventListener("click", () => {
        img.src = btn.dataset.full;
        img.alt = $("img", btn).alt;
        dialog.showModal();
      });
    });
    $(".lightbox-close", dialog).addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  }

  /* ---------- Mapa: carrega o Google Maps só quando pedido ---------- */
  const mapBtn = $("[data-load-map]");
  if (mapBtn) {
    mapBtn.addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.src = "https://www.google.com/maps?q=" +
        encodeURIComponent("BemEstar Centro de Beleza e Estética, Av. Pres. Afonso Pena, 920 - Bessa, João Pessoa - PB") +
        "&output=embed";
      iframe.title = "Localização do BemEstar Centro de Beleza e Estética no mapa";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      $(".map").replaceChildren(iframe);
    });
  }

  $$("[data-year]").forEach((el) => { el.textContent = String(now.getFullYear()); });
})();
