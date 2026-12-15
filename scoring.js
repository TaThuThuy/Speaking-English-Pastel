/* =========================================================
   A2-B1 INTELLIGENT PHONETIC RECOVERY, TRANSLATION & SCORING ENGINE
   ========================================================= */

const STOP_WORDS = new Set([
  "the", "is", "are", "am", "was", "were", "a", "an", "to", "of", "and",
  "in", "on", "at", "for", "with", "it", "they", "them", "he", "she",
  "my", "his", "her", "their", "our", "your", "i", "we", "you", "that",
  "this", "be", "can", "may", "do", "does", "not", "have", "has", "had",
  "will", "would", "could", "should", "very", "really", "some", "many", "much"
]);

const FILLER_WORDS = new Set([
  "um", "uh", "uhm", "er", "erm", "ah", "hmm", "hm", "umm", "uhh"
]);

// Common Vietnamese learner pronunciation -> Speech-to-Text misrecognitions
const PHONETIC_PHRASE_MAP = [
  [/\bfull top\b/gi, "Phu Tho"],
  [/\bfood to\b/gi, "Phu Tho"],
  [/\bfood though\b/gi, "Phu Tho"],
  [/\bfu tho\b/gi, "Phu Tho"],
  [/\bfoo toe\b/gi, "Phu Tho"],
  [/\bphoto province\b/gi, "Phu Tho province"],
  [/\bhow long bay\b/gi, "Ha Long Bay"],
  [/\bhello bay\b/gi, "Ha Long Bay"],
  [/\bha long\b/gi, "Ha Long"],
  [/\bside seeing\b/gi, "sightseeing"],
  [/\bsite seeing\b/gi, "sightseeing"],
  [/\bsight seeing\b/gi, "sightseeing"],
  [/\bvietnam is\b/gi, "Vietnamese"],
  [/\bviet nam ease\b/gi, "Vietnamese"],
  [/\bvietnam ease\b/gi, "Vietnamese"],
  [/\bcomfort table\b/gi, "comfortable"],
  [/\bcomfor table\b/gi, "comfortable"],
  [/\byour girl\b/gi, "yoga"],
  [/\byoka\b/gi, "yoga"],
  [/\brain force[ds]?\b/gi, "reinforced"],
  [/\bre enforce[ds]?\b/gi, "reinforced"],
  [/\bunplug in\b/gi, "unplugging"],
  [/\bon plugging\b/gi, "unplugging"],
  [/\bun plugging\b/gi, "unplugging"],
  [/\breuse able\b/gi, "reusable"],
  [/\bre usable\b/gi, "reusable"],
  [/\bbaby cute\b/gi, "BBQ"],
  [/\bb b q\b/gi, "BBQ"],
  [/\bmind full ness\b/gi, "mindfulness"],
  [/\bvege tables?\b/gi, "vegetables"],
  [/\bhome work\b/gi, "homework"],
  [/\bweek ends?\b/gi, "weekends"],
  [/\bevery day\b/gi, "everyday"],
  [/\bbad min ton\b/gi, "badminton"],
  [/\bbed minton\b/gi, "badminton"],
  [/\bfoot ball\b/gi, "football"],
  [/\bvolley ball\b/gi, "volleyball"],
  [/\bsmart phone\b/gi, "smartphone"],
  [/\bclass mates?\b/gi, "classmates"],
  [/\bhouse work\b/gi, "housework"],
  [/\bfriend ships?\b/gi, "friendships"],
  [/\bhome town\b/gi, "hometown"],
  [/\bwork place\b/gi, "workplace"],
  [/\bsuper markets?\b/gi, "supermarkets"],
  [/\bfast food\b/gi, "fast-food"],
  [/\bfive day\b/gi, "five-day"],
  [/\bnote taking\b/gi, "note-taking"],
  [/\bhome cooked\b/gi, "home-cooked"],
  [/\bpart time\b/gi, "part-time"],
  [/\blong term\b/gi, "long-term"],
  [/\bsingle use\b/gi, "single-use"]
];

// A2-B1 Semantic Synonym Clusters so students get full credit for simpler words
const SYNONYM_CLUSTERS = [
  ["happy", "happier", "fun", "enjoy", "enjoyable", "excited", "exciting", "good", "great", "wonderful"],
  ["relax", "relaxed", "relaxing", "rest", "comfortable", "peaceful", "calm", "pleasant", "fresh"],
  ["healthy", "healthier", "health", "fit", "strong", "stronger", "energy", "active"],
  ["cheap", "cheaper", "inexpensive", "save", "money", "affordable"],
  ["expensive", "cost", "costs", "money"],
  ["quick", "quickly", "fast", "easy", "easily", "convenient", "time"],
  ["study", "studying", "learn", "learning", "lessons", "homework", "school", "university", "exam", "exams", "subjects"],
  ["friends", "friend", "classmates", "people", "others", "together", "family", "parents", "sister", "brother", "cousin", "aunt", "uncle"],
  ["clean", "tidy", "neat"],
  ["useful", "helpful", "important", "meaningful", "special", "necessary"],
  ["tired", "stressed", "stress", "busy", "difficult", "hard", "problem", "problems"],
  ["protect", "safe", "safer", "reduce", "damage"]
];

const B1_DISCOURSE_MARKERS = [
  "in my opinion", "i think", "first", "firstly", "second", "also",
  "because", "so", "however", "for these reasons", "especially",
  "prefer", "useful", "comfortable", "convenient", "important",
  "relax", "healthy", "save time", "save money", "for example",
  "i do not choose", "don't choose", "instead", "therefore", "moreover",
  "when", "while", "if", "and", "but"
];

// Lightweight English -> Vietnamese vocabulary & pattern glossing for A2-B1 student answers
const EN_VI_GLOSSARY = {
  "in my opinion": "theo ý kiến của tôi",
  "for these reasons": "vì những lý do này",
  "i do not choose": "tôi không chọn",
  "i don't choose": "tôi không chọn",
  "is the best choice": "là lựa chọn tốt nhất",
  "are the best choice": "là lựa chọn tốt nhất",
  "i think": "tôi nghĩ",
  "i prefer": "tôi thích hơn",
  "i like": "tôi thích",
  "i enjoy": "tôi thích",
  "i love": "tôi yêu",
  "i come from": "tôi đến từ",
  "i live in": "tôi sống ở",
  "i am a student": "tôi là sinh viên",
  "because": "bởi vì",
  "first": "đầu tiên là",
  "also": "ngoài ra",
  "however": "tuy nhiên",
  "sometimes": "thỉnh thoảng",
  "usually": "thường xuyên",
  "often": "thường",
  "bedroom": "phòng ngủ",
  "house": "ngôi nhà",
  "apartment": "căn hộ",
  "garden": "khu vườn",
  "quiet": "yên tĩnh",
  "comfortable": "thoải mái",
  "peaceful": "yên bình",
  "hometown": "quê hương",
  "weather": "thời tiết",
  "cool": "mát mẻ",
  "sunny": "có nắng",
  "hot": "nóng",
  "cold": "lạnh",
  "rain": "mưa",
  "raining": "trời mưa",
  "autumn": "mùa thu",
  "summer": "mùa hè",
  "winter": "mùa đông",
  "study": "học tập",
  "studying": "việc học",
  "homework": "bài tập về nhà",
  "exam": "kỳ thi",
  "exams": "các kỳ thi",
  "schedule": "thời gian biểu",
  "memory": "trí nhớ",
  "teaching others": "dạy lại cho người khác",
  "breaks": "nghỉ giải lao",
  "yoga": "tập yoga",
  "fruits and vegetables": "trái cây và rau xanh",
  "vitamins": "vitamin",
  "healthy": "khỏe mạnh",
  "health": "sức khỏe",
  "energy": "năng lượng",
  "relax": "thư giãn",
  "stress": "căng thẳng",
  "stressed": "bị căng thẳng",
  "tired": "mệt mỏi",
  "friends": "bạn bè",
  "family": "gia đình",
  "parents": "bố mẹ",
  "sister": "em/chị gái",
  "mother": "mẹ",
  "music": "âm nhạc",
  "movies": "phim ảnh",
  "books": "sách",
  "cook": "nấu ăn",
  "bus": "xe buýt",
  "coach": "xe khách",
  "motorbike": "xe máy",
  "cheap": "rẻ",
  "convenient": "tiện lợi",
  "save time": "tiết kiệm thời gian",
  "save money": "tiết kiệm tiền",
  "sports": "thể thao",
  "football": "bóng đá",
  "badminton": "cầu lông",
  "swimming": "bơi lội",
  "english": "tiếng Anh",
  "laptop": "máy tính xách tay",
  "smartphone": "điện thoại thông minh",
  "photo album": "album ảnh",
  "sightseeing": "đi tham quan ngắm cảnh",
  "book": "cuốn sách",
  "park": "công viên",
  "formal clothes": "trang phục trang trọng",
  "bbq party": "tiệc nướng BBQ",
  "vietnamese restaurant": "nhà hàng Việt Nam",
  "online learning platforms": "nền tảng học trực tuyến",
  "robotic vacuum cleaner": "robot hút bụi",
  "reinforced walls": "tường gia cố chắc chắn",
  "earthquakes": "động đất",
  "donating money": "quyên góp tiền",
  "storm": "cơn bão",
  "unplugging electronic devices": "rút phích cắm thiết bị điện tử",
  "save electricity": "tiết kiệm điện",
  "reusable water bottles": "bình nước tái sử dụng",
  "plastic waste": "rác thải nhựa"
};

function phoneticSkeleton(word) {
  return word
    .toLowerCase()
    .replace(/[^a-z]/g, "")
    .replace(/ph/g, "f")
    .replace(/th/g, "t")
    .replace(/sh/g, "s")
    .replace(/ch/g, "c")
    .replace(/ck/g, "k")
    .replace(/qu/g, "kw")
    .replace(/[vw]/g, "v")
    .replace(/[sz]/g, "s")
    .replace(/[dt]/g, "t")
    .replace(/[bp]/g, "p")
    .replace(/[cgkq]/g, "k")
    .replace(/[mn]/g, "n")
    .replace(/[lr]/g, "l")
    .replace(/(ing|ed|es|s)$/g, "")
    .replace(/[aeiouy]+/g, "a");
}

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const matrix = Array.from({ length: b.length + 1 }, (_, i) => [i]);
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      const cost = b[i - 1] === a[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[b.length][a.length];
}

function wordSimilarity(spoken, target) {
  const s = spoken.toLowerCase().replace(/[^a-z]/g, "");
  const t = target.toLowerCase().replace(/[^a-z]/g, "");
  if (!s || !t) return 0;
  if (s === t) return 1;

  const maxLen = Math.max(s.length, t.length);
  const rawSim = 1 - levenshtein(s, t) / maxLen;

  const skelS = phoneticSkeleton(s);
  const skelT = phoneticSkeleton(t);
  const skelMax = Math.max(skelS.length, skelT.length, 1);
  const skelSim = 1 - levenshtein(skelS, skelT) / skelMax;

  return Math.max(rawSim, skelSim * 0.96);
}

function extractKeywords(text) {
  const cleaned = text
    .toLowerCase()
    .replace(/[^a-z0-9\s'-]/g, " ")
    .split(/\s+/)
    .filter(w => w.length >= 4 && !STOP_WORDS.has(w));
  return Array.from(new Set(cleaned));
}

/**
 * Recovers intended words from A2-B1 speech recognition output using:
 * 1) Filler removal ("um", "uh")
 * 2) Vietnamese-English phonetic phrase dictionary
 * 3) Context-aware fuzzy word & compound-word matching against target answer/question
 */
function recoverIntendedSpeech(rawTranscript, contextText = "", enabled = true) {
  const original = (rawTranscript || "").trim();
  if (!original) {
    return { interpreted: "", corrections: [] };
  }

  // Remove hesitation fillers
  let text = original
    .split(/\s+/)
    .filter(w => !FILLER_WORDS.has(w.toLowerCase().replace(/[^a-z]/g, "")))
    .join(" ");

  if (!enabled) {
    return { interpreted: text, corrections: [] };
  }

  const corrections = [];

  // 1. Apply phrase-level phonetic replacements
  PHONETIC_PHRASE_MAP.forEach(([regex, replacement]) => {
    const match = text.match(regex);
    if (match && match[0].toLowerCase() !== replacement.toLowerCase()) {
      corrections.push({ from: match[0], to: replacement });
      text = text.replace(regex, replacement);
    }
  });

  // 2. Context-aware fuzzy matching against target keywords
  const targetVocab = extractKeywords(contextText);
  if (targetVocab.length > 0) {
    const tokens = text.split(/\s+/);
    const outTokens = [];

    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      const cleanTok = tok.toLowerCase().replace(/[^a-z]/g, "");
      const punct = tok.replace(/[a-zA-Z0-9'-]/g, "");

      // Check if two adjacent short words form a single target compound word (e.g., "air port" -> "airport")
      if (i + 1 < tokens.length) {
        const nextClean = tokens[i + 1].toLowerCase().replace(/[^a-z]/g, "");
        const merged = cleanTok + nextClean;
        if (merged.length >= 6) {
          const exactCompound = targetVocab.find(tv => tv === merged);
          if (exactCompound) {
            const fromPair = `${tok} ${tokens[i + 1]}`;
            corrections.push({ from: fromPair, to: exactCompound });
            outTokens.push(exactCompound + tokens[i + 1].replace(/[a-zA-Z0-9'-]/g, ""));
            i += 1;
            continue;
          }
        }
      }

      if (cleanTok.length >= 4 && !STOP_WORDS.has(cleanTok) && !targetVocab.includes(cleanTok)) {
        let bestWord = null;
        let bestScore = 0;
        for (const tv of targetVocab) {
          if (Math.abs(tv.length - cleanTok.length) > 3) continue;
          const sim = wordSimilarity(cleanTok, tv);
          if (sim > bestScore) {
            bestScore = sim;
            bestWord = tv;
          }
        }
        if (bestWord && bestScore >= 0.74) {
          corrections.push({ from: tok.replace(/[^a-zA-Z]/g, ""), to: bestWord });
          outTokens.push(bestWord + punct);
          continue;
        }
      }

      outTokens.push(tok);
    }

    text = outTokens.join(" ");
  }

  // Deduplicate corrections
  const uniqueCorrections = [];
  const seen = new Set();
  for (const c of corrections) {
    const key = `${c.from.toLowerCase()}->${c.to.toLowerCase()}`;
    if (!seen.has(key) && c.from.toLowerCase() !== c.to.toLowerCase()) {
      seen.add(key);
      uniqueCorrections.push(c);
    }
  }

  return { interpreted: text, corrections: uniqueCorrections };
}

/**
 * Generates a helpful Vietnamese translation/gloss of what the student said
 */
function translateStudentSpeechToVi(interpretedText, sampleEn = "", sampleVi = "") {
  const clean = (interpretedText || "").trim();
  if (!clean) return "";

  // Check high overlap with sample answer -> return sample translation with note
  const sampleKws = extractKeywords(sampleEn);
  const userLower = clean.toLowerCase();
  const hits = sampleKws.filter(k => userLower.includes(k));
  if (sampleVi && sampleKws.length > 0 && hits.length / sampleKws.length >= 0.65) {
    return `${sampleVi} (Ý bạn nói bám rất sát bài mẫu chuẩn!)`;
  }

  // Otherwise build a clear phrase-by-phrase Vietnamese meaning gloss
  let translated = clean;
  const sortedPhrases = Object.keys(EN_VI_GLOSSARY).sort((a, b) => b.length - a.length);
  for (const enPhrase of sortedPhrases) {
    const escaped = enPhrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const rx = new RegExp(`\\b${escaped}\\b`, "gi");
    translated = translated.replace(rx, `[${EN_VI_GLOSSARY[enPhrase]}]`);
  }

  return `Ý chính câu bạn nói: ${translated}`;
}

function hasSemanticKeywordMatch(keyword, lowerUserText) {
  if (lowerUserText.includes(keyword)) return true;
  for (const cluster of SYNONYM_CLUSTERS) {
    if (cluster.includes(keyword)) {
      if (cluster.some(syn => lowerUserText.includes(syn))) return true;
    }
  }
  return false;
}

function evaluateB1Speech({ transcript, sampleText, questionText = "", partType, durationSec, smartPhonetic = true }) {
  const { interpreted, corrections } = recoverIntendedSpeech(
    transcript,
    `${questionText} ${sampleText}`,
    smartPhonetic
  );

  const words = interpreted
    .toLowerCase()
    .replace(/[^a-z0-9\s'-]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  const wordCount = words.length;
  const lowerText = interpreted.toLowerCase();

  if (wordCount === 0) {
    return {
      total: 0,
      contentScore: 0,
      fluencyScore: 0,
      vocabScore: 0,
      wordCount: 0,
      wpm: 0,
      interpretedText: "",
      corrections: [],
      bandLabel: "Chưa có dữ liệu (0.0/10)",
      headline: "Chưa nghe thấy câu trả lời của bạn",
      contentNote: "Hãy bấm nói lại hoặc gõ câu trả lời tiếng Anh vào khung để thầy/cô AI chấm nhé!",
      fluencyNote: "0 từ được ghi nhận.",
      vocabNote: "Chưa có từ nối hoặc từ vựng nào.",
      matchedKeywords: [],
      missedKeywords: extractKeywords(sampleText).slice(0, 6)
    };
  }

  // 1. Content & Communicative Meaning (Max 4.0) — Generous A2-B1 semantic matching
  const sampleKeywords = extractKeywords(sampleText);
  const matchedKeywords = sampleKeywords.filter(kw => hasSemanticKeywordMatch(kw, lowerText));
  const missedKeywords = sampleKeywords.filter(kw => !hasSemanticKeywordMatch(kw, lowerText)).slice(0, 6);

  const targetKwCount = Math.max(1, Math.min(sampleKeywords.length, partType === "part1" ? 5 : 10));
  const keywordRatio = Math.min(1, matchedKeywords.length / targetKwCount);

  let structureBonus = 0;
  if (partType === "part2") {
    if (lowerText.includes("opinion") || lowerText.includes("best choice") || lowerText.includes("think") || lowerText.includes("choose")) structureBonus += 0.45;
    if (lowerText.includes("first") || lowerText.includes("because") || lowerText.includes("help")) structureBonus += 0.45;
    if (lowerText.includes("not choose") || lowerText.includes("don't choose") || lowerText.includes("but")) structureBonus += 0.45;
    if (lowerText.includes("reasons") || lowerText.includes("also") || lowerText.includes("so")) structureBonus += 0.25;
  } else {
    if (lowerText.includes("because") || lowerText.includes("so") || lowerText.includes("and") || lowerText.includes("when")) structureBonus += 0.55;
  }

  let contentScore = Math.min(4.0, Number((keywordRatio * 2.8 + structureBonus).toFixed(1)));
  if (wordCount >= 5 && contentScore < 2.0) contentScore = 2.0;

  // 2. Fluency & Length Calibrated for A2-B1 (Max 3.0)
  // A2-B1 students speak slower (~50-85 WPM) and use concise sentences
  const targetMinWords = partType === "part1" ? 12 : 45;
  const targetIdealWords = partType === "part1" ? 20 : 75;
  let lengthRatio = Math.min(1, wordCount / targetIdealWords);
  if (wordCount >= targetMinWords) {
    lengthRatio = Math.max(lengthRatio, 0.86);
  } else if (wordCount >= Math.floor(targetMinWords * 0.6)) {
    lengthRatio = Math.max(lengthRatio, 0.68);
  }
  const safeDuration = Math.max(durationSec || 10, 5);
  const wpm = Math.round((wordCount / safeDuration) * 60);
  const fluencyScore = Math.min(3.0, Number((lengthRatio * 3.0).toFixed(1)));

  // 3. Discourse Markers & Everyday A2-B1 Vocabulary (Max 3.0)
  const usedMarkers = B1_DISCOURSE_MARKERS.filter(m => lowerText.includes(m));
  const uniqueWords = new Set(words).size;
  const lexicalDiversity = wordCount > 0 ? uniqueWords / wordCount : 0;

  const markerTarget = partType === "part1" ? 2 : 3;
  const markerPoints = Math.min(1.8, (usedMarkers.length / markerTarget) * 1.8);
  const diversityPoints = Math.min(1.2, lexicalDiversity * 1.45);
  const vocabScore = Math.min(3.0, Number((markerPoints + diversityPoints).toFixed(1)));

  const total = Math.min(10, Number((contentScore + fluencyScore + vocabScore).toFixed(1)));

  // Encouraging A2-B1 Band Labels
  let bandLabel = "Mức A2 – Cần nói thêm ý";
  let headline = "Cố lên! Bạn đã truyền đạt được ý cơ bản, hãy thêm 1 câu giải thích nữa nhé.";
  if (total >= 8.5) {
    bandLabel = "Đạt chuẩn B1 Tốt (8.5+)";
    headline = "Tuyệt vời! Bạn diễn đạt rõ ràng, mạch lạc và rất dễ hiểu.";
  } else if (total >= 6.5) {
    bandLabel = "Đạt chuẩn B1 (Pass)";
    headline = "Làm tốt lắm! Bài nói đạt yêu cầu giao tiếp chuẩn B1.";
  } else if (total >= 5.0) {
    bandLabel = "Đạt mức A2+ / Cận B1";
    headline = "Khá tốt! Giáo viên đã hiểu ý của bạn, chỉ cần mở rộng thêm một chút.";
  }

  const contentNote = matchedKeywords.length >= 2
    ? `Hiểu đúng trọng tâm (${matchedKeywords.length} ý/từ khóa chính phù hợp với câu hỏi).`
    : `Đã nêu được ý cơ bản. Thử bổ sung thêm từ gợi ý màu hồng bên dưới để tròn ý hơn.`;

  const fluencyNote = wordCount >= targetMinWords
    ? `Độ dài rất vừa vặn cho trình độ A2–B1 (${wordCount} từ, tốc độ ~${wpm} từ/phút).`
    : `Bạn nói được ${wordCount} từ (khuyến nghị khoảng ${targetMinWords} từ). Cứ nói thêm 1 câu lý do với "because..." nhé!`;

  const vocabNote = usedMarkers.length > 0
    ? `Biết dùng từ nối tự nhiên: "${usedMarkers.slice(0, 4).join('", "')}".`
    : `Mẹo nhỏ: Mở đầu bằng "I think..." và nối ý bằng "because / also" sẽ tăng điểm ngay!`;

  return {
    total,
    contentScore,
    fluencyScore,
    vocabScore,
    wordCount,
    wpm,
    interpretedText: interpreted,
    corrections,
    bandLabel,
    headline,
    contentNote,
    fluencyNote,
    vocabNote,
    matchedKeywords: matchedKeywords.slice(0, 10),
    missedKeywords
  };
}
