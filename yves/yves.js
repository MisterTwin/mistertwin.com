/* ==========================================================================
   LA LOGE PRIVÉE DE TONTON YVES — Interactions
   ========================================================================== */
(function () {
  "use strict";

  const BASE = "https://mistertwin.com";
  const toastEl = document.getElementById("toast");
  const confettiEl = document.getElementById("confetti");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let toastTimer;
  let confettiTimer;

  function showToast(msg) {
    if (!toastEl) return;
    clearTimeout(toastTimer);
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2800);
  }

  function burstGoldConfetti() {
    if (!confettiEl || reducedMotion.matches) return;
    clearTimeout(confettiTimer);
    const colors = ["#C9A461", "#F0D59B", "#FAF4E8", "#D4AF37", "#8B6930"];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 46; i++) {
      const s = document.createElement("span");
      s.style.setProperty("--x", (Math.random() * 100).toFixed(1) + "%");
      s.style.setProperty("--size", (6 + Math.random() * 10).toFixed(0) + "px");
      s.style.setProperty("--c", colors[i % colors.length]);
      s.style.setProperty("--dx", (Math.random() * 220 - 110).toFixed(0) + "px");
      s.style.setProperty("--rot", (360 + Math.random() * 720).toFixed(0) + "deg");
      s.style.setProperty("--dur", (1.2 + Math.random() * 1.0).toFixed(2) + "s");
      s.style.setProperty("--del", (Math.random() * 0.25).toFixed(2) + "s");
      frag.appendChild(s);
    }
    confettiEl.replaceChildren(frag);
    confettiTimer = setTimeout(() => confettiEl.replaceChildren(), 2700);
  }

  async function copyUrl(pathOrUrl, btn) {
    const fullUrl = new URL(pathOrUrl, BASE).href;
    try {
      await navigator.clipboard.writeText(fullUrl);
      showToast("Lien copié ✓ " + fullUrl.replace("https://", ""));
      if (btn) {
        const old = btn.textContent;
        btn.textContent = "Copié ✓";
        setTimeout(() => {
          btn.textContent = old;
        }, 1800);
      }
    } catch {
      window.prompt("Copie ce lien :", fullUrl);
    }
  }

  async function shareUrl(pathOrUrl, title, text) {
    const fullUrl = new URL(pathOrUrl, BASE).href;
    const message = text ? text + " " + fullUrl : fullUrl;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: title || "Mister Twin", text: text || "", url: fullUrl });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    const wa = "https://wa.me/?text=" + encodeURIComponent(message);
    window.open(wa, "_blank", "noopener,noreferrer");
  }

  // 1. Chameleon 3-World Switcher
  const chameleonSection = document.querySelector(".chameleon-section");
  const worldThemes = {
    crooner: {
      glow1: "rgba(201, 164, 97, 0.24)",
      glow2: "rgba(145, 92, 42, 0.14)",
      accent: "#F0D59B",
      border: "rgba(201, 164, 97, 0.48)"
    },
    simha: {
      glow1: "rgba(56, 118, 224, 0.30)",
      glow2: "rgba(212, 175, 55, 0.18)",
      accent: "#F2D675",
      border: "rgba(212, 175, 55, 0.50)"
    },
    seniors: {
      glow1: "rgba(232, 212, 174, 0.22)",
      glow2: "rgba(154, 115, 50, 0.16)",
      accent: "#EBD5A7",
      border: "rgba(218, 192, 142, 0.48)"
    }
  };

  function activateWorld(id) {
    document.querySelectorAll("[data-world-tab]").forEach((tab) => {
      const active = tab.getAttribute("data-world-tab") === id;
      tab.setAttribute("aria-pressed", String(active));
      const card = tab.closest("[data-world-card]");
      if (card) {
        card.classList.toggle("is-active", active);
        const hint = card.querySelector(".world-tab-hint");
        if (hint) {
          hint.textContent = active ? "Aperçu affiché ✓" : "Voir l’aperçu ↓";
        }
      }
    });
    document.querySelectorAll("[data-world-panel]").forEach((panel) => {
      panel.classList.toggle("is-active", panel.getAttribute("data-world-panel") === id);
    });
    const t = worldThemes[id];
    if (chameleonSection && t) {
      chameleonSection.style.setProperty("--stage-glow-1", t.glow1);
      chameleonSection.style.setProperty("--stage-glow-2", t.glow2);
      chameleonSection.style.setProperty("--stage-accent", t.accent);
      chameleonSection.style.setProperty("--stage-border", t.border);
    }
  }

  document.querySelectorAll("[data-world-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      activateWorld(tab.getAttribute("data-world-tab"));
    });
  });
  activateWorld("crooner");

  // 2. Persona Quick-Send Launcher ("Qui as-tu en face de toi ?")
  const personas = {
    resto: {
      path: "/restaurants/",
      title: "Spécial Restaurants, Brasseries & Hôtels",
      desc: "Vend la formule 2-en-1 (Crooner feutré à 20h → Soul/80s & DJ à 22h30), le volume maîtrisé et la fiche technique 2 m².",
      msg: "Bonjour, voici ma présentation spéciale restaurants & hôtels (dîner crooner live + fin de soirée festive & DJ) :"
    },
    general: {
      path: "/",
      title: "Vitrine Principale — Mister Twin",
      desc: "Idéal pour un premier contact général : ta voix, tes vidéos 2025–2026 et le concept 2 temps en Noir & Or.",
      msg: "Bonjour, voici mon nouveau site pour découvrir ma voix et mes soirées live Crooner & DJ :"
    },
    mariage: {
      path: "/mariages/",
      title: "Mariages Chic & Options Musiciens",
      desc: "Vin d’honneur jazz crooner, ouverture de bal live, DJ dancefloor et options saxophoniste / piano.",
      msg: "Bonjour, voici ma page dédiée aux mariages (vin d’honneur crooner live, options musiciens & DJ soirée) :"
    },
    simha: {
      path: "/simha/",
      title: "Portail Communautaire — Univers Simha",
      desc: "La porte d’entrée qui regroupe tout : mariages juifs, bar-mitzvahs, croisières Pessah, Israël et Les Twin Brothers.",
      msg: "Bonjour, voici notre portail dédié aux mariages, bar-mitzvahs, séjours de Pessah et événements France / Israël :"
    },
    mariagejuif: {
      path: "/mariage-juif/",
      title: "Mariages Juifs, Houppa & Henné",
      desc: "Houppa chantée en live, Hora, Hassidique, Mizrahi, Oriental, Henné et Chabbat Hatan.",
      msg: "Bonjour, voici notre page dédiée aux mariages juifs (Houppa live, Hora, Mizrahi, Henné & soirée dansante) :"
    },
    barmitzva: {
      path: "/barmitzva/",
      title: "Bar-Mitzva & Bat-Mitzva",
      desc: "Tefillins, Seoudat Mitzva, entrée scénarisée du jeune et piste de danse intergénérationnelle.",
      msg: "Bonjour, voici notre présentation spéciale Bar-Mitzva & Bat-Mitzva (Seoudat Mitzva & grande soirée) :"
    },
    croisiere: {
      path: "/croisieres/",
      title: "Croisières Casher & Séjours de Pessah",
      desc: "Conçu pour les tour-opérateurs : 8 à 12 soirées à thème renouvelées jusqu’à la Mimouna (Signature Kosher, Kangourou Prestige).",
      msg: "Bonjour, voici ma présentation spéciale croisières casher et séjours de Pessah / été / ski :"
    },
    israel: {
      path: "/israel/",
      title: "Événements en Israël (Duo Twin Brothers & Musiciens)",
      desc: "Met en avant la formule Duo Les Twin Brothers réunis + musiciens live sur place en Israël (un seul vol depuis la France, et un lien discret vers Frédéric).",
      msg: "Bonjour, voici notre page dédiée aux événements francophones en Israël (Les Twin Brothers réunis & musiciens live sur place) :"
    },
    frederic: {
      path: "https://frederic.mistertwin.com/",
      title: "Page Solo Trilingue de Frédéric en Israël (FR / EN / עברית)",
      desc: "Mini-site autonome 100 % dédié à Frédéric (DJ Live, chanteur, tradition & fêtes juives, Shomer Chabbat, 054-909-3496) avec switch FR / EN / hébreu RTL.",
      msg: "Bonjour, voici la page officielle de mon frère Frédéric Azoulay (DJ Live & chanteur en Israël — FR / EN / עברית) :"
    },
    twins: {
      path: "/twins/",
      title: "Duo Les Twin Brothers (Yves & Frédéric)",
      desc: "Pour les grandes occasions qui veulent les deux frères réunis sur scène (+ musiciens en option).",
      msg: "Bonjour, voici la page officielle du duo Les Twin Brothers (Yves & Frédéric Azoulay) :"
    },
    seniors: {
      path: "/seniors/",
      title: "EHPAD, Résidences Seniors & CCAS",
      desc: "Vitrine lumineuse et rassurante : GUSO en 5 min, séance découverte, forfaits 6/10 anniversaires, fiche A4 imprimable.",
      msg: "Bonjour, voici ma présentation dédiée aux animations musicales en EHPAD, résidences seniors et CCAS (avec fiche A4 imprimable) :"
    }
  };

  let currentPersonaKey = "resto";
  const lUrl = document.getElementById("launcher-url");
  const lTitle = document.getElementById("launcher-title");
  const lDesc = document.getElementById("launcher-desc");
  const lMsg = document.getElementById("launcher-msg");
  const lOpen = document.getElementById("launcher-open");
  const lCopy = document.getElementById("launcher-copy");
  const lShare = document.getElementById("launcher-share");

  function selectPersona(key) {
    const p = personas[key];
    if (!p) return;
    currentPersonaKey = key;
    document.querySelectorAll("[data-persona]").forEach((btn) => {
      const active = btn.getAttribute("data-persona") === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    const full = new URL(p.path, BASE).href;
    if (lUrl) lUrl.textContent = full.replace("https://", "");
    if (lTitle) lTitle.textContent = p.title;
    if (lDesc) lDesc.textContent = p.desc;
    if (lMsg) lMsg.textContent = "« " + p.msg + " " + full + " »";
    if (lOpen) lOpen.setAttribute("href", p.path);
  }

  document.querySelectorAll("[data-persona]").forEach((btn) => {
    btn.addEventListener("click", () => selectPersona(btn.getAttribute("data-persona")));
  });

  if (lCopy) {
    lCopy.addEventListener("click", () => copyUrl(personas[currentPersonaKey].path, lCopy));
  }
  if (lShare) {
    lShare.addEventListener("click", () => {
      const p = personas[currentPersonaKey];
      shareUrl(p.path, p.title, p.msg);
    });
  }
  selectPersona("resto");

  // 3. Global delegated copy & share handlers
  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy-path]");
    if (copyBtn) {
      e.preventDefault();
      copyUrl(copyBtn.getAttribute("data-copy-path"), copyBtn);
      return;
    }

    const shareBtn = e.target.closest("[data-share-path]");
    if (shareBtn) {
      e.preventDefault();
      shareUrl(
        shareBtn.getAttribute("data-share-path"),
        shareBtn.getAttribute("data-share-title"),
        shareBtn.getAttribute("data-share-msg")
      );
      return;
    }

    if (e.target.closest("[data-celebrate]")) {
      burstGoldConfetti();
    }
  });

  // 4. Subtle first-visit confetti celebration on hero reveal button
  const revealBtn = document.getElementById("reveal-btn");
  if (revealBtn) {
    revealBtn.addEventListener("click", () => {
      burstGoldConfetti();
    });
  }
})();
