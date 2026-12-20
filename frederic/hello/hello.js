/* ==========================================================================
   ESPACE PRIVÉ DE TONTON FRED — /frederic/hello/
   Self-contained Interactions (Dynamic Domain + Trilingual Preview + Email Fallback)
   ========================================================================== */
(function () {
  "use strict";

  const FRED_BASE = new URL("../", window.location.href).href;
  const KEVIN_EMAIL = "azoulay.kevin@gmail.com";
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
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2800);
  }

  function burstConfetti() {
    if (!confettiEl || reducedMotion.matches) return;
    clearTimeout(confettiTimer);
    const colors = ["#DFB753", "#F8DF94", "#38BDF8", "#22C55E", "#FFFFFF"];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 44; i++) {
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

  function resolveFredUrl(query) {
    return query ? FRED_BASE + query : FRED_BASE;
  }

  async function copyText(text, btn, toastLabel) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(toastLabel || ("Copié ✓ " + text));
      if (btn) {
        const old = btn.textContent;
        btn.textContent = "Copié ✓";
        setTimeout(() => { btn.textContent = old; }, 1800);
      }
    } catch (err) {
      window.prompt("Copie :", text);
    }
  }

  async function shareFredUrl(query, title, msg) {
    const fullUrl = resolveFredUrl(query);
    const fullMsg = msg ? msg + " " + fullUrl : fullUrl;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: title || "Frédéric Azoulay — DJ Live Israël", text: msg || "", url: fullUrl });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    window.open("https://wa.me/?text=" + encodeURIComponent(fullMsg), "_blank", "noopener,noreferrer");
  }

  // Live miniature preview of the single smart page across FR / HE (RTL) / EN
  const previews = {
    fr: {
      dir: "ltr",
      bar: "mistertwin.com/frederic/",
      badge: "Auto • FR",
      brand: "FRÉDÉRIC AZOULAY",
      nav: ["Simhas", "Vidéos", "Contact"],
      kicker: "Jérusalem • Netanya • Tel-Aviv • Tout Israël",
      title: "Votre Simha en Israël : <em style='color:#F8DF94;'>DJ Live</em>, chant &amp; traditions.",
      copy: "Sur scène depuis 1992, installé en Israël depuis 2008. Houppa live, Bar-Mitzva, Henné, Galas casher &amp; Piano-Bar.",
      btn1: "WhatsApp 054-909-3496",
      btn2: "Appeler",
      tags: ["בס״ד • Shomer Chabbat", "6 vidéos @azoulayfrederic", "Détection auto FR"]
    },
    he: {
      dir: "rtl",
      bar: "mistertwin.com/frederic/?lang=he",
      badge: "עברית • RTL",
      brand: "פרדריק אזולאי",
      nav: ["שמחות", "סרטונים", "יצירת קשר"],
      kicker: "ירושלים • נתניה • תל אביב • כל הארץ",
      title: "השמחה שלכם בישראל: <em style='color:#F8DF94;font-style:normal;'>דיג׳יי לייב</em>, זמר ונשמה יהודית.",
      copy: "על הבמות מאז 1992 ופועל בישראל מאז 2008. חתונות, חופה לייב, בר מצווה, חינה, הקפות שניות וערבי גאלה למהדרין.",
      btn1: "וואטסאפ 054-909-3496",
      btn2: "חייגו עכשיו",
      tags: ["בס״ד • שומר שבת", "6 סרטונים מהערוץ", "פריסה מלאה מימין לשמאל"]
    },
    en: {
      dir: "ltr",
      bar: "mistertwin.com/frederic/?lang=en",
      badge: "EN • LTR",
      brand: "FRÉDÉRIC AZOULAY",
      nav: ["Events", "Videos", "Contact"],
      kicker: "Jerusalem • Netanya • Tel Aviv • Nationwide",
      title: "Your Simcha in Israel: <em style='color:#F8DF94;'>Live DJ Energy</em> &amp; Soulful Vocals.",
      copy: "On stage since 1992, based in Israel since 2008. Jewish weddings, live Chuppa, Bar/Bat Mitzvahs, Henna &amp; Kosher Galas.",
      btn1: "WhatsApp 054-909-3496",
      btn2: "Call Israel",
      tags: ["בס״ד • Shabbat Observant", "6 YouTube Live Clips", "English Form"]
    }
  };

  const barEl = document.getElementById("mock-bar");
  const badgeEl = document.getElementById("mock-badge");
  const bodyEl = document.getElementById("mock-body");
  const brandEl = document.getElementById("mock-brand");
  const navEl = document.getElementById("mock-nav-links");
  const kickerEl = document.getElementById("mock-kicker");
  const titleEl = document.getElementById("mock-title");
  const copyEl = document.getElementById("mock-copy");
  const btn1El = document.getElementById("mock-btn1");
  const btn2El = document.getElementById("mock-btn2");
  const stripEl = document.getElementById("mock-strip");

  function setPreview(lang) {
    const p = previews[lang];
    if (!p) return;
    document.querySelectorAll("[data-preview-lang]").forEach((btn) => {
      const active = btn.getAttribute("data-preview-lang") === lang;
      btn.setAttribute("aria-pressed", String(active));
      const chip = btn.closest(".lang-chip");
      if (chip) chip.classList.toggle("is-active", active);
    });
    if (barEl) barEl.textContent = p.bar;
    if (badgeEl) badgeEl.textContent = p.badge;
    if (bodyEl) bodyEl.setAttribute("dir", p.dir);
    if (brandEl) brandEl.textContent = p.brand;
    if (navEl) navEl.innerHTML = p.nav.map((x) => "<span>" + x + "</span>").join("");
    if (kickerEl) kickerEl.textContent = p.kicker;
    if (titleEl) titleEl.innerHTML = p.title;
    if (copyEl) copyEl.textContent = p.copy;
    if (btn1El) btn1El.textContent = p.btn1;
    if (btn2El) btn2El.textContent = p.btn2;
    if (stripEl) {
      stripEl.innerHTML = p.tags
        .map((tag, i) => '<span class="mock-tag" style="' + (i === 0 ? "background:rgba(223,183,83,0.18);color:#F8DF94;" : "background:rgba(56,189,248,0.14);color:#E0F2FE;") + '">' + tag + "</span>")
        .join("");
    }
  }

  document.querySelectorAll("[data-preview-lang]").forEach((btn) => {
    btn.addEventListener("click", () => setPreview(btn.getAttribute("data-preview-lang")));
  });
  setPreview("fr");

  // "Mail Fleuve" button with immediate Gmail / Outlook / Copy fallback (same reliability as rest of site)
  const emailKevinBtn = document.querySelector("[data-email-kevin]");
  if (emailKevinBtn) {
    emailKevinBtn.addEventListener("click", () => {
      const subject = "Modifs / ajouts pour ma page mistertwin.com/frederic";
      const body =
        "Salut Kévin,\n\n" +
        "Voici tout ce que je voudrais changer ou ajouter sur ma page :\n\n" +
        "1. Textes / infos :\n- \n\n" +
        "2. Photos / vidéos (avec une petite ligne de contexte pour chacune) :\n- \n\n" +
        "3. Autres idées :\n- \n\n" +
        "Merci !\nFrédéric";

      const mailtoUrl =
        "mailto:" + KEVIN_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      const gmailUrl =
        "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(KEVIN_EMAIL) +
        "&su=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      const outlookUrl =
        "https://outlook.live.com/mail/0/deeplink/compose?to=" + encodeURIComponent(KEVIN_EMAIL) +
        "&subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      const a = document.createElement("a");
      a.href = mailtoUrl;
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      const card = emailKevinBtn.closest(".note-card");
      if (!card) return;
      const escAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
      let box = card.querySelector(".email-fallback");
      if (!box) {
        box = document.createElement("div");
        box.className = "email-fallback";
        box.setAttribute("role", "region");
        box.setAttribute("aria-live", "polite");
        card.appendChild(box);
      }
      box.innerHTML =
        '<div class="email-fallback-title">Ta messagerie ne s’est pas ouverte ? Choisis ton webmail ou copie l’adresse :</div>' +
        '<div class="email-fallback-actions">' +
        '  <a class="btn btn-gold btn-sm" href="' + escAttr(gmailUrl) + '" target="_blank" rel="noopener noreferrer">Ouvrir dans Gmail ↗</a>' +
        '  <a class="btn btn-electric btn-sm" href="' + escAttr(outlookUrl) + '" target="_blank" rel="noopener noreferrer">Ouvrir dans Outlook ↗</a>' +
        '  <button type="button" class="btn btn-ghost btn-sm" data-copy-text="' + KEVIN_EMAIL + '">Copier ' + KEVIN_EMAIL + "</button>" +
        "</div>" +
        '<div class="email-fallback-note">Destinataire : <strong>' + KEVIN_EMAIL + '</strong> • <a href="' + escAttr(mailtoUrl) + '" style="text-decoration:underline;color:#93C5FD;">Réessayer l’app Mail</a></div>';
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  document.addEventListener("click", (e) => {
    const copyFred = e.target.closest("[data-copy-fred]");
    if (copyFred) {
      e.preventDefault();
      const q = copyFred.getAttribute("data-copy-fred") || "";
      const full = resolveFredUrl(q);
      copyText(full, copyFred, "Lien copié ✓ " + full.replace(/^https?:\/\//, ""));
      return;
    }

    const shareFred = e.target.closest("[data-share-fred]");
    if (shareFred) {
      e.preventDefault();
      shareFredUrl(
        shareFred.getAttribute("data-share-fred") || "",
        shareFred.getAttribute("data-share-title") || "",
        shareFred.getAttribute("data-share-msg") || ""
      );
      return;
    }

    const copyRaw = e.target.closest("[data-copy-text]");
    if (copyRaw) {
      e.preventDefault();
      const val = copyRaw.getAttribute("data-copy-text");
      copyText(val, copyRaw, "Copié ✓ " + val);
      return;
    }

    if (e.target.closest("[data-celebrate]")) {
      burstConfetti();
    }
  });

  const revealBtn = document.getElementById("reveal-btn");
  if (revealBtn) {
    revealBtn.addEventListener("click", () => burstConfetti());
  }
})();
