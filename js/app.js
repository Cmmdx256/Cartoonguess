const DATA = window.CARTOON_GUESS_DATA;

const translations = {
  tr: {
    title: "Çizgi Film Renk Tahmini",
    intro: "Karakteri gör, sorulan saç, ten, kıyafet veya detay sorusunu tahmin et.",
    subtitle: "Oyun her tur soru türünü kendi seçer.",
    play: "Oyna",
    settings: "Ayarlar",
    settingsTitle: "Oyun tercihleri",
    language: "Dil",
    background: "Arkaplan",
    light: "Beyaz",
    dark: "Siyah",
    save: "Kaydet",
    score: "Skor",
    streak: "Seri",
    round: "Tur",
    hairColor: "Saç rengi",
    hairShape: "Saç şekli",
    skinColor: "Ten/Gövde",
    outfitColor: "Kıyafet rengi",
    outfitShape: "Kıyafet tipi",
    accessoryColor: "Detay rengi",
    reveal: "Cevabı Aç",
    hide: "Cevabı Gizle",
    next: "Sonraki",
    randomMode: "Rastgele Soru",
    qHairColor: "Saç veya baş rengi hangisi?",
    qHairShape: "Saç şekli hangisi?",
    qSkinColor: "Ten, kürk ya da gövde rengi hangisi?",
    qOutfitColor: "Ana kıyafet rengi hangisi?",
    qOutfitShape: "Kıyafet tipi hangisi?",
    qAccessoryColor: "Aksesuar ya da detay rengi hangisi?",
    choose: "Cevabı seç; doğru bilgiler kartta açılacak.",
    correct: "Doğru",
    wrong: "Doğru cevap",
    tone: "Detay",
    hint: "İpucu"
  },
  en: {
    title: "Cartoon Color Guess",
    intro: "See the character and guess the requested hair, skin, outfit, or detail question.",
    subtitle: "The game chooses a random question type each round.",
    play: "Play",
    settings: "Settings",
    settingsTitle: "Game preferences",
    language: "Language",
    background: "Background",
    light: "White",
    dark: "Black",
    save: "Save",
    score: "Score",
    streak: "Streak",
    round: "Round",
    hairColor: "Hair color",
    hairShape: "Hair shape",
    skinColor: "Skin/Body",
    outfitColor: "Outfit color",
    outfitShape: "Outfit type",
    accessoryColor: "Detail color",
    reveal: "Reveal Answer",
    hide: "Hide Answer",
    next: "Next",
    randomMode: "Random Question",
    qHairColor: "Which hair or head color is it?",
    qHairShape: "Which hair shape is it?",
    qSkinColor: "Which skin, fur, or body color is it?",
    qOutfitColor: "Which main outfit color is it?",
    qOutfitShape: "Which outfit type is it?",
    qAccessoryColor: "Which accessory or detail color is it?",
    choose: "Pick an answer; the correct details will open on the card.",
    correct: "Correct",
    wrong: "The correct answer is",
    tone: "Detail",
    hint: "Hint"
  },
  ru: {
    title: "Угадай Цвет Мультгероя",
    intro: "Посмотри на героя и угадай цвет или форму волос, кожи, одежды или детали.",
    subtitle: "Игра сама выбирает случайный тип вопроса.",
    play: "Играть",
    settings: "Настройки",
    settingsTitle: "Параметры игры",
    language: "Язык",
    background: "Фон",
    light: "Белый",
    dark: "Черный",
    save: "Сохранить",
    score: "Очки",
    streak: "Серия",
    round: "Раунд",
    hairColor: "Цвет волос",
    hairShape: "Форма волос",
    skinColor: "Кожа/тело",
    outfitColor: "Цвет одежды",
    outfitShape: "Тип одежды",
    accessoryColor: "Цвет детали",
    reveal: "Открыть ответ",
    hide: "Скрыть ответ",
    next: "Дальше",
    randomMode: "Случайный вопрос",
    qHairColor: "Какого цвета волосы или голова?",
    qHairShape: "Какая форма волос?",
    qSkinColor: "Какого цвета кожа, шерсть или тело?",
    qOutfitColor: "Какого цвета основная одежда?",
    qOutfitShape: "Какой тип одежды?",
    qAccessoryColor: "Какого цвета аксессуар или деталь?",
    choose: "Выбери ответ; правильные детали откроются на карточке.",
    correct: "Верно",
    wrong: "Правильный ответ",
    tone: "Деталь",
    hint: "Подсказка"
  }
};

const questionConfig = [
  { key: "hairColor", question: "qHairColor", answerEl: "hairAnswer", dotEl: "hairDot" },
  { key: "hairShape", question: "qHairShape", answerEl: "hairShapeAnswer", dotEl: "hairShapeDot" },
  { key: "skinColor", question: "qSkinColor", answerEl: "skinAnswer", dotEl: "skinDot" },
  { key: "outfitColor", question: "qOutfitColor", answerEl: "outfitAnswer", dotEl: "outfitDot" },
  { key: "outfitShape", question: "qOutfitShape", answerEl: "outfitShapeAnswer", dotEl: "outfitShapeDot" },
  { key: "accessoryColor", question: "qAccessoryColor", answerEl: "accessoryAnswer", dotEl: "accessoryDot" }
];

const state = {
  score: 0,
  streak: 0,
  round: 1,
  maxRounds: 10,
  language: localStorage.getItem("cartoonGuessLanguage") || "tr",
  theme: localStorage.getItem("cartoonGuessTheme") || "light",
  answered: false,
  current: null,
  questionType: "hairColor",
  correctId: "",
  recentRounds: []
};

const imageCache = new Map();

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const t = (key) => translations[state.language][key] || translations.tr[key] || key;

const els = {
  score: $("#score"),
  streak: $("#streak"),
  round: $("#round"),
  universe: $("#universe"),
  roleLabel: $("#roleLabel"),
  characterName: $("#characterName"),
  characterImage: $("#characterImage"),
  characterFallback: $("#characterFallback"),
  questionText: $("#questionText"),
  choices: $("#choices"),
  feedback: $("#feedback"),
  progressLabel: $("#progressLabel"),
  progressBar: $("#progressBar"),
  modeLabel: $("#modeLabel"),
  revealBtn: $("#revealBtn"),
  nextBtn: $("#nextBtn"),
  hintBtn: $("#hintBtn"),
  settingsModal: $("#settingsModal"),
  languageSelect: $("#languageSelect"),
  particles: $("#particles")
};

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function localizedOption(option) {
  const [name, detail] = option.labels[state.language] || option.labels.tr;
  return { ...option, name, detail };
}

function hexDistance(a, b) {
  if (!a || !b) {
    return 0;
  }

  const left = a.replace("#", "");
  const right = b.replace("#", "");
  const ar = parseInt(left.slice(0, 2), 16);
  const ag = parseInt(left.slice(2, 4), 16);
  const ab = parseInt(left.slice(4, 6), 16);
  const br = parseInt(right.slice(0, 2), 16);
  const bg = parseInt(right.slice(2, 4), 16);
  const bb = parseInt(right.slice(4, 6), 16);

  return Math.hypot(ar - br, ag - bg, ab - bb);
}

function optionById(poolName, id) {
  const option = DATA.answerPools[poolName].find((item) => item.id === id);
  return option ? localizedOption(option) : null;
}

function localizedField(item, key) {
  return item[key][state.language] || item[key].tr;
}

function makeOptions(poolName, correctId) {
  const correct = optionById(poolName, correctId);
  const options = [correct];
  const used = new Set([correct.id]);

  const pool = DATA.answerPools[poolName];
  const similarFirst = shuffle(pool).sort((a, b) => {
    if (correct.hex && a.hex && b.hex) {
      return hexDistance(a.hex, correct.hex) - hexDistance(b.hex, correct.hex);
    }

    const aSameKind = Boolean(a.hex) === Boolean(correct.hex);
    const bSameKind = Boolean(b.hex) === Boolean(correct.hex);
    return Number(bSameKind) - Number(aSameKind);
  });

  for (const option of similarFirst) {
    if (!used.has(option.id)) {
      options.push(localizedOption(option));
      used.add(option.id);
    }

    if (options.length === 4) {
      break;
    }
  }

  return shuffle(options);
}

function createParticles() {
  els.particles.innerHTML = "";

  for (let i = 0; i < 90; i += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.setProperty("--left", `${Math.random() * 100}%`);
    particle.style.setProperty("--size", `${Math.random() * 3 + 2}px`);
    particle.style.setProperty("--duration", `${Math.random() * 2.2 + 2.4}s`);
    particle.style.setProperty("--delay", `${Math.random() * -4}s`);
    particle.style.setProperty("--drift", `${Math.random() * 90 - 45}px`);
    particle.style.setProperty("--opacity", `${Math.random() * 0.55 + 0.28}`);
    els.particles.appendChild(particle);
  }

  $$(".zeyn-line span").forEach((span, index) => {
    span.style.setProperty("--i", index);
  });
}

function applyTranslations() {
  document.documentElement.lang = state.language;

  $$("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });

  els.languageSelect.value = state.language;
  els.modeLabel.textContent = t("randomMode");

  if (state.current) {
    els.roleLabel.textContent = localizedField(state.current, "role");
    setAnswerStrip(state.current);
    renderQuestion();
    if (!state.answered) {
      els.feedback.textContent = t("choose");
      renderChoices(makeOptions(state.questionType, state.correctId));
    }
  }

  els.revealBtn.textContent = document.body.classList.contains("answers-hidden") ? t("reveal") : t("hide");
}

function applyTheme() {
  document.body.classList.toggle("theme-light", state.theme === "light");
  document.body.classList.toggle("theme-dark", state.theme === "dark");
  $$("[data-theme-choice]").forEach((button) => {
    button.classList.toggle("active", button.dataset.themeChoice === state.theme);
  });
}

function setCharacter(character) {
  els.universe.textContent = character.universe;
  els.roleLabel.textContent = localizedField(character, "role");
  els.characterName.textContent = character.name;
  els.characterImage.alt = character.name;
  els.characterFallback.textContent = "LOAD";
  els.characterImage.classList.add("is-changing");

  window.setTimeout(() => {
    if (character.image) {
      showCharacterImage(character.image);
    } else if (character.wiki) {
      showCharacterLoading();
      loadWikiImage(character).then((src) => {
        if (state.current === character && src) {
          showCharacterImage(src);
        } else if (state.current === character) {
          showCharacterFallback(character);
        }
      });
    } else {
      showCharacterFallback(character);
    }
    els.characterImage.classList.remove("is-changing");
  }, 120);
}

els.characterImage.addEventListener("error", () => {
  if (state.current) {
    showCharacterFallback(state.current);
  }
});

function showCharacterImage(src) {
  els.characterImage.src = src;
  els.characterImage.classList.remove("is-hidden");
  els.characterFallback.classList.remove("is-visible");
}

function showCharacterLoading() {
  els.characterFallback.textContent = "...";
  els.characterImage.removeAttribute("src");
  els.characterImage.classList.add("is-hidden");
  els.characterFallback.classList.add("is-visible");
}

function showCharacterFallback(character) {
  els.characterFallback.textContent = character.name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();
  els.characterImage.removeAttribute("src");
  els.characterImage.classList.add("is-hidden");
  els.characterFallback.classList.add("is-visible");
}

async function loadWikiImage(character) {
  const cacheKey = `${character.wiki.lang}:${character.wiki.title}`;

  if (imageCache.has(cacheKey)) {
    return imageCache.get(cacheKey);
  }

  try {
    const url = `https://${character.wiki.lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(character.wiki.title)}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Image lookup failed for ${character.name}`);
    }

    const summary = await response.json();
    const src = summary.originalimage?.source || summary.thumbnail?.source || "";
    imageCache.set(cacheKey, src);
    return src;
  } catch (error) {
    imageCache.set(cacheKey, "");
    return "";
  }
}

function setAnswerStrip(character) {
  questionConfig.forEach((config) => {
    const answer = optionById(config.key, character.answers[config.key]);
    const dot = $(`#${config.dotEl}`);
    const label = $(`#${config.answerEl}`);

    if (answer.hex) {
      dot.textContent = "";
      dot.style.setProperty("--dot", answer.hex);
      dot.classList.remove("text-dot");
    } else {
      dot.textContent = answer.name.slice(0, 1).toUpperCase();
      dot.style.removeProperty("--dot");
      dot.classList.add("text-dot");
    }

    label.textContent = `${answer.name} · ${answer.detail}`;
  });
}

function renderQuestion() {
  const config = questionConfig.find((item) => item.key === state.questionType);
  els.questionText.textContent = t(config.question);
}

function renderChoices(options) {
  els.choices.innerHTML = "";

  options.forEach((option) => {
    const button = document.createElement("button");
    const isColor = Boolean(option.hex);
    button.className = `choice${isColor ? "" : " choice-text"}`;
    button.type = "button";
    button.dataset.id = option.id;
    button.innerHTML = `
      <i class="choice-chip${isColor ? "" : " text-chip"}" ${isColor ? `style="--chip: ${option.hex}"` : ""} aria-hidden="true">${isColor ? "" : option.name.slice(0, 1).toUpperCase()}</i>
      <span>
        <strong>${option.name}</strong>
        <span>${option.detail}</span>
      </span>
    `;
    button.addEventListener("click", () => answer(option.id));
    els.choices.appendChild(button);
  });
}

function updateStats() {
  els.score.textContent = state.score;
  els.streak.textContent = state.streak;
  els.round.textContent = state.round;
  els.modeLabel.textContent = t("randomMode");
  els.progressLabel.textContent = `${state.round} / ${state.maxRounds}`;
  els.progressBar.style.width = `${Math.min((state.round / state.maxRounds) * 100, 100)}%`;
}

function hideAnswers() {
  document.body.classList.add("answers-hidden");
  els.revealBtn.textContent = t("reveal");
}

function showAnswers() {
  document.body.classList.remove("answers-hidden");
  els.revealBtn.textContent = t("hide");
}

function startRound(advanceRound) {
  if (advanceRound) {
    state.round = state.round >= state.maxRounds ? 1 : state.round + 1;
  }

  state.answered = false;
  const next = pickNextRound();
  state.current = next.character;
  state.questionType = next.questionType;
  state.correctId = state.current.answers[state.questionType];

  setCharacter(state.current);
  setAnswerStrip(state.current);
  renderQuestion();
  els.feedback.className = "feedback";
  els.feedback.textContent = t("choose");
  renderChoices(makeOptions(state.questionType, state.correctId));
  hideAnswers();
  updateStats();
}

function pickNextRound() {
  const maxAttempts = Math.min(80, DATA.characters.length * questionConfig.length);
  let candidate = null;

  for (let i = 0; i < maxAttempts; i += 1) {
    const character = randomItem(DATA.characters);
    const questionType = randomItem(questionConfig).key;
    const key = `${character.name}|${questionType}`;
    candidate = { character, questionType, key };

    if (!state.recentRounds.includes(key)) {
      break;
    }
  }

  state.recentRounds.push(candidate.key);
  const memorySize = Math.min(18, Math.max(8, Math.floor(DATA.characters.length * 0.75)));
  state.recentRounds = state.recentRounds.slice(-memorySize);
  return candidate;
}

function answer(selectedId) {
  if (state.answered) {
    return;
  }

  state.answered = true;
  const correct = optionById(state.questionType, state.correctId);
  const isCorrect = selectedId === state.correctId;

  $$(".choice").forEach((button) => {
    button.disabled = true;

    if (button.dataset.id === state.correctId) {
      button.classList.add("correct");
    } else if (button.dataset.id === selectedId) {
      button.classList.add("wrong");
    }
  });

  if (isCorrect) {
    state.streak += 1;
    state.score += 10 + Math.min(state.streak * 2, 20);
    els.feedback.className = "feedback good";
    els.feedback.textContent = `${t("correct")}: ${correct.name}. ${t("tone")}: ${correct.detail}.`;
  } else {
    state.streak = 0;
    els.feedback.className = "feedback bad";
    els.feedback.textContent = `${t("wrong")} ${correct.name}. ${t("tone")}: ${correct.detail}.`;
  }

  showAnswers();
  updateStats();
}

function openSettings() {
  if (typeof els.settingsModal.showModal === "function") {
    els.settingsModal.showModal();
  }
}

$("#playBtn").addEventListener("click", () => {
  document.body.classList.remove("is-menu");
  document.body.classList.add("is-playing");
});

$("#openSettingsStart").addEventListener("click", openSettings);
$("#openSettingsGame").addEventListener("click", openSettings);

els.revealBtn.addEventListener("click", () => {
  if (document.body.classList.contains("answers-hidden")) {
    showAnswers();
  } else {
    hideAnswers();
  }
});

els.nextBtn.addEventListener("click", () => startRound(true));

els.hintBtn.addEventListener("click", () => {
  els.feedback.className = "feedback";
  els.feedback.textContent = `${t("hint")}: ${localizedField(state.current, "hint")}`;
});

els.languageSelect.addEventListener("change", () => {
  state.language = els.languageSelect.value;
  localStorage.setItem("cartoonGuessLanguage", state.language);
  applyTranslations();
});

$$("[data-theme-choice]").forEach((button) => {
  button.addEventListener("click", () => {
    state.theme = button.dataset.themeChoice;
    localStorage.setItem("cartoonGuessTheme", state.theme);
    applyTheme();
  });
});

createParticles();
applyTheme();
applyTranslations();
startRound(false);
