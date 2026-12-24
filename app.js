(() => {
  const STORAGE_KEY = "spanska_diagnostiskt_test_v1";

  const SECTIONS = [
    { id: "vocab", label: "Del 1: Basglosor & vardagsord", shortLabel: "Basglosor", scored: true },
    { id: "verbs", label: "Del 2: Verb & tempus", shortLabel: "Verb & tempus", scored: true },
    { id: "traps", label: "Del 3: Spanska snubbeltrådar", shortLabel: "Snubbeltrådar", scored: true },
    { id: "reading", label: "Del 4: Läsförståelse & ordföljd", shortLabel: "Läsförståelse", scored: true },
    { id: "self", label: "Del 5: Snabb självskattning", shortLabel: "Självskattning", scored: false }
  ];

  const QUESTIONS = [
    // Del 1: Basglosor & vardagsord (5)
    {
      id: "v1",
      section: "vocab",
      level: "A1",
      prompt: "Vad betyder «la ventana»?",
      options: ["Dörren", "Fönstret", "Bordet", "Stolen"],
      answer: 1,
      explain: "la ventana = fönstret (la puerta = dörren, la mesa = bordet)."
    },
    {
      id: "v2",
      section: "vocab",
      level: "A1",
      prompt: "Vad betyder verbet «comer»?",
      options: ["Att sova", "Att springa", "Att äta", "Att köpa"],
      answer: 2,
      explain: "comer = att äta."
    },
    {
      id: "v3",
      section: "vocab",
      level: "A2",
      prompt: "Vad betyder «todavía» i en mening som «Todavía no he llegado»?",
      options: ["Redan", "Fortfarande / ännu", "Aldrig", "Alltid"],
      answer: 1,
      explain: "todavía = fortfarande / ännu (ya = redan)."
    },
    {
      id: "v4",
      section: "vocab",
      level: "A2/B1",
      prompt: "Vad betyder «sin embargo»?",
      options: ["Därför", "Dessutom", "Trots det / emellertid", "Till exempel"],
      answer: 2,
      explain: "sin embargo = emellertid / ändå / dock."
    },
    {
      id: "v5",
      section: "vocab",
      level: "B1/B2",
      prompt: "Vad betyder «aprovechar» (t.ex. «aprovechar el tiempo»)?",
      options: ["Att slösa bort", "Att ta vara på / utnyttja", "Att skjuta upp", "Att tveka inför"],
      answer: 1,
      explain: "aprovechar = ta vara på, passa på att utnyttja."
    },

    // Del 2: Verb & tempus (5)
    {
      id: "g1",
      section: "verbs",
      level: "A1",
      prompt: "Välj rätt form: «Yo ______ español todos los días.» (hablar – presens)",
      options: ["habla", "hablas", "hablo", "hablamos"],
      answer: 2,
      explain: "Med «yo» slutar regelbundna -ar-verb i presens på -o: hablo."
    },
    {
      id: "g2",
      section: "verbs",
      level: "A1/A2",
      prompt: "Hur säger man «Vi ska resa imorgon» med nära framtid?",
      options: ["Vamos a viajar mañana.", "Vamos viajar mañana.", "Viajamos a mañana.", "Fue a viajar mañana."],
      answer: 0,
      explain: "Nära framtid bildas med ir + a + infinitiv: vamos a viajar."
    },
    {
      id: "g3",
      section: "verbs",
      level: "A2",
      prompt: "Välj rätt form för en avslutad händelse igår: «Ayer ______ una película muy buena.» (ver)",
      options: ["he visto", "vi", "veía", "veo"],
      answer: 1,
      explain: "Med «ayer» (igår) används preteritum (indefinido): vi."
    },
    {
      id: "g4",
      section: "verbs",
      level: "B1",
      prompt: "Välj rätt form för en vana i dåtid: «Cuando era niño, siempre ______ en bicicleta.» (ir)",
      options: ["fui", "iba", "he ido", "iré"],
      answer: 1,
      explain: "Återkommande vanor/bakgrund i dåtid uttrycks med imperfekt: iba."
    },
    {
      id: "g5",
      section: "verbs",
      level: "B1/B2",
      prompt: "Välj rätt form (konjunktiv): «Espero que ______ un buen viaje.» (tener – tú)",
      options: ["tienes", "tendrás", "tengas", "tuviste"],
      answer: 2,
      explain: "Efter «espero que...» (önskan) krävs konjunktiv: tengas."
    },

    // Del 3: Klassiska spanska snubbeltrådar (5)
    {
      id: "t1",
      section: "traps",
      level: "A1/A2",
      prompt: "ser vs. estar: «Madrid ______ en España.»",
      options: ["es", "está", "son", "están"],
      answer: 1,
      explain: "Geografisk placering (även permanent) använder alltid estar: Madrid está en España."
    },
    {
      id: "t2",
      section: "traps",
      level: "A2",
      prompt: "por vs. para: «Este regalo es ______ ti.» (Den här presenten är till dig)",
      options: ["por", "para", "de", "en"],
      answer: 1,
      explain: "Mottagare uttrycks med para: para ti."
    },
    {
      id: "t3",
      section: "traps",
      level: "A1/A2",
      prompt: "Vilken artikel är rätt? «______ problema es muy difícil.»",
      options: ["La", "El", "Una", "Las"],
      answer: 1,
      explain: "Ord som slutar på -ma av grekiskt ursprung (el problema, el tema, el sistema) är maskulina."
    },
    {
      id: "t4",
      section: "traps",
      level: "A2",
      prompt: "gustar: «A mí me ______ mucho los perros.»",
      options: ["gusta", "gusto", "gustan", "gustamos"],
      answer: 2,
      explain: "Verbet böjs efter det man gillar. «Los perros» är plural → gustan."
    },
    {
      id: "t5",
      section: "traps",
      level: "B1",
      prompt: "Objektpronomen: «¿Dónde está mi libro? No ______ encuentro.»",
      options: ["le", "la", "lo", "les"],
      answer: 2,
      explain: "«El libro» är maskulint direkt objekt i singular → lo."
    },

    // Del 4: Läsförståelse & ordföljd (4)
    {
      id: "r1",
      section: "reading",
      level: "A1/A2",
      context: "«Hola, me llamo Diego. Vivo en Valencia, pero trabajo desde casa dos días a la semana.»",
      prompt: "Vad stämmer om Diego?",
      options: [
        "Han bor och jobbar på kontoret i Madrid.",
        "Han jobbar hemifrån två dagar i veckan.",
        "Han flyttar till Valencia om två dagar.",
        "Han jobbar inte alls denna vecka."
      ],
      answer: 1,
      explain: "«trabajo desde casa dos días a la semana» = jag jobbar hemifrån två dagar i veckan."
    },
    {
      id: "r2",
      section: "reading",
      level: "A2",
      context: "– ¿Te apetece tomar un café?\n– Sí, pero primero tengo que terminar este correo. ¿Nos vemos en diez minutos?",
      prompt: "Vad svarar den andra personen?",
      options: [
        "Nej, jag dricker inte kaffe.",
        "Ja, men jag har glömt plånboken.",
        "Ja, men jag måste skriva klart ett mejl först – vi ses om tio minuter.",
        "Ja, vi kan ta kaffet om en timme."
      ],
      answer: 2,
      explain: "«primero tengo que terminar este correo» = först måste jag göra klart det här mejlet."
    },
    {
      id: "r3",
      section: "reading",
      level: "B1",
      context: "«Aunque ayer llovió mucho, hoy hace un sol estupendo y hemos decidido ir a la playa.»",
      prompt: "Varför åker de till stranden idag?",
      options: [
        "För att det regnar mindre än imorgon.",
        "För att vädret är jättefint med sol idag.",
        "För att de inte hann åka igår när det var sol.",
        "För att stranden ligger nära deras hotell."
      ],
      answer: 1,
      explain: "«hoy hace un sol estupendo» = idag skiner solen härligt."
    },
    {
      id: "r4",
      section: "reading",
      level: "A2",
      prompt: "Vilken mening har naturlig spansk ordföljd?",
      options: [
        "Yo no nunca como carne.",
        "No como nunca carne.",
        "Nunca yo no como carne.",
        "Como no carne nunca."
      ],
      answer: 1,
      explain: "Dubbel negation med «no» före verbet och «nunca» efter (eller «Nunca como carne») är korrekt."
    },

    // Del 5: Självskattning (3)
    {
      id: "s1",
      section: "self",
      level: "Självskattning",
      type: "single",
      noDontKnow: true,
      prompt: "Hur skulle du själv beskriva din spanska just nu?",
      options: [
        "Helt nybörjare (kan bara enstaka ord som hola/gracias)",
        "Lite skolspanska eller resefraser i bagaget",
        "Rostig medelnivå (förstår en del, men tappar ord och grammatik)",
        "Pratar och läser hyfsat obehindrat i vardagen"
      ]
    },
    {
      id: "s2",
      section: "self",
      level: "Självskattning",
      type: "multi",
      noDontKnow: true,
      hint: "Du kan välja ett eller flera alternativ.",
      prompt: "Vad känns svårast eller mest förvirrande just nu?",
      options: [
        "Ordförråd / basglosor",
        "Verbformer & tempus",
        "Grammatik (t.ex. ser/estar, por/para, genus)",
        "Att förstå skriven text",
        "Att komma igång och prata / bygga egna meningar"
      ]
    },
    {
      id: "s3",
      section: "self",
      level: "Självskattning",
      type: "multi",
      noDontKnow: true,
      hint: "Du kan välja ett eller flera alternativ.",
      prompt: "Vad vill du helst kunna använda spanskan till?",
      options: [
        "Resor (restaurang, hotell, handla, fråga om vägen)",
        "Vardagskonversation och småprat",
        "Läsa texter, nyheter eller undertexter",
        "Jobb eller studier",
        "Bara för skojs skull / hjärngympa"
      ]
    }
  ];

  // State
  let state = {
    name: "",
    currentIndex: 0,
    answers: {} // questionId -> number | number[] | "dk"
  };

  // DOM refs
  const els = {
    progressWrapper: document.getElementById("progress-wrapper"),
    sectionLabel: document.getElementById("section-label"),
    questionCounter: document.getElementById("question-counter"),
    progressFill: document.getElementById("progress-fill"),
    viewIntro: document.getElementById("view-intro"),
    viewQuiz: document.getElementById("view-quiz"),
    viewResults: document.getElementById("view-results"),
    playerName: document.getElementById("player-name"),
    btnStart: document.getElementById("btn-start"),
    btnResume: document.getElementById("btn-resume"),
    qCategory: document.getElementById("q-category"),
    qLevel: document.getElementById("q-level"),
    qContext: document.getElementById("q-context"),
    qPrompt: document.getElementById("q-prompt"),
    qHint: document.getElementById("q-hint"),
    qOptions: document.getElementById("q-options"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),
    resultHeading: document.getElementById("result-heading"),
    resultSummaryText: document.getElementById("result-summary-text"),
    scoreCards: document.getElementById("score-cards"),
    reportText: document.getElementById("report-text"),
    btnCopy: document.getElementById("btn-copy"),
    copyFeedback: document.getElementById("copy-feedback"),
    btnToggleReview: document.getElementById("btn-toggle-review"),
    reviewList: document.getElementById("review-list"),
    btnRestart: document.getElementById("btn-restart")
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && parsed.answers) {
        return parsed;
      }
    } catch (_) {}
    return null;
  }

  function clearState() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
  }

  function showView(name) {
    els.viewIntro.classList.toggle("hidden", name !== "intro");
    els.viewQuiz.classList.toggle("hidden", name !== "quiz");
    els.viewResults.classList.toggle("hidden", name !== "results");
    els.progressWrapper.classList.toggle("hidden", name !== "quiz");
  }

  function getSection(id) {
    return SECTIONS.find(s => s.id === id);
  }

  function hasAnswer(q) {
    const val = state.answers[q.id];
    if (q.type === "multi") return Array.isArray(val) && val.length > 0;
    return val !== undefined && val !== null;
  }

  function renderQuestion() {
    const q = QUESTIONS[state.currentIndex];
    const sec = getSection(q.section);

    els.sectionLabel.textContent = sec.label;
    els.questionCounter.textContent = `Fråga ${state.currentIndex + 1} av ${QUESTIONS.length}`;
    els.progressFill.style.width = `${Math.round(((state.currentIndex + 1) / QUESTIONS.length) * 100)}%`;

    els.qCategory.textContent = sec.shortLabel;
    els.qLevel.textContent = q.level;
    els.qPrompt.textContent = q.prompt;

    if (q.context) {
      els.qContext.textContent = q.context;
      els.qContext.classList.remove("hidden");
    } else {
      els.qContext.classList.add("hidden");
    }

    if (q.hint) {
      els.qHint.textContent = q.hint;
      els.qHint.classList.remove("hidden");
    } else {
      els.qHint.classList.add("hidden");
    }

    els.qOptions.innerHTML = "";
    const currentAns = state.answers[q.id];
    const isMulti = q.type === "multi";

    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn" + (isMulti ? " multi" : "");
      const isSelected = isMulti
        ? Array.isArray(currentAns) && currentAns.includes(idx)
        : currentAns === idx;
      if (isSelected) btn.classList.add("selected");

      const marker = document.createElement("span");
      marker.className = "option-marker";
      marker.textContent = "✓";

      const label = document.createElement("span");
      label.textContent = optText;

      btn.appendChild(marker);
      btn.appendChild(label);

      btn.addEventListener("click", () => {
        if (isMulti) {
          const arr = Array.isArray(state.answers[q.id]) ? [...state.answers[q.id]] : [];
          const pos = arr.indexOf(idx);
          if (pos === -1) arr.push(idx);
          else arr.splice(pos, 1);
          state.answers[q.id] = arr;
        } else {
          state.answers[q.id] = idx;
        }
        saveState();
        renderQuestion();
      });

      els.qOptions.appendChild(btn);
    });

    if (!q.noDontKnow) {
      const dkBtn = document.createElement("button");
      dkBtn.type = "button";
      dkBtn.className = "option-btn dont-know" + (currentAns === "dk" ? " selected" : "");

      const marker = document.createElement("span");
      marker.className = "option-marker";
      marker.textContent = "?";

      const label = document.createElement("span");
      label.textContent = "Vet ej (hoppa hellre än att gissa)";

      dkBtn.appendChild(marker);
      dkBtn.appendChild(label);

      dkBtn.addEventListener("click", () => {
        state.answers[q.id] = "dk";
        saveState();
        renderQuestion();
      });

      els.qOptions.appendChild(dkBtn);
    }

    els.btnPrev.disabled = state.currentIndex === 0;
    els.btnNext.disabled = !hasAnswer(q);
    els.btnNext.textContent = state.currentIndex === QUESTIONS.length - 1 ? "Visa resultat" : "Nästa →";
  }

  function estimateLevel(score, total) {
    const ratio = total > 0 ? score / total : 0;
    if (ratio < 0.25) return "A1 (helt nybörjare)";
    if (ratio < 0.5) return "A1–A2 (tidig grundnivå)";
    if (ratio < 0.75) return "A2–B1 (på väg mot vardaglig nivå)";
    return "B1+ (god grundförståelse)";
  }

  function renderResults() {
    showView("results");
    els.copyFeedback.textContent = "";
    els.reviewList.classList.add("hidden");
    els.btnToggleReview.textContent = "Visa facit & korta förklaringar";

    const displayName = state.name.trim() || "Försöksperson";
    els.resultHeading.textContent = `Nivåprofil för ${displayName}`;

    const scoredSections = SECTIONS.filter(s => s.scored);
    let totalCorrect = 0;
    let totalQuestions = 0;
    let totalDk = 0;
    const sectionLines = [];

    els.scoreCards.innerHTML = "";

    scoredSections.forEach(sec => {
      const qs = QUESTIONS.filter(q => q.section === sec.id);
      let correct = 0;
      let dk = 0;

      qs.forEach(q => {
        const a = state.answers[q.id];
        if (a === q.answer) correct++;
        if (a === "dk") dk++;
      });

      totalCorrect += correct;
      totalQuestions += qs.length;
      totalDk += dk;

      const pct = Math.round((correct / qs.length) * 100);
      const card = document.createElement("div");
      card.className = "score-card";
      card.innerHTML = `
        <div class="score-card-title">${sec.shortLabel}</div>
        <div class="score-card-value">${correct} / ${qs.length}</div>
        <div class="score-card-bar"><span style="width:${pct}%"></span></div>
      `;
      els.scoreCards.appendChild(card);

      sectionLines.push(`- ${sec.shortLabel}: ${correct}/${qs.length}${dk ? ` (Vet ej: ${dk})` : ""}`);
    });

    const roughLevel = estimateLevel(totalCorrect, totalQuestions);
    els.resultSummaryText.textContent =
      `Totalt ${totalCorrect} av ${totalQuestions} rätt (${totalDk} "Vet ej"). Ungefärlig indikation: ${roughLevel}.`;

    // Self-assessment summary
    const s1 = QUESTIONS.find(q => q.id === "s1");
    const s2 = QUESTIONS.find(q => q.id === "s2");
    const s3 = QUESTIONS.find(q => q.id === "s3");

    const s1Val = state.answers.s1 !== undefined ? s1.options[state.answers.s1] : "–";
    const s2Val = Array.isArray(state.answers.s2) && state.answers.s2.length
      ? state.answers.s2.map(i => s2.options[i]).join(", ")
      : "–";
    const s3Val = Array.isArray(state.answers.s3) && state.answers.s3.length
      ? state.answers.s3.map(i => s3.options[i]).join(", ")
      : "–";

    const reportLines = [
      `Resultat spanska (diagnostiskt test) – ${displayName}`,
      `Totalt: ${totalCorrect}/${totalQuestions} rätt (Vet ej: ${totalDk})`,
      `Grov indikation: ${roughLevel}`,
      "",
      "Per del:",
      ...sectionLines,
      "",
      "Självskattning:",
      `- Upplevd nivå: ${s1Val}`,
      `- Svårast just nu: ${s2Val}`,
      `- Vill främst lära sig: ${s3Val}`
    ];

    els.reportText.value = reportLines.join("\n");

    // Review list
    els.reviewList.innerHTML = "";
    QUESTIONS.filter(q => q.section !== "self").forEach((q, idx) => {
      const a = state.answers[q.id];
      const item = document.createElement("div");
      let statusClass = "wrong";
      let userText = "–";

      if (a === "dk") {
        statusClass = "skipped";
        userText = "Vet ej";
      } else if (a === q.answer) {
        statusClass = "correct";
        userText = q.options[a];
      } else if (a !== undefined) {
        userText = q.options[a];
      }

      item.className = `review-item ${statusClass}`;
      item.innerHTML = `
        <div class="review-q">${idx + 1}. ${q.prompt}</div>
        <div class="review-meta">
          Ditt svar: <strong>${userText}</strong> · Rätt svar: <strong>${q.options[q.answer]}</strong><br/>
          ${q.explain}
        </div>
      `;
      els.reviewList.appendChild(item);
    });
  }

  // Event listeners
  els.btnStart.addEventListener("click", () => {
    state = {
      name: els.playerName.value.trim(),
      currentIndex: 0,
      answers: {}
    };
    saveState();
    showView("quiz");
    renderQuestion();
  });

  els.btnResume.addEventListener("click", () => {
    showView("quiz");
    renderQuestion();
  });

  els.btnPrev.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex--;
      saveState();
      renderQuestion();
    }
  });

  els.btnNext.addEventListener("click", () => {
    if (state.currentIndex < QUESTIONS.length - 1) {
      state.currentIndex++;
      saveState();
      renderQuestion();
    } else {
      renderResults();
    }
  });

  els.btnCopy.addEventListener("click", async () => {
    const text = els.reportText.value;
    try {
      await navigator.clipboard.writeText(text);
      els.copyFeedback.textContent = "Kopierat! Nu kan du klistra in och skicka resultatet.";
    } catch (_) {
      els.reportText.focus();
      els.reportText.select();
      els.reportText.setSelectionRange(0, text.length);
      try {
        const ok = document.execCommand("copy");
        els.copyFeedback.textContent = ok
          ? "Kopierat! Nu kan du klistra in och skicka resultatet."
          : "Markera texten ovan och kopiera manuellt.";
      } catch (__) {
        els.copyFeedback.textContent = "Markera texten ovan och kopiera manuellt.";
      }
    }
  });

  els.btnToggleReview.addEventListener("click", () => {
    const hidden = els.reviewList.classList.toggle("hidden");
    els.btnToggleReview.textContent = hidden
      ? "Visa facit & korta förklaringar"
      : "Dölj facit & förklaringar";
  });

  els.btnRestart.addEventListener("click", () => {
    clearState();
    state = { name: "", currentIndex: 0, answers: {} };
    els.playerName.value = "";
    els.btnResume.classList.add("hidden");
    showView("intro");
  });

  // Init
  const saved = loadState();
  if (saved && Object.keys(saved.answers).length > 0) {
    state = {
      name: typeof saved.name === "string" ? saved.name : "",
      currentIndex:
        typeof saved.currentIndex === "number" &&
        saved.currentIndex >= 0 &&
        saved.currentIndex < QUESTIONS.length
          ? saved.currentIndex
          : 0,
      answers: saved.answers
    };
    els.playerName.value = state.name;
    els.btnResume.classList.remove("hidden");
  }
  showView("intro");
})();
