/* ==========================================================================
   FRÉDÉRIC AZOULAY — Trilingual Engine (FR / EN / עברית RTL) + Booking + Umami PIN
   ========================================================================== */
(function () {
  "use strict";

  const PHONE_WA = "972549093496";
  const EMAIL = "fredericazoulay@hotmail.com";

  const i18n = {
    fr: {
      dir: "ltr",
      title: "Frédéric Azoulay — DJ Live, Chanteur & Animateur en Israël | Mariages, Bar-Mitzva, Galas",
      metaDesc: "Frédéric Azoulay (ex-Twin Brothers) : DJ Live, chanteur et animateur trilingue en Israël pour mariages, houppa, bar-mitzvah, henné, galas communautaires casher et soirées piano-bar.",
      brandName: "FRÉDÉRIC AZOULAY",
      brandSub: "DJ Live • Chanteur • Israël",
      navEvents: "Simhas",
      navVideos: "Vidéos",
      navFormulas: "Formules",
      navValues: "Traditions",
      navCities: "Israël",
      navContact: "Contact",
      headerCta: "WhatsApp",
      originBadge: "Installé en Israël depuis 2008 • 054-909-3496",
      heroEyebrow: "Jérusalem • Netanya • Tel-Aviv • Ashdod • Ashkelon • Tout Israël",
      heroH1: "Votre Simha en Israël : <em>l’énergie d’un DJ Live</em>, la voix d’un chanteur &amp; l’âme de nos traditions.",
      heroLead: "Sur scène depuis <strong>1992</strong> (co-fondateur des <strong>Twin Brothers</strong>) et installé en Israël depuis <strong>2008</strong>. DJ, chanteur et animateur trilingue — de l’émotion d’une <strong>Houppa chantée en live</strong> jusqu’à un dancefloor enflammé : <em>la garantie d’une soirée inoubliable</em>.",
      heroWaBtn: "WhatsApp Direct • 054-909-3496",
      heroCallBtn: "Appeler • 054-909-3496",
      badge1: "DJ Live + Chant + Animation FR / HE / EN",
      badge2: "Installé en Israël • Sans billet d’avion",
      badge3: "Shomer Chabbat & ambiances casher / mehadrin",
      stageName: "DJ Fred — Frédéric Azoulay",
      stageSub: "from Les Twin Brothers • DJ Live & Chanteur",

      eventsEyebrow: "Toutes Vos Simhas & Soirées en Israël",
      eventsH2: "Des moments d’émotion <em>et une piste pleine jusqu’au bout</em>",
      eventsSub: "Chaque célébration a son rythme, ses usages et ses générations : un accompagnement sur mesure du premier chant jusqu’au dernier rappel.",
      ev1Badge: "Hatouna & Houppa",
      ev1Title: "Mariages Juifs & Houppa Live",
      ev1Desc: "Chant live à la Houppa, entrée triomphale des mariés, Hora & Hassidique, Mizrahi, Oriental, Disco/Funk, années 80 et hits israéliens & internationaux.",
      ev2Badge: "Kotel & Oulam",
      ev2Title: "Bar-Mitzva & Bat-Mitzva",
      ev2Desc: "Du Kotel à Jérusalem jusqu’à votre salle : entrée scénarisée, animation trilingue pour fédérer famille d’Israël et invités venus de France ou de l’étranger.",
      ev3Badge: "Famille & Tradition",
      ev3Title: "Henné, Chabbat Hatan & Brit Mila",
      ev3Desc: "Musique marocaine, tunisienne, andalouse, piyoutim festifs et grands classiques israéliens — aussi pour vos anniversaires et réceptions privées.",
      ev4Badge: "Galas & Résidences",
      ev4Title: "Galas Casher, Piano-Bar & Karaoké",
      ev4Desc: "Soirées communautaires Lemehadrin, Les Nuits Musicales & Piano-Bar à Netanya (Néomi), galas à Ashdod, Ashkelon & Rishon Letzion, +54 000 titres karaoké.",

      videosEyebrow: "En Images & En Live",
      videosH2: "Ambiances réelles <em>en Israël</em>",
      videosSub: "Cliquez sur un extrait pour découvrir l’énergie de la piste, la voix en live et les moments de simha captés sur sa chaîne YouTube.",
      v1Tag: "Dancefloor Simha",
      v1Title: "Ambiance Dancefloor & Bar-Mitzva",
      v1Desc: "Énergie maximale sur la piste : « La garantie d’une soirée inoubliable » (מובטח לכם ערב בלתי נשכח).",
      v2Tag: "Chant Live",
      v2Title: "My Way — Chant Live au Micro",
      v2Desc: "La touche vocale crooner de Frédéric devant sa cabine DJ : classe et émotion.",
      v3Tag: "Simhat Torah • Ofra",
      v3Title: "Hakafot Shniyot à Ofra",
      v3Desc: "Fête communautaire de Simhat Torah en Israël : joie, ferveur et communion.",
      v4Tag: "Jérusalem • Bar-Mitzva",
      v4Title: "Bar-Mitzva face aux Pierres de Jérusalem",
      v4Desc: "Célébration en plein air, émotion familiale et joie traditionnelle en Terre d’Israël.",
      v5Tag: "Henné & Oriental",
      v5Title: "Soirée Henné — DJ Live & Chanteur",
      v5Desc: "Rythmes marocains, tunisiens, orientaux et ambiance de fête familiale.",
      v6Tag: "Mariage & Houppa",
      v6Title: "Réussir votre Mariage en Israël",
      v6Desc: "De la Houppa aux derniers rappels : un show musical complet en solo ou avec musiciens.",
      videosMoreBtn: "Voir toute la chaîne YouTube (@azoulayfrederic) ↗",

      formulasEyebrow: "Formules à la Carte en Israël",
      formulasH2: "Solo DJ Live, <em>avec musiciens</em> ou en duo",
      f1Badge: "Formule Phare",
      f1Title: "DJ Live + Chanteur + Animateur",
      f1Desc: "La double casquette complète : mix DJ professionnel, chant live au micro et animation chaleureuse en français, hébreu et anglais sans aucun temps mort.",
      f1Li1: "Sono & console DJ autonomes adaptées à votre salle",
      f1Li2: "Chant live (Houppa, dîner, piano-bar, hits festifs)",
      f1Li3: "Contact direct en Israël, zéro frais d’avion",
      f2Badge: "Live Sur Mesure",
      f2Title: "DJ Live + Musiciens & Chanteurs à la carte",
      f2Desc: "Sublimez votre réception avec la formule DJ Live accompagnée de musiciens et chanteurs professionnels basés en Israël, choisis selon l’ambiance souhaitée.",
      f2Li1: "Saxophoniste live (cocktail, dîner & dancefloor)",
      f2Li2: "Violoniste (Houppa, entrée des mariés & oriental)",
      f2Li3: "Darbouka / percussions, clavier ou guitare",
      f3Badge: "Édition Spéciale",
      f3Title: "Les Twin Brothers Réunis",
      f3Desc: "Pour les très grandes occasions en Israël, réunissez Frédéric et son frère jumeau Yves Azoulay sur scène : deux voix, deux fois plus d’énergie.",
      f3Li1: "Un seul déplacement (Frédéric est déjà sur place)",
      f3Li2: "Show vocal & complice des deux frères jumeaux",
      f3Link: "Voir la page Duo Twin Brothers →",

      tradEyebrow: "Identité & Savoir-Faire",
      tradH2: "Tradition juive &amp; sens de la fête, <em>en toute élégance</em>",
      tradSub: "Animer une simha en Israël demande bien plus qu’une playlist : c’est connaître les moments sacrés, respecter les valeurs de chaque famille et unir tous les invités.",
      t1Title: "Respect total de Chabbat & des fêtes",
      t1Desc: "Prestations en semaine, Motzaei Chabbat, Hol HaMoed, Hakafot Shniyot (Simhat Torah), Hanoucca, Pourim, Lag BaOmer et Yom HaAtsmaout — dans le respect strict des horaires et traditions.",
      t2Title: "Adapté à chaque niveau (mixte ou séparé / Mehadrin)",
      t2Desc: "Habitué des réceptions familiales, traditionnelles comme des galas casher Lemehadrin (Rav Mahfoud, Rav Landau, Rabanout) : piste séparée (Mehitsa) ou mixte, répertoire choisi avec soin.",
      t3Title: "Pont culturel France • Israël • Anglo",
      t3Desc: "Animation naturelle en français, hébreu et anglais pour que les Olim, les sabras et la famille venue de l’étranger dansent ensemble du début à la fin.",
      repTitle: "Un répertoire 100 % sur mesure",
      repSub: "Construit avec vous avant le jour J et ajusté en direct à l’énergie de la piste :",
      g1: "Hassidique & Hora",
      g2: "Mizrahi Dati & Ishay Ribo",
      g3: "Houppa, Vezakeni & Piyoutim",
      g4: "Oriental & Henné",
      g5: "Crooner & Variété Française",
      g6: "Disco / Funk / Années 80",
      g7: "Pop & Club International",
      g8: "Piano-Bar & Lounge",
      karaokeTitle: "Bonus Soirées & Galas : +54 000 titres Karaoké Live",
      karaokeDesc: "Idéal pour les soirées communautaires, anniversaires, séjours et événements d’entreprise en hébreu, français et anglais.",

      citiesEyebrow: "Présence sur Tout le Territoire",
      citiesH2: "En direct de <em>votre ville en Israël</em>",
      citiesSub: "Déplacements dans tout le pays pour vos oulamim, jardins de réception, hôtels, restaurants casher et rooftops.",
      c1: "Jérusalem & Kotel",
      c2: "Binyamin & Judée-Samarie",
      c3: "Netanya (Les Nuits Musicales)",
      c4: "Tel-Aviv & Herzliya",
      c5: "Ashdod (Opéra / Adama)",
      c6: "Ashkelon (Marina)",
      c7: "Rishon Letzion",
      c8: "Raanana & Modiin",
      c9: "Césarée & Haïfa",
      c10: "Eilat",
      twinsBannerText: "Vous organisez une réception en <strong>France</strong> ou une <strong>croisière de Pessah</strong> ? Retrouvez Yves Azoulay et le portail franco-israélien.",
      twinsBannerBtn: "Portail France & Simha →",

      contactEyebrow: "Réservation Directe Israël",
      contactH2: "Vérifiez votre date <em>avec Frédéric</em>",
      contactSub: "Réponse rapide par WhatsApp, téléphone ou email — directement avec Frédéric en Israël, sans intermédiaire.",
      cardWaTitle: "WhatsApp Direct Israël",
      cardWaSub: "Réponse rapide • 054-909-3496",
      cardWaBadge: "WhatsApp IL",
      cardTelTitle: "Téléphone Direct",
      cardTelSub: "Appel depuis Israël : 054-909-3496",
      cardTelBadge: "Appeler",
      cardMailTitle: "Email Direct",
      cardMailSub: "fredericazoulay@hotmail.com",
      cardMailBadge: "Email",
      cardYtTitle: "Chaîne YouTube Officielle",
      cardYtSub: "@azoulayfrederic — Extraits Live & Simhas",
      cardYtBadge: "YouTube",
      cardIgTitle: "Instagram Officiel",
      cardIgSub: "@frederic.azoulay — Reels & Galas",
      cardIgBadge: "Instagram",
      cardFbTitle: "Page Facebook DJ",
      cardFbSub: "Frederic Azoulay - DJ (Twin Brothers)",
      cardFbBadge: "Facebook",

      formTitle: "Préparez votre demande en 30 secondes",
      formSub: "Votre message se prépare automatiquement en français pour WhatsApp ou Email.",
      lblEvent: "Type d’événement",
      lblLineup: "Formule souhaitée",
      lblStyle: "Ambiance / Format",
      lblDate: "Date souhaitée",
      lblLocation: "Ville / Salle (Oulam)",
      lblName: "Votre nom",
      lblNotes: "Invités, musiques & précisions",
      phDate: "Ex : 18 août 2027",
      phLocation: "Ex : Jérusalem, Netanya, Ashdod…",
      phName: "Nom de la famille ou organisateur",
      phNotes: "Ex : 180 invités FR/IL, Houppa live, Mizrahi + 80s + Hassidique…",
      optEv1: "Mariage / Houppa",
      optEv2: "Bar-Mitzva / Bat-Mitzva",
      optEv3: "Henné / Chabbat Hatan / Brit Mila",
      optEv4: "Gala communautaire / Piano-Bar / Karaoké",
      optEv5: "Anniversaire / Soirée privée",
      optLin1: "Frédéric Solo (DJ Live + Chant + Animation)",
      optLin2: "DJ Live + Musiciens israéliens à la carte",
      optLin3: "Duo Les Twin Brothers (Frédéric & Yves)",
      optSty1: "Festif mixte (FR / Israélien / Mizrahi / 80s)",
      optSty2: "Traditionnel & Hassidique / Mizrahi",
      optSty3: "Piste séparée / Mehadrin (Mehitsa)",
      optSty4: "Piano-Bar, Gala casher & Karaoké",
      btnSendWa: "Envoyer sur WhatsApp →",
      btnSendEmail: "Envoyer par Email",

      faq1Q: "Frédéric est-il uniquement DJ ou chante-t-il aussi en live ?",
      faq1A: "Les deux ! C’est sa grande force : il assure le mix DJ toute la soirée, chante en live sur les temps forts (Houppa, piano-bar, grands classiques français, israéliens et orientaux) et anime votre salle au micro en français, hébreu et anglais.",
      faq2Q: "Peut-on adapter la soirée à un cadre religieux ou Mehadrin ?",
      faq2A: "Oui, absolument. Frédéric est Shomer Chabbat et habitué des réceptions familiales traditionnelles comme des galas casher Lemehadrin : choix musical soigné, respect des horaires, piste séparée (Mehitsa) ou mixte selon vos souhaits.",
      faq3Q: "Faut-il prévoir un billet d’avion ou du matériel particulier ?",
      faq3A: "Non pour sa prestation solo ! Frédéric vit et travaille directement en Israël (054-909-3496). Il se déplace dans tout le pays et coordonne la sonorisation directement avec votre oulam ou votre organisateur.",

      footerTagline: "DJ Live, chanteur et animateur trilingue en Israël — plus de 30 ans d’expérience pour vos mariages, bar-mitzvahs, hennés et galas communautaires.",
      footerCol1: "Contact Direct Israël",
      footerCol2: "France & Les Twin Brothers",
      footerFranceLink: "Événements en France, Suisse & Duo Twin Brothers →",
      footerIsraelDualLink: "Page Israël (Duo Twin Brothers & Musiciens)",
      footerIgArchive: "Instagram Archives (@azoulay.frederic)",
      footerCopyText: "2026 Frédéric Azoulay — DJ Live Israël",
      stickyCall: "Appeler",
      stickyWa: "WhatsApp Direct",

      // Dynamic message & fallback UI strings
      waGreeting: "Bonjour Frédéric,",
      waIntro: "Je souhaite connaître vos disponibilités et tarifs pour un événement en Israël :",
      waF1: "• Événement : ",
      waF2: "• Formule : ",
      waF3: "• Ambiance : ",
      waF4: "• Date : ",
      waF5: "• Ville / Salle : ",
      waF6: "• Contact : ",
      waF7: "• Précisions : ",
      waEnd: "Merci et à très bientôt !",
      waTbd: "À préciser",
      mailSubject: "Demande de réservation Israël — Frédéric Azoulay DJ Live",
      fbTitle: "Votre messagerie ne s’est pas ouverte ? Choisissez votre webmail ou copiez la demande :",
      fbGmail: "Ouvrir dans Gmail ↗",
      fbOutlook: "Ouvrir dans Outlook ↗",
      fbCopy: "Copier l’email & le message",
      fbCopied: "Copié ✓ (collez dans votre mail)",
      fbNote: "Destinataire :",
      fbRetry: "Réessayer l’app Mail",
      waQuickHero: "Bonjour Frédéric, je vous contacte pour connaître vos disponibilités en Israël."
    },

    en: {
      dir: "ltr",
      title: "Frédéric Azoulay — Live DJ, Singer & MC in Israel | Jewish Weddings, Bar Mitzvahs & Galas",
      metaDesc: "Frédéric Azoulay (from Les Twin Brothers): Live DJ, vocalist & trilingual MC based in Israel for Jewish weddings, Chuppa, Bar/Bat Mitzvahs, Henna, kosher community galas & piano-bar nights.",
      brandName: "FRÉDÉRIC AZOULAY",
      brandSub: "Live DJ • Singer • Israel",
      navEvents: "Events",
      navVideos: "Videos",
      navFormulas: "Packages",
      navValues: "Traditions",
      navCities: "Israel",
      navContact: "Contact",
      headerCta: "WhatsApp",
      originBadge: "Based in Israel since 2008 • 054-909-3496",
      heroEyebrow: "Jerusalem • Netanya • Tel Aviv • Ashdod • Ashkelon • Nationwide",
      heroH1: "Your Simcha in Israel: <em>Live DJ Energy</em>, Soulful Vocals &amp; Authentic Jewish Spirit.",
      heroLead: "On stage since <strong>1992</strong> (co-founder of <strong>Les Twin Brothers</strong>) and based in Israel since <strong>2008</strong>. Trilingual DJ, live vocalist &amp; MC — from heartfelt <strong>live Chuppa singing</strong> to a packed dancefloor: <em>the guarantee of an unforgettable celebration</em>.",
      heroWaBtn: "WhatsApp Direct • 054-909-3496",
      heroCallBtn: "Call Israel • 054-909-3496",
      badge1: "Live DJ + Vocals + MC (EN / HE / FR)",
      badge2: "Based in Israel • No travel costs",
      badge3: "Shabbat-observant & Kosher / Mehadrin friendly",
      stageName: "DJ Fred — Frédéric Azoulay",
      stageSub: "from Les Twin Brothers • Live DJ & Vocalist",

      eventsEyebrow: "Every Simcha & Celebration Across Israel",
      eventsH2: "Unforgettable emotion <em>and non-stop dancefloor joy</em>",
      eventsSub: "Every celebration carries its own customs, rhythm, and generations — tailored seamlessly from the very first blessing to the final encore.",
      ev1Badge: "Wedding & Chuppa",
      ev1Title: "Jewish Weddings & Live Chuppa",
      ev1Desc: "Live Chuppa vocals, joyful couple entrance, Hora & Chassidic sets, Mizrahi, Oriental, 80s, Disco/Funk, Israeli chart-toppers and international party hits.",
      ev2Badge: "Kotel & Venues",
      ev2Title: "Bar Mitzvah & Bat Mitzvah",
      ev2Desc: "From the Western Wall in Jerusalem to your banquet hall: memorable entrance, trilingual MC energy uniting Israeli family and guests flying in from abroad.",
      ev3Badge: "Family & Heritage",
      ev3Title: "Henna, Shabbat Chatan & Brit Milah",
      ev3Desc: "Authentic Moroccan, Tunisian & Sephardic rhythms, joyful piyutim and Israeli classics — plus milestone birthdays and private family celebrations.",
      ev4Badge: "Galas & Nights",
      ev4Title: "Kosher Galas, Piano-Bar & Karaoke",
      ev4Desc: "Mehadrin community galas, Les Nuits Musicales & weekly Piano-Bar in Netanya, Ashdod & Ashkelon Marina evenings, plus 54,000+ multilingual karaoke tracks.",

      videosEyebrow: "Watch & Listen Live",
      videosH2: "Real moments <em>across Israel</em>",
      videosSub: "Click any clip to experience the dancefloor energy, live vocals, and simcha atmosphere straight from Frédéric’s YouTube channel.",
      v1Tag: "Simcha Dancefloor",
      v1Title: "Bar Mitzvah & Dancefloor Energy",
      v1Desc: "Peak celebration energy on the dancefloor — guaranteed unforgettable night.",
      v2Tag: "Live Vocals",
      v2Title: "My Way — Live Crooner Vocals",
      v2Desc: "Frédéric’s warm live voice right from his DJ booth: timeless style and emotion.",
      v3Tag: "Simchat Torah • Ofra",
      v3Title: "Hakafot Shniyot in Ofra",
      v3Desc: "Community Simchat Torah celebration in Israel: pure joy, energy, and unity.",
      v4Tag: "Jerusalem • Bar Mitzvah",
      v4Title: "Bar Mitzvah by Jerusalem Stone Walls",
      v4Desc: "Outdoor family celebration filled with warmth and authentic Israeli simcha spirit.",
      v5Tag: "Henna & Oriental",
      v5Title: "Henna Night — Live DJ & Vocalist",
      v5Desc: "Moroccan, Tunisian, Sephardic & Oriental rhythms for vibrant family celebrations.",
      v6Tag: "Wedding & Chuppa",
      v6Title: "Your Wedding in Israel — DJ & Singer",
      v6Desc: "From live Chuppa moments to the final encore, solo or with live musicians.",
      videosMoreBtn: "Watch all clips on YouTube (@azoulayfrederic) ↗",

      formulasEyebrow: "Custom Packages in Israel",
      formulasH2: "Solo Live DJ, <em>with Live Musicians</em> or Twin Duo",
      f1Badge: "Signature Formula",
      f1Title: "Live DJ + Vocalist + Trilingual MC",
      f1Desc: "All-in-one musical command: pro DJ mixing, live singing on key moments, and warm trilingual hosting in English, Hebrew, and French with zero dead air.",
      f1Li1: "Pro DJ console & sound tailored to your venue",
      f1Li2: "Live vocals (Chuppa, dinner lounge, party classics)",
      f1Li3: "Local Israel booking — zero flight costs",
      f2Badge: "Bespoke Live Band",
      f2Title: "Live DJ + Musicians & Singers à la carte",
      f2Desc: "Elevate your event by pairing Frédéric’s Live DJ & vocal set with top local Israeli musicians and guest singers chosen for your celebration.",
      f2Li1: "Live Saxophonist (cocktail, dinner & dancefloor)",
      f2Li2: "Violinist (Chuppa ceremony, entrance & Oriental)",
      f2Li3: "Darbuka / percussion, keyboard or guitar",
      f3Badge: "Grand Show",
      f3Title: "Les Twin Brothers Reunion",
      f3Desc: "For landmark simchas in Israel, reunite Frédéric with his twin brother Yves Azoulay live on stage — double the voices, double the charisma.",
      f3Li1: "Only one flight needed (Frédéric is already in Israel)",
      f3Li2: "Signature twin-brother live vocal & dancefloor show",
      f3Link: "Explore Les Twin Brothers Duo →",

      tradEyebrow: "Jewish Identity & Craftsmanship",
      tradH2: "Jewish tradition &amp; celebration, <em>with style and heart</em>",
      tradSub: "Leading a simcha in Israel takes far more than pressing play — it means honoring sacred moments, respecting each family’s values, and bringing every guest to the dancefloor.",
      t1Title: "Full respect for Shabbat & Jewish holidays",
      t1Desc: "Available weekdays, Motzaei Shabbat, Chol HaMoed, Hakafot Shniyot (Simchat Torah), Chanukah, Purim, Lag BaOmer & Yom HaAtzmaut — strictly aligned with Shabbat and Yom Tov times.",
      t2Title: "Tailored to your observance (Mixed or Separate / Mehadrin)",
      t2Desc: "Experienced with traditional, religious, and Mehadrin kosher galas (Rav Mahfoud, Rav Landau, Rabbanut): separate dancefloor (Mechitza) or mixed, with thoughtfully curated songs.",
      t3Title: "Cultural bridge: Israel • France • Anglo",
      t3Desc: "Effortless hosting and singing in English, Hebrew, and French — ideal for Olim, international Jewish families, and destination simchas in Israel.",
      repTitle: "100% Custom Music Repertoire",
      repSub: "Planned with your family before the big day and read live from the crowd’s energy:",
      g1: "Chassidic & Hora",
      g2: "Religious Mizrahi & Ishay Ribo",
      g3: "Chuppa, Vezakeni & Piyutim",
      g4: "Oriental & Henna",
      g5: "Crooner & French Classics",
      g6: "Disco / Funk / 80s",
      g7: "International Pop & Club",
      g8: "Piano-Bar & Lounge",
      karaokeTitle: "Gala & Party Bonus: 54,000+ Live Karaoke Tracks",
      karaokeDesc: "A huge crowd-pleaser for community nights, private birthdays, and corporate dinners in Hebrew, English, and French.",

      citiesEyebrow: "Nationwide Israel Coverage",
      citiesH2: "Performing live <em>across Israel</em>",
      citiesSub: "Available anywhere in Israel for event halls (ulamim), garden venues, luxury hotels, kosher restaurants, and rooftops.",
      c1: "Jerusalem & Kotel",
      c2: "Binyamin & Judea-Samaria",
      c3: "Netanya",
      c4: "Tel Aviv & Herzliya",
      c5: "Ashdod",
      c6: "Ashkelon Marina",
      c7: "Rishon LeZion",
      c8: "Ra’anana & Modi’in",
      c9: "Caesarea & Haifa",
      c10: "Eilat",
      twinsBannerText: "Planning a celebration in <strong>France</strong> or a <strong>Passover / Kosher cruise</strong>? Connect with Yves Azoulay and our France & International Simcha portal.",
      twinsBannerBtn: "France & Simcha Portal →",

      contactEyebrow: "Direct Israel Booking",
      contactH2: "Check your date <em>with Frédéric</em>",
      contactSub: "Fast direct reply via WhatsApp, phone, or email — directly with Frédéric in Israel, no middlemen.",
      cardWaTitle: "Direct WhatsApp Israel",
      cardWaSub: "Fast reply • +972 54-909-3496",
      cardWaBadge: "WhatsApp IL",
      cardTelTitle: "Direct Phone",
      cardTelSub: "Inside Israel: 054-909-3496",
      cardTelBadge: "Call Now",
      cardMailTitle: "Direct Email",
      cardMailSub: "fredericazoulay@hotmail.com",
      cardMailBadge: "Email",
      cardYtTitle: "Official YouTube Channel",
      cardYtSub: "@azoulayfrederic — Live Clips & Simchas",
      cardYtBadge: "YouTube",
      cardIgTitle: "Official Instagram",
      cardIgSub: "@frederic.azoulay — Reels & Galas",
      cardIgBadge: "Instagram",
      cardFbTitle: "DJ Facebook Page",
      cardFbSub: "Frederic Azoulay - DJ (Twin Brothers)",
      cardFbBadge: "Facebook",

      formTitle: "Send your inquiry in 30 seconds",
      formSub: "Your message is formatted automatically in English for WhatsApp or Email.",
      lblEvent: "Event type",
      lblLineup: "Preferred package",
      lblStyle: "Vibe / Format",
      lblDate: "Event date",
      lblLocation: "City / Venue (Ulam)",
      lblName: "Your name",
      lblNotes: "Guests, music & details",
      phDate: "e.g., August 18, 2027",
      phLocation: "e.g., Jerusalem, Netanya, Tel Aviv…",
      phName: "Family name or planner",
      phNotes: "e.g., 180 guests, live Chuppa, Chassidic + Mizrahi + 80s…",
      optEv1: "Jewish Wedding / Chuppa",
      optEv2: "Bar Mitzvah / Bat Mitzvah",
      optEv3: "Henna / Shabbat Chatan / Brit Milah",
      optEv4: "Community Gala / Piano-Bar / Karaoke",
      optEv5: "Birthday / Private Celebration",
      optLin1: "Frédéric Solo (Live DJ + Vocals + MC)",
      optLin2: "Live DJ + Local Israeli Musicians",
      optLin3: "Les Twin Brothers Duo (Frédéric & Yves)",
      optSty1: "Festive Mixed (Israeli / Mizrahi / International / 80s)",
      optSty2: "Traditional, Chassidic & Mizrahi",
      optSty3: "Separate Dancefloor / Mehadrin (Mechitza)",
      optSty4: "Piano-Bar, Kosher Gala & Karaoke",
      btnSendWa: "Send via WhatsApp →",
      btnSendEmail: "Send by Email",

      faq1Q: "Is Frédéric only a DJ, or does he sing live too?",
      faq1A: "Both! That’s his signature edge: pro DJ mixing throughout the night, live singing for emotional and high-energy peaks (Chuppa, piano-bar, Israeli, Oriental & international classics), plus trilingual MC hosting.",
      faq2Q: "Can he adapt to religious or Mehadrin events?",
      faq2A: "Yes, completely. Frédéric is Shabbat-observant and experienced with traditional, religious, and Mehadrin kosher celebrations — separate dancefloor (Mechitza) or mixed, with music curated to match your family’s standards.",
      faq3Q: "Do we need to cover flights or special equipment?",
      faq3A: "Not for his solo bookings! Frédéric lives and works right in Israel (+972 54-909-3496). He travels nationwide and coordinates sound directly with your hall or event planner.",

      footerTagline: "Live DJ, vocalist & trilingual MC based in Israel — 30+ years of experience for Jewish weddings, Bar/Bat Mitzvahs, Hennas and community galas.",
      footerCol1: "Direct Israel Contact",
      footerCol2: "France & Les Twin Brothers",
      footerFranceLink: "Events in France, Switzerland & Twin Brothers Duo →",
      footerIsraelDualLink: "Israel Page (Twin Brothers Duo & Musicians)",
      footerIgArchive: "Archive Instagram (@azoulay.frederic)",
      footerCopyText: "2026 Frédéric Azoulay — Live DJ Israel",
      stickyCall: "Call",
      stickyWa: "WhatsApp Direct",

      waGreeting: "Hello Frédéric,",
      waIntro: "I would love to check your availability and rates for an event in Israel:",
      waF1: "• Event: ",
      waF2: "• Package: ",
      waF3: "• Vibe: ",
      waF4: "• Date: ",
      waF5: "• City / Venue: ",
      waF6: "• Contact: ",
      waF7: "• Notes: ",
      waEnd: "Thank you, looking forward to hearing from you!",
      waTbd: "To be confirmed",
      mailSubject: "Israel Event Booking Inquiry — Frédéric Azoulay Live DJ",
      fbTitle: "Your mail app didn’t open? Choose your webmail or copy your inquiry:",
      fbGmail: "Open in Gmail ↗",
      fbOutlook: "Open in Outlook ↗",
      fbCopy: "Copy email & message",
      fbCopied: "Copied ✓ (paste in your email)",
      fbNote: "Recipient:",
      fbRetry: "Retry Mail app",
      waQuickHero: "Hello Frédéric, I am reaching out to check your availability for an event in Israel."
    },

    he: {
      dir: "rtl",
      title: "פרדריק אזולאי — דיג׳יי לייב, זמר ומנחה אירועים בישראל | חתונות, בר מצווה וגאלה",
      metaDesc: "פרדריק אזולאי (מייסד-שותף של Les Twin Brothers): דיג׳יי לייב, זמר ומנחה תלת-לשוני בישראל לחתונות, חופה, בר ובת מצווה, חינה, ערבי גאלה קהילתיים למהדרין ופיאנו-בר.",
      brandName: "פרדריק אזולאי",
      brandSub: "דיג׳יי לייב • זמר • ישראל",
      navEvents: "שמחות",
      navVideos: "סרטונים",
      navFormulas: "חבילות",
      navValues: "מסורת",
      navCities: "כל הארץ",
      navContact: "יצירת קשר",
      headerCta: "וואטסאפ",
      originBadge: "פועל בישראל מאז 2008 • 054-909-3496",
      heroEyebrow: "ירושלים • נתניה • תל אביב • אשדוד • אשקלון • כל הארץ",
      heroH1: "השמחה שלכם בישראל: <em>אנרגיה של דיג׳יי לייב</em>, קול של זמר ונשמה יהודית אמיתית.",
      heroLead: "על הבמות מאז <strong>1992</strong> (מייסד-שותף של <strong>Les Twin Brothers</strong>) ופועל בישראל מאז <strong>2008</strong>. דיג׳יי, זמר ומנחה תלת-לשוני — מההתרגשות של <strong>שירת חופה לייב</strong> ועד רחבה סוחפת: <em>מובטח לכם ערב בלתי נשכח</em>.",
      heroWaBtn: "וואטסאפ ישיר • 054-909-3496",
      heroCallBtn: "התקשרו • 054-909-3496",
      badge1: "דיג׳יי לייב + זמר + הנחיה עברית / צרפתית / אנגלית",
      badge2: "100% כאן בישראל (ללא עלויות טיסה)",
      badge3: "שומר שבת ומותאם לאירועים דתיים / מהדרין",
      stageName: "DJ Fred — פרדריק אזולאי",
      stageSub: "מייסד-שותף של Les Twin Brothers • דיג׳יי וזמר לייב",

      eventsEyebrow: "כל השמחות והאירועים בישראל",
      eventsH2: "רגעי התרגשות אמיתיים <em>ורחבה מלאה עד סוף הערב</em>",
      eventsSub: "לכל שמחה יש את האופי, המנהגים והדורות שלה — ליווי מוזיקלי מדויק מהרגע הראשון של קבלת הפנים ועד הריקוד האחרון.",
      ev1Badge: "חתונה וחופה",
      ev1Title: "חתונות ושירת חופה לייב",
      ev1Desc: "שירת חופה מרגשת בלייב, כניסת חתן וכלה, הורה וחסידי, מזרחית, ישראלי, מרוקאית, שנות ה-80, דיסקו-פאנק וכל הלהיטים שמרימים את האולם.",
      ev2Badge: "הכותל והאולם",
      ev2Title: "בר מצווה ובת מצווה",
      ev2Desc: "מהתפילה בכותל בירושלים ועד השמחה באולם: כניסה מרגשת, הנחיה תלת-לשונית ואנרגיה שמחברת בין המשפחה בארץ לאורחים מצרפת ומחו״ל.",
      ev3Badge: "משפחה ומסורת",
      ev3Title: "חינה, שבת חתן וברית מילה",
      ev3Desc: "מוזיקה מרוקאית, תוניסאית וספרדית אותנטית, פיוטים שמחים וקלאסיקות ישראליות — גם לימי הולדת עגולים ואירועים משפחתיים.",
      ev4Badge: "גאלה וקהילה",
      ev4Title: "ערבי גאלה למהדרין, פיאנו-בר וקריוקי",
      ev4Desc: "ערבי גאלה קהילתיים כשרים למהדרין, ״לילות מוזיקליים״ וערבי פיאנו-בר בנתניה, מרינה אשקלון, אשדוד וראשון לציון — כולל מאגר של מעל 54,000 שירי קריוקי.",

      videosEyebrow: "צפו והקשיבו בלייב",
      videosH2: "רגעי שמחה אמיתיים <em>בישראל</em>",
      videosSub: "לחצו על סרטון כדי להרגיש את האנרגיה ברחבה, את השירה בלייב ואת האווירה מתוך ערוץ היוטיוב של פרדריק.",
      v1Tag: "רחבת ריקודים",
      v1Title: "אנרגיה ברחבה ובר מצווה",
      v1Desc: "מובטח לכם ערב בלתי נשכח — רחבה מלאה ושמחה אמיתית עד השעות הקטנות.",
      v2Tag: "שירה בלייב",
      v2Title: "My Way — שירה חיה במיקרופון",
      v2Desc: "הקול החם של פרדריק בלייב מעמדת הדיג׳יי: קלאסיקה, סטייל והתרגשות.",
      v3Tag: "שמחת תורה • עופרה",
      v3Title: "הקפות שניות עופרה",
      v3Desc: "שמחת תורה קהילתית אמיתית בישראל — אמונה, ריקודים ואחדות.",
      v4Tag: "ירושלים • בר מצווה",
      v4Title: "בר מצווה מול אבני ירושלים",
      v4Desc: "חגיגה משפחתית מרגשת תחת כיפת השמיים באווירה ירושלמית אותנטית.",
      v5Tag: "חינה ומזרחית",
      v5Title: "ערב חינה — דיג׳יי וזמר לייב",
      v5Desc: "מקצבים מרוקאיים, תוניסאיים ומזרחיים שמרימים את כל המשפחה.",
      v6Tag: "חתונה וחופה",
      v6Title: "חתונה בלתי נשכחת בישראל",
      v6Desc: "מהחופה ועד הריקוד האחרון — סולו או בליווי נגנים וזמרים.",
      videosMoreBtn: "לכל הסרטונים בערוץ היוטיוב (@azoulayfrederic) ↗",

      formulasEyebrow: "חבילות מוזיקליות בהתאמה אישית",
      formulasH2: "דיג׳יי וזמר סולו, <em>עם נגנים לייב</em> או בהרכב התאומים",
      f1Badge: "החבילה המובילה",
      f1Title: "דיג׳יי לייב + זמר + מנחה",
      f1Desc: "השילוב המנצח באמן אחד: עמדת דיג׳יי מקצועית, שירה חיה ברגעי השיא והנחיה חמה בעברית, צרפתית ואנגלית — בלי רגע אחד משעמם.",
      f1Li1: "ציוד דיג׳יי וסאונד מותאם לאולם או לגן האירועים",
      f1Li2: "שירה חיה (חופה, קבלת פנים, פיאנו-בר ורחבת ריקודים)",
      f1Li3: "הזמנה ישירה בישראל — ללא עלויות טיסה",
      f2Badge: "לייב בהתאמה אישית",
      f2Title: "דיג׳יי לייב + נגנים וזמרים בהתאמה אישית",
      f2Desc: "שדרגו את השמחה עם שילוב של דיג׳יי לייב, נגנים וזמרים ישראלים מהשורה הראשונה לפי הסגנון שתבחרו.",
      f2Li1: "סקסופוניסט לייב (קבלת פנים, ארוחה ורחבה)",
      f2Li2: "כנר (חופה, סלואו וכניסה מרגשת)",
      f2Li3: "דרבוקה וכלי הקשה, קלידן או גיטריסט",
      f3Badge: "מופע מיוחד",
      f3Title: "איחוד האחים התאומים — Les Twin Brothers",
      f3Desc: "לאירועים גדולים במיוחד בישראל, אפשר לאחד על במה אחת את פרדריק ואחיו התאום איב אזולאי — שני קולות, כפול אנרגיה.",
      f3Li1: "פרדריק כבר בארץ (טיסה אחת בלבד לאיב מצרפת)",
      f3Li2: "מופע תאומים סוחף ומרגש לכל המשפחה",
      f3Link: "לעמוד הרכב Les Twin Brothers ←",

      tradEyebrow: "נשמה יהודית ומקצועיות",
      tradH2: "מסורת יהודית ושמחת חיים, <em>בסטייל ובכבוד</em>",
      tradSub: "להרים שמחה בישראל זה הרבה מעבר לפלייליסט — זה להכיר את הרגעים הקדושים, לכבד את אורח החיים של כל משפחה ולאחד את כל האורחים על הרחבה.",
      t1Title: "שומר שבת ומועדי ישראל",
      t1Desc: "פעילות בימי חול, מוצאי שבת, חול המועד, הקפות שניות (שמחת תורה), חנוכה, פורים, ל״ג בעומר ויום העצמאות — מתוך שמירה וכבוד מלא לזמני השבת והחג.",
      t2Title: "התאמה מלאה לכל סגנון (מעורב או בהפרדה / מהדרין)",
      t2Desc: "ניסיון רב בשמחות דתיות, מסורתיות ובערבי גאלה בכשרויות מהודרות (הרב מחפוד, הרב לנדא, רבנות מהדרין): רחבה נפרדת עם מחיצה או מעורבת, ובחירת שירים קפדנית.",
      t3Title: "גשר תרבותי: ישראל • צרפת • אנגלו",
      t3Desc: "שירה והנחיה טבעית בעברית, צרפתית ואנגלית — מושלם לעולים חדשים, למשפחות פרנקו-ישראליות ולאורחים שמגיעים מחו״ל.",
      repTitle: "רפרטואר 100% מותאם לכם",
      repSub: "נבנה יחד איתכם לפני האירוע ומתעדכן בזמן אמת לפי האנרגיה של הרחבה:",
      g1: "חסידי והורה",
      g2: "מזרחי דתי וישי ריבו",
      g3: "חופה, וזכני ופיוטים",
      g4: "מרוקאית וחינה",
      g5: "קרונר וקלאסיקות צרפתיות",
      g6: "דיסקו / פאנק / שנות ה-80",
      g7: "פופ ודאנס בינלאומי",
      g8: "פיאנו-בר ולאונג׳",
      karaokeTitle: "בונוס לאירועים וגאלה: מעל 54,000 שירי קריוקי לייב",
      karaokeDesc: "להיט ענק לערבי קהילה, ימי הולדת, ערבי גיבוש ואירועים פרטיים בעברית, צרפתית ואנגלית.",

      citiesEyebrow: "פעילות בכל רחבי הארץ",
      citiesH2: "מגיעים לשמח <em>בכל עיר בישראל</em>",
      citiesSub: "זמינות מלאה לאולמות, גני אירועים, בתי מלון, מסעדות כשרות ואירועי גג בכל הארץ.",
      c1: "ירושלים והכותל",
      c2: "בנימין ויהודה ושומרון",
      c3: "נתניה",
      c4: "תל אביב והרצליה",
      c5: "אשדוד",
      c6: "מרינה אשקלון",
      c7: "ראשון לציון",
      c8: "רעננה ומודיעין",
      c9: "קיסריה וחיפה",
      c10: "אילת",
      twinsBannerText: "מתכננים שמחה ב<strong>צרפת</strong> או <strong>נופש פסח / שייט כשר</strong>? עברו לפורטל של איב אזולאי והאחים התאומים.",
      twinsBannerBtn: "לפורטל צרפת ושמחות ←",

      contactEyebrow: "הזמנה ישירה בישראל",
      contactH2: "בדקו זמינות לתאריך שלכם <em>ישירות עם פרדריק</em>",
      contactSub: "מענה מהיר בוואטסאפ, בטלפון או במייל — ישירות מול פרדריק בישראל, בלי מתווכים.",
      cardWaTitle: "וואטסאפ ישיר ישראל",
      cardWaSub: "מענה מהיר • 054-909-3496",
      cardWaBadge: "וואטסאפ",
      cardTelTitle: "טלפון ישיר",
      cardTelSub: "חיוג ישיר בישראל: 054-909-3496",
      cardTelBadge: "חייגו עכשיו",
      cardMailTitle: "דוא״ל ישיר",
      cardMailSub: "fredericazoulay@hotmail.com",
      cardMailBadge: "אימייל",
      cardYtTitle: "ערוץ היוטיוב הרשמי",
      cardYtSub: "@azoulayfrederic — קטעי לייב ושמחות",
      cardYtBadge: "יוטיוב",
      cardIgTitle: "אינסטגרם רשמי",
      cardIgSub: "@frederic.azoulay — רילס וגאלה",
      cardIgBadge: "אינסטגרם",
      cardFbTitle: "עמוד הפייסבוק",
      cardFbSub: "Frederic Azoulay - DJ (Twin Brothers)",
      cardFbBadge: "פייסבוק",

      formTitle: "שלחו פרטים ב-30 שניות",
      formSub: "ההודעה נבנית אוטומטית בעברית ונפתחת ישירות בוואטסאפ או במייל.",
      lblEvent: "סוג האירוע",
      lblLineup: "הרכב מבוקש",
      lblStyle: "סגנון ואווירה",
      lblDate: "תאריך האירוע",
      lblLocation: "עיר / אולם",
      lblName: "שם מלא",
      lblNotes: "כמות אורחים, סגנון והערות",
      phDate: "לדוגמה: 18 באוגוסט 2027",
      phLocation: "לדוגמה: ירושלים, נתניה, אשדוד…",
      phName: "שם המשפחה או מארגן האירוע",
      phNotes: "לדוגמה: 180 אורחים, חופה לייב, חסידי + מזרחית + צרפתית…",
      optEv1: "חתונה / חופה",
      optEv2: "בר מצווה / בת מצווה",
      optEv3: "חינה / שבת חתן / ברית מילה",
      optEv4: "ערב גאלה קהילתי / פיאנו-בר / קריוקי",
      optEv5: "יום הולדת / אירוע פרטי",
      optLin1: "פרדריק סולו (דיג׳יי לייב + זמר + הנחיה)",
      optLin2: "דיג׳יי לייב + נגנים ישראלים",
      optLin3: "הרכב האחים התאומים (פרדריק ואיב)",
      optSty1: "שמח ומגוון (ישראלי / מזרחית / צרפתית / שנות ה-80)",
      optSty2: "מסורתי, חסידי ומזרחי",
      optSty3: "רחבה בהפרדה / מהדרין (מחיצה)",
      optSty4: "פיאנו-בר, ערב גאלה כשר וקריוקי",
      btnSendWa: "שליחה בוואטסאפ ←",
      btnSendEmail: "שליחה באימייל",

      faq1Q: "פרדריק הוא רק דיג׳יי או שגם שר בלייב?",
      faq1A: "גם וגם! זה היתרון הגדול שלו: הוא מתקלט לאורך כל הערב, שר בלייב ברגעי השיא (חופה, פיאנו-בר, קלאסיקות ישראליות, מזרחיות, צרפתיות ובינלאומיות) ומנחה את הקהל בעברית, צרפתית ואנגלית.",
      faq2Q: "האם האירוע מתאים למשפחות דתיות או לסטנדרט מהדרין?",
      faq2A: "בהחלט כן. פרדריק שומר שבת ובעל ניסיון עשיר בשמחות דתיות, מסורתיות ובערבי גאלה כשרים למהדרין — כולל רחבה נפרדת (מחיצה) או מעורבת ובחירת מוזיקה מכובדת ומותאמת.",
      faq3Q: "האם יש עלויות טיסה או לוגיסטיקה מורכבת?",
      faq3A: "לא בהופעות הסולו! פרדריק מתגורר ופועל ישירות בישראל (054-909-3496), מגיע לכל רחבי הארץ ומתאם את כל נושא הסאונד ישירות מול האולם או מפיק האירוע.",

      footerTagline: "דיג׳יי לייב, זמר ומנחה תלת-לשוני בישראל — מעל 30 שנות ניסיון לחתונות, בר ובת מצווה, חינה וערבי גאלה קהילתיים.",
      footerCol1: "יצירת קשר ישירה בישראל",
      footerCol2: "צרפת והרכב Les Twin Brothers",
      footerFranceLink: "אירועים בצרפת, שווייץ והאחים התאומים ←",
      footerIsraelDualLink: "עמוד ישראל (הרכב האחים התאומים ונגנים)",
      footerIgArchive: "ארכיון אינסטגרם (@azoulay.frederic)",
      footerCopyText: "2026 פרדריק אזולאי — דיג׳יי לייב ישראל",
      stickyCall: "חיוג ישיר",
      stickyWa: "וואטסאפ ישיר",

      waGreeting: "שלום פרדריק,",
      waIntro: "אשמח לבדוק זמינות והצעת מחיר לאירוע בישראל:",
      waF1: "• סוג האירוע: ",
      waF2: "• הרכב: ",
      waF3: "• סגנון ואווירה: ",
      waF4: "• תאריך: ",
      waF5: "• עיר / אולם: ",
      waF6: "• איש קשר: ",
      waF7: "• פרטים נוספים: ",
      waEnd: "תודה רבה ונתראה בשמחות!",
      waTbd: "יפורסם בהמשך",
      mailSubject: "פנייה לאירוע בישראל — פרדריק אזולאי DJ Live",
      fbTitle: "אפליקציית המייל לא נפתחה? בחרו שירות מייל או העתיקו את ההודעה:",
      fbGmail: "פתיחה ב-Gmail ↗",
      fbOutlook: "פתיחה ב-Outlook ↗",
      fbCopy: "העתקת המייל וההודעה",
      fbCopied: "הועתק ✓ (הדביקו במייל שלכם)",
      fbNote: "כתובת יעד:",
      fbRetry: "נסה שוב באפליקציית המייל",
      waQuickHero: "שלום פרדריק, אשמח לבדוק זמינות לאירוע בישראל."
    }
  };

  let currentLang = "fr";

  function applyLanguage(lang, updateUrl) {
    if (!i18n[lang]) lang = "fr";
    currentLang = lang;
    const t = i18n[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    document.title = t.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.metaDesc);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key] !== undefined) el.textContent = t[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (t[key] !== undefined) el.innerHTML = t[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (t[key] !== undefined) el.setAttribute("placeholder", t[key]);
    });

    // Update quick WhatsApp links with localized greeting
    const quickWaUrl = "https://wa.me/" + PHONE_WA + "?text=" + encodeURIComponent(t.waQuickHero);
    document.querySelectorAll("[data-wa-quick]").forEach((a) => {
      a.setAttribute("href", quickWaUrl);
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    try {
      localStorage.setItem("frederic_lang", lang);
    } catch (e) {}

    if (updateUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      if (lang === "fr") {
        url.searchParams.delete("lang");
      } else {
        url.searchParams.set("lang", lang);
      }
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
  }

  // Initial language detection: ?lang= > localStorage > navigator (he/en) > fr
  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = (params.get("lang") || "").toLowerCase();
    if (i18n[paramLang]) return paramLang;
    try {
      const saved = localStorage.getItem("frederic_lang");
      if (saved && i18n[saved]) return saved;
    } catch (e) {}
    const nav = (navigator.language || "fr").toLowerCase();
    if (nav.startsWith("he") || nav.startsWith("iw")) return "he";
    if (nav.startsWith("en")) return "en";
    return "fr";
  }

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang-btn"), true);
    });
  });

  applyLanguage(detectInitialLang(), false);

  // Header scroll state
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Mobile drawer
  const navToggle = document.querySelector(".nav-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");
  if (navToggle && mobileMenu) {
    const setOpen = (open) => {
      mobileMenu.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    };
    navToggle.addEventListener("click", () => setOpen(!mobileMenu.classList.contains("open")));
    mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileMenu.classList.contains("open")) setOpen(false);
    });
  }

  // YouTube Lightbox Modal (youtube-nocookie.com)
  const videoModal = document.createElement("div");
  videoModal.id = "video-modal";
  videoModal.className = "modal-backdrop";
  videoModal.setAttribute("role", "dialog");
  videoModal.setAttribute("aria-modal", "true");
  videoModal.setAttribute("aria-label", "Video player");
  videoModal.innerHTML =
    '<div class="video-dialog">' +
    '  <div class="modal-header">' +
    '    <span class="modal-title" id="video-modal-title">Frédéric Azoulay — Live</span>' +
    '    <button type="button" class="modal-close" data-close-video aria-label="Close">&times;</button>' +
    "  </div>" +
    '  <div class="video-iframe-wrap" id="video-modal-body"></div>' +
    "</div>";
  document.body.appendChild(videoModal);

  const videoTitle = videoModal.querySelector("#video-modal-title");
  const videoBody = videoModal.querySelector("#video-modal-body");

  const openVideo = (videoId, title) => {
    if (!videoId) return;
    videoTitle.textContent = title || "Frédéric Azoulay — Live";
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
      const titleKey = trigger.getAttribute("data-video-i18n");
      const title = (titleKey && i18n[currentLang] && i18n[currentLang][titleKey]) || trigger.getAttribute("data-video-title") || "Frédéric Azoulay — Live";
      openVideo(trigger.getAttribute("data-video-id"), title);
      return;
    }
    if (e.target.closest("[data-close-video]") || e.target === videoModal) {
      closeVideo();
    }
  });

  // Booking Configurator (Localized WhatsApp + Email with Webmail/Copy fallback)
  const form = document.getElementById("frederic-booking-form");
  if (form) {
    const getVal = (name) => {
      const el = form.querySelector('[name="' + name + '"]');
      if (!el) return "";
      if (el.tagName === "SELECT") {
        const opt = el.options[el.selectedIndex];
        return opt ? opt.textContent.trim() : "";
      }
      return el.value.trim();
    };

    const buildLocalizedMessage = () => {
      const t = i18n[currentLang];
      const lines = [
        t.waGreeting,
        t.waIntro,
        t.waF1 + (getVal("eventType") || t.waTbd),
        t.waF2 + (getVal("lineup") || t.waTbd),
        t.waF3 + (getVal("vibeStyle") || t.waTbd),
        t.waF4 + (getVal("dateInfo") || t.waTbd),
        t.waF5 + (getVal("location") || t.waTbd)
      ];
      const name = getVal("contactName");
      const notes = getVal("notes");
      if (name) lines.push(t.waF6 + name);
      if (notes) lines.push(t.waF7 + notes);
      lines.push(t.waEnd);
      return lines.join("\n");
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const url = "https://wa.me/" + PHONE_WA + "?text=" + encodeURIComponent(buildLocalizedMessage());
      window.open(url, "_blank", "noopener,noreferrer");
    });

    const emailBtn = form.querySelector("[data-send-email]");
    if (emailBtn) {
      emailBtn.addEventListener("click", () => {
        const t = i18n[currentLang];
        const subject = t.mailSubject;
        const body = buildLocalizedMessage();
        const mailtoUrl =
          "mailto:" + EMAIL +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(body);
        const gmailUrl =
          "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(EMAIL) +
          "&su=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(body);
        const outlookUrl =
          "https://outlook.live.com/mail/0/deeplink/compose?to=" + encodeURIComponent(EMAIL) +
          "&subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(body);

        const a = document.createElement("a");
        a.href = mailtoUrl;
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        const escAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
        let box = form.querySelector(".email-fallback");
        if (!box) {
          box = document.createElement("div");
          box.className = "email-fallback";
          box.setAttribute("role", "region");
          box.setAttribute("aria-live", "polite");
          form.appendChild(box);
        }
        box.innerHTML =
          '<div class="email-fallback-title">' + t.fbTitle + "</div>" +
          '<div class="email-fallback-actions">' +
          '  <a class="btn btn-gold btn-sm" href="' + escAttr(gmailUrl) + '" target="_blank" rel="noopener noreferrer">' + t.fbGmail + "</a>" +
          '  <a class="btn btn-outline btn-sm" href="' + escAttr(outlookUrl) + '" target="_blank" rel="noopener noreferrer">' + t.fbOutlook + "</a>" +
          '  <button type="button" class="btn btn-outline btn-sm" data-copy-email-brief>' + t.fbCopy + "</button>" +
          "</div>" +
          '<div class="email-fallback-note">' + t.fbNote + ' <strong class="ltr-num">' + EMAIL + '</strong> • <a href="' + escAttr(mailtoUrl) + '" style="text-decoration:underline;color:var(--gold-bright);">' + t.fbRetry + "</a></div>";
        box.scrollIntoView({ behavior: "smooth", block: "nearest" });

        const copyBtn = box.querySelector("[data-copy-email-brief]");
        if (copyBtn) {
          copyBtn.addEventListener("click", async () => {
            const fullText = "To: " + EMAIL + "\nSubject: " + subject + "\n\n" + body;
            try {
              await navigator.clipboard.writeText(fullText);
              copyBtn.textContent = t.fbCopied;
            } catch (err) {
              window.prompt(EMAIL, fullText);
            }
          });
        }
      });
    }
  }

  // Hidden PIN-protected Umami Analytics Access on © (0001 -> redirect in current window)
  const CHECK_HASH = 0xdc144687;
  const PAYLOAD = [37,118,53,41,132,61,119,206,21,230,184,8,203,81,132,141,177,18,116,139,148,112,155,135,170,50,71,154,149,190,94,225,242,189,142,8,80,70,114,122,30,255,85,184,42];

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
    if (typeof TextDecoder !== "undefined") return new TextDecoder("utf-8").decode(out);
    return String.fromCharCode.apply(null, out);
  };

  const pinModal = document.createElement("div");
  pinModal.id = "artist-pin-modal";
  pinModal.className = "modal-backdrop";
  pinModal.setAttribute("role", "dialog");
  pinModal.setAttribute("aria-modal", "true");
  pinModal.setAttribute("aria-label", "Espace artiste");
  pinModal.innerHTML =
    '<div class="pin-dialog" dir="ltr">' +
    '  <div style="display:flex;justify-content:flex-end;margin:-10px -8px 4px 0;">' +
    '    <button type="button" class="modal-close" data-close-pin aria-label="Fermer">&times;</button>' +
    "  </div>" +
    '  <div class="eyebrow center" style="margin-bottom:8px;">Espace Artiste</div>' +
    '  <h3 style="font-size:1.75rem;margin-bottom:6px;">Suivi d’audience</h3>' +
    '  <p style="font-size:0.86rem;">Saisissez votre code à 4 chiffres pour accéder aux statistiques.</p>' +
    '  <form id="artist-pin-form" autocomplete="off">' +
    '    <input id="artist-pin-input" class="pin-input" type="password" inputmode="numeric" maxlength="4" pattern="[0-9]*" placeholder="••••" aria-label="Code PIN" />' +
    '    <div id="artist-pin-error" class="pin-error" role="alert"></div>' +
    '    <button type="submit" class="btn btn-gold btn-block">Déverrouiller</button>' +
    "  </form>" +
    '  <div id="artist-pin-result" class="pin-result">' +
    '    <a id="artist-stats-link" href="#" class="btn btn-gold btn-block">Ouvrir Umami →</a>' +
    '    <small style="color:var(--text-subtle);font-size:0.76rem;">Redirection en cours dans cette fenêtre…</small>' +
    "  </div>" +
    "</div>";
  document.body.appendChild(pinModal);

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
    if (window.location.hash === "#stats" || window.location.hash === "#suivi") openPinModal();
  };
  window.addEventListener("hashchange", checkHashTrigger);
  checkHashTrigger();
})();
