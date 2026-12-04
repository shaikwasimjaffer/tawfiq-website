// Deep, privacy-first local cookie & on-site signal personalization for Breathing Verses

const CONSENT_COOKIE = "tawfiq_cookie_consent";
const SIGNALS_COOKIE = "tawfiq_section_signals";
const ONE_YEAR_SECONDS = 31536000;

function getCookie(name) {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function setCookie(name, value, maxAge = ONE_YEAR_SECONDS) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

function deleteCookie(name) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=; path=/; max-age=0; SameSite=Lax`;
}

export function getCookieConsent() {
  const cookieVal = getCookie(CONSENT_COOKIE);
  if (cookieVal === "accepted" || cookieVal === "declined") return cookieVal;
  try {
    const lsVal = localStorage.getItem(CONSENT_COOKIE);
    if (lsVal === "accepted" || lsVal === "declined") return lsVal;
  } catch {
    // ignore storage errors
  }
  return null;
}

export function setCookieConsent(status) {
  setCookie(CONSENT_COOKIE, status);
  try {
    localStorage.setItem(CONSENT_COOKIE, status);
  } catch {
    // ignore
  }
  if (status === "declined") {
    deleteCookie(SIGNALS_COOKIE);
    try {
      localStorage.removeItem(SIGNALS_COOKIE);
    } catch {
      // ignore
    }
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("tawfiq:preferences-updated"));
  }
}

export function getSectionSignals() {
  if (getCookieConsent() !== "accepted") return {};
  try {
    const raw = getCookie(SIGNALS_COOKIE) || localStorage.getItem(SIGNALS_COOKIE);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function recordSectionSignal(sectionId) {
  if (getCookieConsent() !== "accepted" || !sectionId) return;
  const signals = getSectionSignals();
  const prev = typeof signals[sectionId] === "object" && signals[sectionId] !== null
    ? signals[sectionId]
    : { count: Number(signals[sectionId]) || 0, lastSeen: 0 };

  signals[sectionId] = {
    count: prev.count + 1,
    lastSeen: Date.now(),
  };

  const serialized = JSON.stringify(signals);
  setCookie(SIGNALS_COOKIE, serialized);
  try {
    localStorage.setItem(SIGNALS_COOKIE, serialized);
  } catch {
    // ignore
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("tawfiq:preferences-updated"));
  }
}

// Weighted semantic dimensions for deep verse matching
const THEME_LEXICON = {
  mercy_forgiveness: {
    phrases: ["despair of the mercy", "forgive all sins", "after hardship, ease", "beyond what it can bear"],
    words: ["mercy", "merciful", "forgive", "forgiver", "forgiveness", "repent", "sin", "sins", "burden", "despair", "return", "ease", "hardship"],
  },
  knowledge_guidance: {
    phrases: ["increase me in knowledge", "guide them to our ways", "rely upon allah", "straight path"],
    words: ["guide", "guidance", "guided", "knowledge", "wisdom", "ways", "light", "path", "understand", "truth", "decided", "learn"],
  },
  remembrance_peace: {
    phrases: ["remembrance of allah", "hearts are assured", "remember me", "recite what is easy"],
    words: ["remembrance", "remember", "heart", "hearts", "assured", "peace", "grateful", "thank", "recite", "recitation", "qur'an", "quran"],
  },
  dawn_prayer: {
    phrases: ["recitation of dawn", "proceed to the remembrance", "patience and prayer"],
    words: ["dawn", "fajr", "morning", "prayer", "pray", "jumu'ah", "witnessed", "establish"],
  },
  night_comfort: {
    phrases: ["indeed i am near", "i will respond", "sufficient for him", "with the patient"],
    words: ["near", "respond", "call upon", "night", "patient", "patience", "sufficient", "comfort", "rely"],
  },
};

const SECTION_TO_THEMES = {
  qaza: { mercy_forgiveness: 1.0, night_comfort: 0.45, dawn_prayer: 0.35 },
  "tawfiq-ai": { knowledge_guidance: 1.0, remembrance_peace: 0.35 },
  quran: { remembrance_peace: 1.0, dawn_prayer: 0.45, knowledge_guidance: 0.3 },
};

// Universal anchor references when no section signals exist yet
const ANCHOR_REFS = new Set([
  "Al-Baqarah · 2:286",
  "Ash-Sharh · 94:5",
  "Ar-Ra'd · 13:28",
  "Az-Zumar · 39:53",
  "Al-Baqarah · 2:186",
  "At-Talaq · 65:7",
]);

function getTimeAndDayBoosts(now = new Date()) {
  const day = now.getDay();
  const hour = now.getHours();
  const boosts = {
    mercy_forgiveness: 0.15,
    knowledge_guidance: 0.15,
    remembrance_peace: 0.2,
    dawn_prayer: 0.1,
    night_comfort: 0.1,
  };

  if (hour >= 4 && hour < 8) {
    boosts.dawn_prayer += 1.1;
    boosts.remembrance_peace += 0.5;
  } else if (hour >= 22 || hour < 4) {
    boosts.night_comfort += 1.1;
    boosts.mercy_forgiveness += 0.6;
  } else {
    boosts.knowledge_guidance += 0.4;
    boosts.remembrance_peace += 0.4;
  }

  if (day === 5) {
    // Friday / Jummah
    boosts.dawn_prayer += 0.8;
    boosts.remembrance_peace += 0.7;
  }

  return boosts;
}

function scoreVerseTheme(text, themeKey) {
  const lex = THEME_LEXICON[themeKey];
  if (!lex) return 0;
  let score = 0;
  for (const phrase of lex.phrases) {
    if (text.includes(phrase)) score += 6;
  }
  for (const word of lex.words) {
    if (text.includes(word)) score += 2.2;
  }
  return score;
}

export function getPrioritizedVerses(verses) {
  if (getCookieConsent() !== "accepted") {
    return { orderedVerses: verses };
  }

  const signals = getSectionSignals();
  const nowMs = Date.now();
  const themeWeights = getTimeAndDayBoosts();

  // Accumulate recency-decayed section weights
  for (const [sectionId, rawVal] of Object.entries(signals)) {
    const mapping = SECTION_TO_THEMES[sectionId];
    if (!mapping) continue;
    const count = typeof rawVal === "object" && rawVal !== null ? rawVal.count || 1 : Number(rawVal) || 1;
    const lastSeen = typeof rawVal === "object" && rawVal !== null ? rawVal.lastSeen || nowMs : nowMs;
    const ageHours = Math.max(0, (nowMs - lastSeen) / 3600000);
    const recencyFactor = Math.exp(-ageHours / 24); // 24h half-life
    const signalStrength = Math.min(count, 6) * (0.5 + 0.5 * recencyFactor);

    for (const [themeKey, ratio] of Object.entries(mapping)) {
      themeWeights[themeKey] = (themeWeights[themeKey] || 0) + signalStrength * ratio;
    }
  }

  const scored = verses.map((verse, originalIndex) => {
    const text = `${verse.reference} ${verse.english}`.toLowerCase();
    let totalScore = 0;

    for (const [themeKey, weight] of Object.entries(themeWeights)) {
      totalScore += scoreVerseTheme(text, themeKey) * weight;
    }

    if (ANCHOR_REFS.has(verse.reference)) {
      totalScore += 2.5;
    }

    return {
      verse,
      score: totalScore,
      surah: verse.reference.split("·")[0].trim(),
      originalIndex,
    };
  });

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.originalIndex - b.originalIndex;
  });

  // Diversity pass for the top 12 verses so consecutive verses aren't from the same Surah
  const topPool = scored.slice(0, 12);
  const rest = scored.slice(12);
  const diversified = [];
  let lastSurah = null;

  while (topPool.length > 0) {
    const nextIdx = topPool.findIndex((item) => item.surah !== lastSurah);
    const pickIdx = nextIdx !== -1 ? nextIdx : 0;
    const [picked] = topPool.splice(pickIdx, 1);
    diversified.push(picked);
    lastSurah = picked.surah;
  }

  return {
    orderedVerses: [...diversified, ...rest].map((item) => item.verse),
  };
}
