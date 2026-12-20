/* ==========================================================================
   MISTER TWIN — Interactions & Accès Artiste
   Vanilla JS sans dépendance externe
   ========================================================================== */
(function () {
  "use strict";

  // 1. Header scroll state
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 18);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile drawer navigation
  const navToggle = document.querySelector(".nav-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");
  if (navToggle && mobileMenu) {
    const setMenuOpen = (open) => {
      mobileMenu.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    };
    navToggle.addEventListener("click", () => {
      setMenuOpen(!mobileMenu.classList.contains("open"));
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileMenu.classList.contains("open")) {
        setMenuOpen(false);
      }
    });
  }

  // 3. Interactive 2-Act Switcher (Sliding Pill + Atmospheric Section Shift)
  document.querySelectorAll("[data-act-group]").forEach((group) => {
    const switcher = group.querySelector(".act-switcher");
    const section = group.closest("[data-active-act]");
    const tabs = group.querySelectorAll("[data-act-target]");
    const panels = group.querySelectorAll("[data-act-panel]");

    const setAct = (target) => {
      if (!target) return;
      if (switcher) switcher.setAttribute("data-act-state", target);
      if (section) section.setAttribute("data-active-act", target);
      tabs.forEach((t) => {
        const active = t.getAttribute("data-act-target") === target;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      panels.forEach((p) => {
        p.classList.toggle("active", p.getAttribute("data-act-panel") === target);
      });
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        setAct(tab.getAttribute("data-act-target"));
      });
    });

    group.querySelectorAll("[data-act-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setAct(btn.getAttribute("data-act-jump"));
        if (switcher) switcher.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });
  });

  // 4. YouTube Lightbox Modal (youtube-nocookie.com, zero dependencies)
  let videoModal = document.getElementById("video-modal");
  if (!videoModal) {
    videoModal = document.createElement("div");
    videoModal.id = "video-modal";
    videoModal.className = "modal-backdrop";
    videoModal.setAttribute("role", "dialog");
    videoModal.setAttribute("aria-modal", "true");
    videoModal.setAttribute("aria-label", "Lecteur vidéo live");
    videoModal.innerHTML =
      '<div class="modal-dialog">' +
      '  <div class="modal-header">' +
      '    <span class="modal-title" id="video-modal-title">Extrait Live</span>' +
      '    <button type="button" class="modal-close" data-close-video aria-label="Fermer la vidéo">&times;</button>' +
      "  </div>" +
      '  <div class="video-iframe-wrap" id="video-modal-body"></div>' +
      "</div>";
    document.body.appendChild(videoModal);
  }

  const videoTitle = videoModal.querySelector("#video-modal-title");
  const videoBody = videoModal.querySelector("#video-modal-body");

  const openVideo = (videoId, title) => {
    if (!videoId) return;
    videoTitle.textContent = title || "Mister Twin — Extrait Live";
    const iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(videoId) + "?autoplay=1&rel=0&modestbranding=1";
    iframe.title = videoTitle.textContent;
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    videoBody.innerHTML = "";
    videoBody.appendChild(iframe);
    videoModal.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  const closeVideo = () => {
    videoModal.classList.remove("open");
    videoBody.innerHTML = "";
    document.body.style.overflow = "";
  };

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-video-id]");
    if (trigger) {
      e.preventDefault();
      openVideo(trigger.getAttribute("data-video-id"), trigger.getAttribute("data-video-title"));
      return;
    }
    if (e.target.closest("[data-close-video]") || e.target === videoModal) {
      closeVideo();
    }
  });

  // 5. WhatsApp & Email Booking Configurator
  const bookingForm = document.getElementById("booking-form");
  if (bookingForm) {
    const buildMessage = () => {
      const val = (id) => {
        const el = bookingForm.querySelector('[name="' + id + '"]');
        return el ? el.value.trim() : "";
      };
      const eventType = val("eventType") || "Prestation musicale";
      const lineup = val("lineup") || "À définir ensemble";
      const dateInfo = val("dateInfo") || "À préciser";
      const location = val("location") || "À préciser";
      const contactName = val("contactName") || "";
      const notes = val("notes") || "";
      const greeting = bookingForm.getAttribute("data-greeting") || "Bonjour Yves,";
      const lines = [
        greeting,
        "Je souhaite connaître vos disponibilités et tarifs pour :",
        "• Type : " + eventType,
        "• Formule : " + lineup,
        "• Date / Récurrence : " + dateInfo,
        "• Lieu / Établissement : " + location
      ];
      if (contactName) lines.push("• Contact : " + contactName);
      if (notes) lines.push("• Précisions : " + notes);
      lines.push("Merci et à très bientôt !");
      return lines.join("\n");
    };

    const sendViaWhatsApp = (phone) => {
      const cleanPhone = (phone || "33615049082").replace(/\D/g, "");
      const url = "https://wa.me/" + cleanPhone + "?text=" + encodeURIComponent(buildMessage());
      window.open(url, "_blank", "noopener,noreferrer");
    };

    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      sendViaWhatsApp(bookingForm.getAttribute("data-default-phone") || "33615049082");
    });

    bookingForm.querySelectorAll("[data-wa-phone]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sendViaWhatsApp(btn.getAttribute("data-wa-phone"));
      });
    });

    const emailBtn = bookingForm.querySelector("[data-send-email]");
    if (emailBtn) {
      emailBtn.addEventListener("click", () => {
        const recipient = "mistertwin@hotmail.fr";
        const subject = "Demande de réservation — mistertwin.com";
        const body = buildMessage();
        const mailtoUrl =
          "mailto:" + recipient +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(body);
        const gmailUrl =
          "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(recipient) +
          "&su=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(body);
        const outlookUrl =
          "https://outlook.live.com/mail/0/deeplink/compose?to=" + encodeURIComponent(recipient) +
          "&subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(body);

        // Trigger native mail client via anchor click
        const mailAnchor = document.createElement("a");
        mailAnchor.href = mailtoUrl;
        mailAnchor.style.display = "none";
        document.body.appendChild(mailAnchor);
        mailAnchor.click();
        document.body.removeChild(mailAnchor);

        // Always show immediate webmail & copy fallback (for PCs without a mailto handler)
        const escAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
        let box = bookingForm.querySelector(".email-fallback");
        if (!box) {
          box = document.createElement("div");
          box.className = "email-fallback";
          box.setAttribute("role", "region");
          box.setAttribute("aria-live", "polite");
          bookingForm.appendChild(box);
        }
        box.innerHTML =
          '<div class="email-fallback-title">Votre messagerie ne s’est pas ouverte ? Choisissez votre webmail ou copiez la demande :</div>' +
          '<div class="email-fallback-actions">' +
          '  <a class="btn btn-primary btn-sm" href="' + escAttr(gmailUrl) + '" target="_blank" rel="noopener noreferrer">Ouvrir dans Gmail ↗</a>' +
          '  <a class="btn btn-outline btn-sm" href="' + escAttr(outlookUrl) + '" target="_blank" rel="noopener noreferrer">Ouvrir dans Outlook ↗</a>' +
          '  <button type="button" class="btn btn-outline btn-sm" data-copy-email-brief>Copier l’email &amp; le message</button>' +
          "</div>" +
          '<div class="email-fallback-note">Destinataire : <strong>' + recipient + '</strong> • <a href="' + escAttr(mailtoUrl) + '" style="text-decoration:underline;color:var(--accent-light);">Réessayer l’app Mail</a></div>';
        box.scrollIntoView({ behavior: "smooth", block: "nearest" });

        const copyBriefBtn = box.querySelector("[data-copy-email-brief]");
        if (copyBriefBtn) {
          copyBriefBtn.addEventListener("click", async () => {
            const fullText = "À : " + recipient + "\nObjet : " + subject + "\n\n" + body;
            try {
              await navigator.clipboard.writeText(fullText);
              copyBriefBtn.textContent = "Copié ✓ (collez dans votre mail)";
            } catch {
              window.prompt("Copiez votre message pour " + recipient + " :", fullText);
            }
          });
        }
      });
    }
  }

  // 6. Hidden PIN-protected Artist Analytics Access (FNV-1a + xorshift32 XOR)
  const CHECK_HASH = 0xdc144687;
  const PAYLOAD = [37,118,53,41,132,61,119,206,21,230,184,8,203,81,132,141,177,18,116,139,148,112,155,135,170,50,71,154,149,162,67,199,252,195,184,56,101,69,60,94,6,188,112,147,13];

  const fnv1a = (str) => {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h >>> 0;
  };

  const decodeWithPin = (pin) => {
    let s = fnv1a("MT_STATS_" + pin) || 1;
    const out = new Uint8Array(PAYLOAD.length);
    for (let i = 0; i < PAYLOAD.length; i++) {
      s ^= (s << 13) >>> 0;
      s ^= s >>> 17;
      s ^= (s << 5) >>> 0;
      s = s >>> 0;
      out[i] = PAYLOAD[i] ^ (s & 0xff);
    }
    if (typeof TextDecoder !== "undefined") {
      return new TextDecoder("utf-8").decode(out);
    }
    return String.fromCharCode.apply(null, out);
  };

  let pinModal = document.getElementById("artist-pin-modal");
  if (!pinModal) {
    pinModal = document.createElement("div");
    pinModal.id = "artist-pin-modal";
    pinModal.className = "modal-backdrop";
    pinModal.setAttribute("role", "dialog");
    pinModal.setAttribute("aria-modal", "true");
    pinModal.setAttribute("aria-label", "Espace artiste");
    pinModal.innerHTML =
      '<div class="modal-dialog pin-dialog">' +
      '  <div style="display:flex;justify-content:flex-end;margin:-10px -8px 4px 0;">' +
      '    <button type="button" class="modal-close" data-close-pin aria-label="Fermer">&times;</button>' +
      "  </div>" +
      '  <div class="eyebrow center" style="margin-bottom:8px;">Espace Artiste</div>' +
      '  <h3 style="font-size:1.75rem;margin-bottom:6px;">Suivi d’audience</h3>' +
      '  <p style="font-size:0.86rem;">Saisissez votre code à 4 chiffres pour déverrouiller vos statistiques.</p>' +
      '  <form id="artist-pin-form" autocomplete="off">' +
      '    <input id="artist-pin-input" class="pin-input" type="password" inputmode="numeric" maxlength="4" pattern="[0-9]*" placeholder="••••" aria-label="Code PIN" />' +
      '    <div id="artist-pin-error" class="pin-error" role="alert"></div>' +
      '    <button type="submit" class="btn btn-primary btn-block">Déverrouiller</button>' +
      "  </form>" +
      '  <div id="artist-pin-result" class="pin-result">' +
      '    <a id="artist-stats-link" href="#" class="btn btn-primary btn-block">Ouvrir le suivi d’audience Umami →</a>' +
      '    <small style="color:var(--text-subtle);font-size:0.76rem;">Redirection en cours dans cette fenêtre…</small>' +
      "  </div>" +
      "</div>";
    document.body.appendChild(pinModal);
  }

  const pinForm = pinModal.querySelector("#artist-pin-form");
  const pinInput = pinModal.querySelector("#artist-pin-input");
  const pinError = pinModal.querySelector("#artist-pin-error");
  const pinResult = pinModal.querySelector("#artist-pin-result");
  const statsLink = pinModal.querySelector("#artist-stats-link");

  const openPinModal = () => {
    pinError.textContent = "";
    pinInput.value = "";
    pinResult.classList.remove("visible");
    pinForm.style.display = "block";
    statsLink.setAttribute("href", "#");
    pinModal.classList.add("open");
    document.body.style.overflow = "hidden";
    setTimeout(() => pinInput.focus(), 60);
  };

  const closePinModal = () => {
    pinModal.classList.remove("open");
    document.body.style.overflow = "";
    if (window.location.hash === "#stats" || window.location.hash === "#suivi") {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  document.addEventListener("click", (e) => {
    if (e.target.closest(".artist-access-trigger")) {
      e.preventDefault();
      openPinModal();
      return;
    }
    if (e.target.closest("[data-close-pin]") || e.target === pinModal) {
      closePinModal();
    }
  });

  const unlockWithCode = (code) => {
    if (fnv1a("MT_CHECK_" + code) !== CHECK_HASH) {
      pinError.textContent = "Code incorrect.";
      pinInput.value = "";
      pinInput.classList.remove("shake");
      void pinInput.offsetWidth;
      pinInput.classList.add("shake");
      pinInput.focus();
      return;
    }
    const url = decodeWithPin(code);
    pinError.textContent = "";
    statsLink.setAttribute("href", url);
    pinForm.style.display = "none";
    pinResult.classList.add("visible");
    window.location.href = url;
  };

  pinForm.addEventListener("submit", (e) => {
    e.preventDefault();
    unlockWithCode(pinInput.value.trim());
  });

  pinInput.addEventListener("input", () => {
    const code = pinInput.value.trim();
    if (code.length === 4 && fnv1a("MT_CHECK_" + code) === CHECK_HASH) {
      unlockWithCode(code);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (videoModal.classList.contains("open")) closeVideo();
      if (pinModal.classList.contains("open")) closePinModal();
    }
  });

  const checkHashTrigger = () => {
    if (window.location.hash === "#stats" || window.location.hash === "#suivi") {
      openPinModal();
    }
  };
  window.addEventListener("hashchange", checkHashTrigger);
  checkHashTrigger();
})();
