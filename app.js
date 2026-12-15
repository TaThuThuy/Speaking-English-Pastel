/* =========================================================
   B1 SPEAKING STUDIO (A2-B1 EDITION) — MAIN CONTROLLER
   ========================================================= */

const STORAGE_KEYS = {
  LEARNED: "b1_studio_learned_v2",
  HISTORY: "b1_studio_exam_history_v2"
};

const state = {
  activeTab: "part1",
  selectedTopicId: SPEAKING_DATA.part1[0].id,
  selectedSituationId: SPEAKING_DATA.part2[0].id,
  searchQuery: "",
  statusFilter: "all",
  translateAll: false,
  clozeMode: false,
  speechRate: 0.72, // Calibrated slow, clear A2-B1 teacher pace
  learnedIds: new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.LEARNED) || "[]")),
  examHistory: JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY) || "[]"),

  // TTS queue state
  ttsQueueTimer: null,

  // Exam state
  usedExamPoolIds: new Set(),
  currentExamItem: null,
  lastExamResult: null,
  countdownTimer: null,
  recordTimer: null,
  recordSecondsLeft: 35,
  recordTotalSeconds: 35,
  recordStartTime: 0,
  recognition: null,
  mediaRecorder: null,
  audioChunks: [],
  recordedAudioUrl: null
};

// ==================== DOM HELPERS ====================
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function showToast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove("show"), 2600);
}

function saveLearned() {
  localStorage.setItem(STORAGE_KEYS.LEARNED, JSON.stringify([...state.learnedIds]));
  updateProgressUI();
}

function updateProgressUI() {
  const totalItems = SPEAKING_DATA.part1.length + SPEAKING_DATA.part2.length;
  const doneCount = state.learnedIds.size;
  const pct = Math.round((doneCount / totalItems) * 100);
  $("#progressText").textContent = `${doneCount} / ${totalItems}`;
  $("#progressBar").style.width = `${pct}%`;
}

// ==================== GENTLE A2-B1 TEACHER TEXT-TO-SPEECH ====================
function stopSpeaking() {
  if (state.ttsQueueTimer) {
    clearTimeout(state.ttsQueueTimer);
    state.ttsQueueTimer = null;
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

function pickBestTeacherVoice() {
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find(v => v.lang === "en-US" && (v.name.includes("Aria") || v.name.includes("Jenny") || v.name.includes("Google"))) ||
    voices.find(v => v.lang.startsWith("en-US")) ||
    voices.find(v => v.lang.startsWith("en-GB")) ||
    voices.find(v => v.lang.startsWith("en"))
  );
}

function speakText(text) {
  if (!("speechSynthesis" in window)) {
    showToast("Trình duyệt của bạn không hỗ trợ đọc giọng nói.");
    return;
  }
  stopSpeaking();

  // Split into individual sentences so the virtual teacher pauses gently between sentences
  const sentences = text
    .split(/(?<=[.?!])\s+/)
    .map(s => s.trim())
    .filter(Boolean);

  if (sentences.length === 0) return;

  const voice = pickBestTeacherVoice();
  let idx = 0;

  function speakNextSentence() {
    if (idx >= sentences.length) return;
    const utter = new SpeechSynthesisUtterance(sentences[idx]);
    utter.lang = "en-US";
    utter.rate = state.speechRate;
    utter.pitch = 1.02;
    if (voice) utter.voice = voice;

    utter.onend = () => {
      idx += 1;
      if (idx < sentences.length) {
        state.ttsQueueTimer = setTimeout(speakNextSentence, 320);
      }
    };
    utter.onerror = () => {
      idx += 1;
      if (idx < sentences.length) {
        state.ttsQueueTimer = setTimeout(speakNextSentence, 200);
      }
    };

    window.speechSynthesis.speak(utter);
  }

  speakNextSentence();
}

// ==================== CLOZE (MEMORIZATION MASK) ====================
function formatWithCloze(text) {
  if (!state.clozeMode) return escapeHtml(text);
  const keepWords = new Set([
    "i", "in", "my", "opinion", "first", "also", "because", "for", "these",
    "reasons", "think", "is", "the", "best", "choice", "to", "and", "it",
    "he", "she", "we", "they", "a", "an", "of", "on", "at", "do", "not", "choose"
  ]);
  return text.split(/(\s+)/).map(token => {
    if (/^\s+$/.test(token)) return token;
    const clean = token.toLowerCase().replace(/[^a-z]/g, "");
    if (clean.length >= 4 && !keepWords.has(clean)) {
      return `<span class="cloze-word" onclick="this.classList.toggle('revealed')" title="Bấm để xem từ bị che">${escapeHtml(token)}</span>`;
    }
    return escapeHtml(token);
  }).join("");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ==================== STUDY VIEW RENDERING ====================
function renderTopicPills() {
  const container = $("#topicPills");
  const isPart1 = state.activeTab === "part1";
  const items = isPart1 ? SPEAKING_DATA.part1 : SPEAKING_DATA.part2;

  $("#selectorTitle").textContent = isPart1
    ? "Chọn chủ đề Part 1 (9 chủ đề):"
    : "Chọn tình huống Part 2 (22 tình huống):";

  const filtered = items.filter(item => {
    const isDone = state.learnedIds.has(item.id);
    if (state.statusFilter === "learned" && !isDone) return false;
    if (state.statusFilter === "unlearned" && isDone) return false;
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<span class="muted">Không có mục nào khớp bộ lọc trạng thái hiện tại.</span>`;
    return;
  }

  container.innerHTML = filtered.map(item => {
    const isActive = isPart1
      ? item.id === state.selectedTopicId
      : item.id === state.selectedSituationId;
    const isDone = state.learnedIds.has(item.id);
    const label = isPart1 ? item.title.split("–")[0].trim() : `Situation ${item.num}`;
    return `
      <button
        type="button"
        class="topic-pill ${isActive ? "active" : ""} ${isDone ? "learned" : ""}"
        data-id="${item.id}"
      >
        ${isDone ? '<span class="done-dot">✓</span>' : ""}
        <span>${escapeHtml(label)}</span>
      </button>
    `;
  }).join("");

  container.querySelectorAll(".topic-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      stopSpeaking();
      if (isPart1) state.selectedTopicId = btn.dataset.id;
      else state.selectedSituationId = btn.dataset.id;
      renderStudyView();
    });
  });
}

function renderStudyView() {
  renderTopicPills();
  const container = $("#studyContainer");
  const query = state.searchQuery.trim().toLowerCase();

  if (state.activeTab === "part1") {
    if (query) {
      const results = [];
      SPEAKING_DATA.part1.forEach(topic => {
        topic.questions.forEach((qa, idx) => {
          const hay = `${topic.title} ${qa.q} ${qa.qVi} ${qa.a} ${qa.aVi}`.toLowerCase();
          if (hay.includes(query)) {
            results.push({ topic, qa, idx });
          }
        });
      });

      if (results.length === 0) {
        container.innerHTML = `<div class="card"><p class="muted">Không tìm thấy câu hỏi nào khớp với "<strong>${escapeHtml(state.searchQuery)}</strong>".</p></div>`;
        return;
      }

      container.innerHTML = `
        <div class="topic-banner">
          <div>
            <h2>🔍 Kết quả tìm kiếm Part 1 (${results.length} câu khớp)</h2>
          </div>
        </div>
        <div class="qa-list">
          ${results.map(({ topic, qa, idx }) => renderPart1QACard(qa, idx + 1, topic.title)).join("")}
        </div>
      `;
      bindStudyCardEvents();
      return;
    }

    const topic = SPEAKING_DATA.part1.find(t => t.id === state.selectedTopicId) || SPEAKING_DATA.part1[0];
    const isLearned = state.learnedIds.has(topic.id);

    container.innerHTML = `
      <div class="topic-banner">
        <div>
          <h2>${escapeHtml(topic.title)}</h2>
          ${topic.note ? `<div class="topic-note">💡 ${escapeHtml(topic.note)}</div>` : ""}
        </div>
        <div class="banner-actions">
          <button type="button" class="btn btn-soft btn-sm" id="btnReadWholeTopic">🐢 GV đọc cả chủ đề</button>
          <button type="button" class="btn btn-sm btn-learned ${isLearned ? "is-learned" : ""}" data-toggle-learned="${topic.id}">
            ${isLearned ? "✅ Đã thuộc chủ đề" : "☆ Đánh dấu đã thuộc"}
          </button>
        </div>
      </div>
      <div class="qa-list">
        ${topic.questions.map((qa, i) => renderPart1QACard(qa, i + 1)).join("")}
      </div>
    `;

    $("#btnReadWholeTopic")?.addEventListener("click", () => {
      const full = topic.questions.map((q, i) => `Question ${i + 1}: ${q.q} ${q.a}`).join(" ");
      speakText(full);
    });
    bindStudyCardEvents();
  } else {
    if (query) {
      const matches = SPEAKING_DATA.part2.filter(sit => {
        const hay = `${sit.title} ${sit.titleVi} ${sit.bestChoice} ${sit.paragraphs.map(p => p.en + " " + p.vi).join(" ")}`.toLowerCase();
        return hay.includes(query);
      });
      if (matches.length === 0) {
        container.innerHTML = `<div class="card"><p class="muted">Không tìm thấy tình huống nào khớp với "<strong>${escapeHtml(state.searchQuery)}</strong>".</p></div>`;
        return;
      }
      container.innerHTML = `<div class="qa-list">${matches.map(sit => renderSituationCard(sit)).join("")}</div>`;
      bindStudyCardEvents();
      return;
    }

    const sit = SPEAKING_DATA.part2.find(s => s.id === state.selectedSituationId) || SPEAKING_DATA.part2[0];
    container.innerHTML = renderSituationCard(sit);
    bindStudyCardEvents();
  }
}

function renderPart1QACard(qa, num, topicBadge = "") {
  const showVi = state.translateAll;
  return `
    <article class="qa-card">
      <div class="qa-q-block">
        <div class="qa-row">
          <div>
            <span class="q-num">Câu ${num}${topicBadge ? " · " + escapeHtml(topicBadge.split("–")[0].trim()) : ""}</span>
            <span class="q-en">${escapeHtml(qa.q)}</span>
          </div>
          <div class="row-tools">
            <button type="button" class="mini-btn" data-speak="${escapeHtml(qa.q)}" title="Nghe GV đọc câu hỏi">🔊 Nghe</button>
            <button type="button" class="mini-btn ${showVi ? "active" : ""}" data-toggle-vi>🌐 Dịch</button>
          </div>
        </div>
        <div class="vi-text" ${showVi ? "" : "hidden"}>${escapeHtml(qa.qVi)}</div>
      </div>

      <div class="qa-a-block">
        <div class="qa-row">
          <div class="a-en">${formatWithCloze(qa.a)}</div>
          <div class="row-tools">
            <button type="button" class="mini-btn" data-speak="${escapeHtml(qa.a)}" title="Nghe GV đọc mẫu">🔊 Nghe</button>
            <button type="button" class="mini-btn ${showVi ? "active" : ""}" data-toggle-vi>🌐 Dịch</button>
          </div>
        </div>
        <div class="vi-text" ${showVi ? "" : "hidden"}>${escapeHtml(qa.aVi)}</div>
      </div>
    </article>
  `;
}

function renderSituationCard(sit) {
  const isLearned = state.learnedIds.has(sit.id);
  const showVi = state.translateAll;
  const fullSpeech = sit.paragraphs.map(p => p.en).join(" ");

  return `
    <article class="situation-card">
      <div class="topic-banner" style="margin-bottom: 16px;">
        <div style="flex:1;">
          <div class="qa-row">
            <h2>${escapeHtml(sit.title)}</h2>
            <div class="row-tools">
              <button type="button" class="mini-btn" data-speak="${escapeHtml(sit.title)}">🔊 Đề</button>
              <button type="button" class="mini-btn ${showVi ? "active" : ""}" data-toggle-vi>🌐 Dịch đề</button>
            </div>
          </div>
          <div class="vi-text" ${showVi ? "" : "hidden"}>${escapeHtml(sit.titleVi)}</div>
        </div>
        <div class="banner-actions">
          <button type="button" class="btn btn-soft btn-sm" data-speak="${escapeHtml(fullSpeech)}">🐢 GV đọc cả bài</button>
          <button type="button" class="btn btn-sm btn-learned ${isLearned ? "is-learned" : ""}" data-toggle-learned="${sit.id}">
            ${isLearned ? "✅ Đã thuộc tình huống" : "☆ Đánh dấu đã thuộc"}
          </button>
        </div>
      </div>

      <div class="best-choice-box">
        <div class="qa-row">
          <div>
            <div class="best-choice-label">⭐ Best choice (Lựa chọn tối ưu)</div>
            <div class="best-choice-text">${escapeHtml(sit.bestChoice)}</div>
          </div>
          <div class="row-tools">
            <button type="button" class="mini-btn" data-speak="${escapeHtml(sit.bestChoice)}">🔊 Nghe</button>
            <button type="button" class="mini-btn ${showVi ? "active" : ""}" data-toggle-vi>🌐 Dịch</button>
          </div>
        </div>
        <div class="vi-text" ${showVi ? "" : "hidden"}>${escapeHtml(sit.bestChoiceVi)}</div>
      </div>

      <div class="para-list">
        ${sit.paragraphs.map(p => `
          <div class="para-item">
            <div class="qa-row">
              <div>
                <span class="para-tag">${escapeHtml(p.tag)}</span>
                <div class="a-en">${formatWithCloze(p.en)}</div>
              </div>
              <div class="row-tools">
                <button type="button" class="mini-btn" data-speak="${escapeHtml(p.en)}">🔊 Nghe</button>
                <button type="button" class="mini-btn ${showVi ? "active" : ""}" data-toggle-vi>🌐 Dịch</button>
              </div>
            </div>
            <div class="vi-text" ${showVi ? "" : "hidden"}>${escapeHtml(p.vi)}</div>
          </div>
        `).join("")}
      </div>

      <div class="recall-drawer">
        <details>
          <summary style="cursor:pointer; font-weight:700; color:var(--pink-700); font-size:0.88rem;">
            ✍️ Luyện gõ / Tự kiểm tra trí nhớ cho tình huống này
          </summary>
          <textarea rows="4" placeholder="Gõ lại bài nói tiếng Anh theo trí nhớ của bạn rồi bấm Kiểm tra..." data-recall-input></textarea>
          <div style="margin-top:8px; display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <button type="button" class="btn btn-soft btn-xs" data-check-recall="${escapeHtml(fullSpeech)}">✅ Chấm thử độ chính xác</button>
            <span class="recall-feedback"></span>
          </div>
        </details>
      </div>
    </article>
  `;
}

function bindStudyCardEvents() {
  $$("[data-speak]").forEach(btn => {
    btn.addEventListener("click", () => speakText(btn.dataset.speak));
  });

  $$("[data-toggle-vi]").forEach(btn => {
    btn.addEventListener("click", () => {
      const parentBlock = btn.closest(".qa-q-block, .qa-a-block, .best-choice-box, .para-item, .topic-banner");
      const viEl = parentBlock?.querySelector(".vi-text");
      if (viEl) {
        const willShow = viEl.hasAttribute("hidden");
        if (willShow) viEl.removeAttribute("hidden");
        else viEl.setAttribute("hidden", "");
        btn.classList.toggle("active", willShow);
      }
    });
  });

  $$("[data-toggle-learned]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.toggleLearned;
      if (state.learnedIds.has(id)) {
        state.learnedIds.delete(id);
        showToast("Đã bỏ đánh dấu thuộc.");
      } else {
        state.learnedIds.add(id);
        showToast("🎉 Tuyệt vời! Đã lưu vào danh sách đã thuộc.");
      }
      saveLearned();
      renderStudyView();
    });
  });

  $$("[data-check-recall]").forEach(btn => {
    btn.addEventListener("click", () => {
      const drawer = btn.closest(".recall-drawer");
      const userVal = drawer.querySelector("[data-recall-input]").value;
      const sample = btn.dataset.checkRecall;
      const res = evaluateB1Speech({
        transcript: userVal,
        sampleText: sample,
        partType: "part2",
        durationSec: 60,
        smartPhonetic: true
      });
      drawer.querySelector(".recall-feedback").textContent =
        `Điểm A2–B1: ${res.total}/10 (${res.bandLabel}) · Khớp ${res.matchedKeywords.length} ý chính.`;
    });
  });
}

// ==================== ORAL EXAM BUILDER & EXECUTION ====================
function getSelectedExamPartMode() {
  return document.querySelector('input[name="examPart"]:checked')?.value || "part1";
}

function renderExamChecklist() {
  const mode = getSelectedExamPartMode();
  const listEl = $("#examChecklist");
  const items = [];

  if (mode === "part1" || mode === "mixed") {
    SPEAKING_DATA.part1.forEach(t => {
      items.push({
        id: t.id,
        part: "part1",
        label: `${t.title} (${t.questions.length} câu)`,
        tag: "Part 1 · 35s"
      });
    });
  }
  if (mode === "part2" || mode === "mixed") {
    SPEAKING_DATA.part2.forEach(s => {
      items.push({
        id: s.id,
        part: "part2",
        label: s.title,
        tag: "Part 2 · 90s"
      });
    });
  }

  listEl.innerHTML = items.map(item => `
    <label class="check-item">
      <input type="checkbox" class="exam-topic-chk" value="${item.id}" data-part="${item.part}" checked />
      <span>${escapeHtml(item.label)}</span>
      <span class="check-tag">${item.tag}</span>
    </label>
  `).join("");

  updateExamSelectedCount();
  $$(".exam-topic-chk").forEach(chk => {
    chk.addEventListener("change", updateExamSelectedCount);
  });
}

function updateExamSelectedCount() {
  const checked = $$(".exam-topic-chk:checked").length;
  $("#examSelectedCount").textContent = `(Đã chọn ${checked} mục)`;
}

function playBeep(freq = 720, duration = 0.16) {
  if (!$("#chkBeepSound").checked) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.14, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {}
}

function buildQuestionPoolFromSelection() {
  const checkedBoxes = $$(".exam-topic-chk:checked");
  const pool = [];

  checkedBoxes.forEach(chk => {
    const id = chk.value;
    const part = chk.dataset.part;
    if (part === "part1") {
      const topic = SPEAKING_DATA.part1.find(t => t.id === id);
      topic?.questions.forEach((qa, idx) => {
        pool.push({
          uid: `${topic.id}_q${idx}`,
          part: "part1",
          topicTitle: topic.title,
          questionEn: qa.q,
          questionVi: qa.qVi,
          sampleEn: qa.a,
          sampleVi: qa.aVi,
          defaultDuration: 35,
          scaffold: `💡 <strong>Khung trả lời nhanh Part 1:</strong><br/>• Trả lời trực tiếp câu hỏi (I like / I prefer / I usually...).<br/>• Thêm lý do với <strong>because...</strong> hoặc ví dụ với <strong>Sometimes, I...</strong>`
        });
      });
    } else {
      const sit = SPEAKING_DATA.part2.find(s => s.id === id);
      if (sit) {
        pool.push({
          uid: sit.id,
          part: "part2",
          topicTitle: `Part 2 · Situation ${sit.num}`,
          questionEn: `${sit.title} (Best choice: ${sit.bestChoice})`,
          questionVi: `${sit.titleVi} (Lựa chọn gợi ý: ${sit.bestChoiceVi})`,
          sampleEn: sit.paragraphs.map(p => p.en).join(" "),
          sampleVi: sit.paragraphs.map(p => p.vi).join(" "),
          defaultDuration: 90,
          scaffold: `💡 <strong>Khung trả lời chuẩn Part 2 (A2–B1):</strong><br/>1. <em>In my opinion, <strong>${escapeHtml(sit.bestChoice)}</strong> is the best choice.</em><br/>2. <em>First, it helps... Also, ...</em><br/>3. <em>I do not choose [lựa chọn khác] because...</em><br/>4. <em>For these reasons, I think it is the best choice.</em>`
        });
      }
    }
  });

  return pool;
}

function pickRandomExamItem() {
  const pool = buildQuestionPoolFromSelection();
  if (pool.length === 0) {
    showToast("⚠️ Vui lòng tích chọn ít nhất 1 chủ đề hoặc tình huống!");
    return null;
  }

  let available = pool.filter(item => !state.usedExamPoolIds.has(item.uid));
  if (available.length === 0) {
    state.usedExamPoolIds.clear();
    available = pool;
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  state.usedExamPoolIds.add(chosen.uid);
  return chosen;
}

function updateLiveAssistPreview() {
  const raw = $("#transcriptInput").value;
  updateLiveWordCount();

  const item = state.currentExamItem;
  if (!item || !raw.trim()) {
    $("#liveAssistBox").hidden = true;
    return;
  }

  const smartPhonetic = $("#chkSmartPhonetic").checked;
  const autoVi = $("#chkAutoTranslateLive").checked;
  const { interpreted, corrections } = recoverIntendedSpeech(
    raw,
    `${item.questionEn} ${item.sampleEn}`,
    smartPhonetic
  );

  $("#liveAssistBox").hidden = false;

  if (smartPhonetic && corrections.length > 0) {
    $("#liveInferredRow").hidden = false;
    $("#liveInferredText").textContent = interpreted;
  } else {
    $("#liveInferredRow").hidden = true;
  }

  if (autoVi) {
    $("#liveTranslatedRow").hidden = false;
    $("#liveTranslatedText").textContent = translateStudentSpeechToVi(
      interpreted,
      item.sampleEn,
      item.sampleVi
    );
  } else {
    $("#liveTranslatedRow").hidden = true;
  }
}

function startExamSession(specificItem = null) {
  const item = specificItem || pickRandomExamItem();
  if (!item) return;

  stopAllExamTimersAndMedia();
  stopSpeaking();
  state.currentExamItem = item;

  const customDur = $("#examDurationSelect").value;
  const duration = customDur === "auto" ? item.defaultDuration : Number(customDur);
  state.recordTotalSeconds = duration;
  state.recordSecondsLeft = duration;

  $("#examSetupCard").hidden = true;
  $("#examStageCard").hidden = false;
  $("#resultBox").hidden = true;
  $("#recordingBox").hidden = true;
  $("#countdownBox").hidden = false;

  $("#stagePartBadge").textContent = `${item.part === "part1" ? "PART 1" : "PART 2"} · ${duration} GIÂY`;
  $("#stageTopicLabel").textContent = item.topicTitle;
  $("#stageQuestionText").textContent = item.questionEn;
  $("#stageQuestionVi").textContent = item.questionVi;
  $("#stageQuestionVi").hidden = true;
  $("#stageScaffoldBox").innerHTML = item.scaffold;
  $("#stageScaffoldBox").hidden = true;

  $("#transcriptInput").value = "";
  $("#liveWordCount").textContent = "0 từ";
  $("#liveAssistBox").hidden = true;
  $("#micWarning").hidden = true;

  if ($("#chkReadQuestionAloud").checked) {
    speakText(item.questionEn);
  }

  // 3-Second Countdown
  let count = 3;
  $("#countdownNumber").textContent = count;
  playBeep(660, 0.14);

  state.countdownTimer = setInterval(() => {
    count -= 1;
    if (count > 0) {
      $("#countdownNumber").textContent = count;
      playBeep(660, 0.14);
    } else {
      clearInterval(state.countdownTimer);
      state.countdownTimer = null;
      playBeep(980, 0.26);
      beginRecordingPhase();
    }
  }, 1000);
}

/**
 * Picks the best recognition alternative out of up to 5 hypotheses
 * by checking which one matches the current question/sample vocabulary best!
 */
function pickBestRecognitionAlternative(resultItem, contextText) {
  if (!resultItem || resultItem.length === 0) return "";
  if (resultItem.length === 1) return resultItem[0].transcript;

  const contextKws = extractKeywords(contextText);
  let bestTranscript = resultItem[0].transcript;
  let bestScore = -1;

  for (let k = 0; k < resultItem.length; k++) {
    const candidate = resultItem[k].transcript;
    const { interpreted } = recoverIntendedSpeech(candidate, contextText, true);
    const lower = interpreted.toLowerCase();
    let score = (resultItem.length - k) * 0.15; // slight prior for top rank
    for (const kw of contextKws) {
      if (lower.includes(kw)) score += 1.5;
    }
    if (score > bestScore) {
      bestScore = score;
      bestTranscript = candidate;
    }
  }
  return bestTranscript;
}

async function beginRecordingPhase() {
  $("#countdownBox").hidden = true;
  $("#recordingBox").hidden = false;
  state.recordStartTime = Date.now();
  updateTimerDisplay();

  const item = state.currentExamItem;
  const contextText = `${item.questionEn} ${item.sampleEn}`;

  // Start SpeechRecognition with maxAlternatives = 5
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRec) {
    try {
      const rec = new SpeechRec();
      rec.lang = "en-US";
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 5;

      let finalTranscript = "";
      rec.onresult = (event) => {
        let interim = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const chosenPiece = pickBestRecognitionAlternative(event.results[i], contextText);
          if (event.results[i].isFinal) {
            finalTranscript += chosenPiece + " ";
          } else {
            interim += chosenPiece;
          }
        }
        const combined = (finalTranscript + interim).trim();
        $("#transcriptInput").value = combined;
        updateLiveAssistPreview();
      };

      rec.onerror = (e) => {
        $("#micWarning").hidden = false;
        $("#micWarning").textContent = `Lưu ý micro (${e.error}): Bạn vẫn có thể gõ câu trả lời tiếng Anh vào ô trên để chấm điểm nhé.`;
      };

      rec.start();
      state.recognition = rec;
    } catch (err) {
      $("#micWarning").hidden = false;
      $("#micWarning").textContent = "Trình duyệt đang giới hạn nhận diện giọng nói. Bạn có thể gõ câu trả lời vào ô trên.";
    }
  } else {
    $("#micWarning").hidden = false;
    $("#micWarning").textContent = "Trình duyệt này chưa hỗ trợ Speech-to-Text tự động. Hãy gõ câu trả lời tiếng Anh vào ô trên để chấm điểm.";
  }

  // Start Real Audio Recording (MediaRecorder)
  state.audioChunks = [];
  if (state.recordedAudioUrl) {
    URL.revokeObjectURL(state.recordedAudioUrl);
    state.recordedAudioUrl = null;
  }
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      mr.ondataavailable = (e) => {
        if (e.data.size > 0) state.audioChunks.push(e.data);
      };
      mr.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        if (state.audioChunks.length > 0) {
          const blob = new Blob(state.audioChunks, { type: "audio/webm" });
          state.recordedAudioUrl = URL.createObjectURL(blob);
          $("#recordedAudioPlayer").src = state.recordedAudioUrl;
          $("#audioPlaybackWrap").hidden = false;
        }
      };
      mr.start();
      state.mediaRecorder = mr;
    } catch (e) {}
  }

  state.recordTimer = setInterval(() => {
    state.recordSecondsLeft -= 1;
    updateTimerDisplay();
    if (state.recordSecondsLeft <= 0) {
      playBeep(520, 0.32);
      finishAndGradeExam();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const sec = Math.max(0, state.recordSecondsLeft);
  const mins = String(Math.floor(sec / 60)).padStart(2, "0");
  const rem = String(sec % 60).padStart(2, "0");
  $("#recTimerDisplay").textContent = `${mins}:${rem}`;
  const pct = (sec / state.recordTotalSeconds) * 100;
  $("#recTimerBar").style.width = `${pct}%`;
}

function updateLiveWordCount() {
  const words = $("#transcriptInput").value.trim().split(/\s+/).filter(Boolean);
  $("#liveWordCount").textContent = `${words.length} từ`;
}

function stopAllExamTimersAndMedia() {
  if (state.countdownTimer) {
    clearInterval(state.countdownTimer);
    state.countdownTimer = null;
  }
  if (state.recordTimer) {
    clearInterval(state.recordTimer);
    state.recordTimer = null;
  }
  if (state.recognition) {
    try { state.recognition.stop(); } catch (e) {}
    state.recognition = null;
  }
  if (state.mediaRecorder && state.mediaRecorder.state !== "inactive") {
    try { state.mediaRecorder.stop(); } catch (e) {}
  }
}

function highlightRecoveredText(interpretedText, corrections) {
  let html = escapeHtml(interpretedText);
  corrections.forEach(c => {
    const escapedTarget = escapeHtml(c.to).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const rx = new RegExp(`\\b(${escapedTarget})\\b`, "gi");
    html = html.replace(
      rx,
      `<span class="fixed-word" title="AI tự hiểu từ phát âm gốc: '${escapeHtml(c.from)}'">$1</span>`
    );
  });
  return html;
}

function finishAndGradeExam() {
  const elapsedSec = Math.max(1, Math.round((Date.now() - state.recordStartTime) / 1000));
  stopAllExamTimersAndMedia();

  $("#recordingBox").hidden = true;
  $("#resultBox").hidden = false;
  $("#audioPlaybackWrap").hidden = !state.recordedAudioUrl;

  const userTranscript = $("#transcriptInput").value.trim();
  const item = state.currentExamItem;
  const smartPhonetic = $("#chkSmartPhonetic").checked;

  const result = evaluateB1Speech({
    transcript: userTranscript,
    sampleText: item.sampleEn,
    questionText: item.questionEn,
    partType: item.part,
    durationSec: elapsedSec,
    smartPhonetic
  });
  state.lastExamResult = result;

  $("#finalScoreValue").textContent = result.total.toFixed(1);
  $("#cefrLevelBadge").textContent = result.bandLabel;
  $("#scoreHeadline").textContent = result.headline;
  $("#scoreSubtext").textContent = `Thời gian nói: ${elapsedSec}s · Số từ: ${result.wordCount} từ · Tốc độ: ${result.wpm} từ/phút`;

  // Show AI phonetic recovery summary if any words were rescued
  const banner = $("#recoveryBanner");
  if (result.corrections.length > 0) {
    const pairs = result.corrections
      .map(c => `<strong>"${escapeHtml(c.from)}"</strong> → <strong>"${escapeHtml(c.to)}"</strong>`)
      .join(", ");
    banner.innerHTML = `🧠 <strong>AI đã tự hiểu phát âm giúp bạn (không trừ điểm):</strong> ${pairs}`;
    banner.hidden = false;
  } else {
    banner.hidden = true;
  }

  $("#rubricContentScore").textContent = `${result.contentScore.toFixed(1)} / 4.0`;
  $("#rubricContentBar").style.width = `${(result.contentScore / 4.0) * 100}%`;
  $("#rubricContentNote").textContent = result.contentNote;

  $("#rubricFluencyScore").textContent = `${result.fluencyScore.toFixed(1)} / 3.0`;
  $("#rubricFluencyBar").style.width = `${(result.fluencyScore / 3.0) * 100}%`;
  $("#rubricFluencyNote").textContent = result.fluencyNote;

  $("#rubricVocabScore").textContent = `${result.vocabScore.toFixed(1)} / 3.0`;
  $("#rubricVocabBar").style.width = `${(result.vocabScore / 3.0) * 100}%`;
  $("#rubricVocabNote").textContent = result.vocabNote;

  if (result.interpretedText) {
    $("#resultUserText").innerHTML = highlightRecoveredText(result.interpretedText, result.corrections);
  } else {
    $("#resultUserText").textContent = "(Chưa có nội dung được ghi nhận)";
  }

  $("#resultUserViText").textContent = translateStudentSpeechToVi(
    result.interpretedText,
    item.sampleEn,
    item.sampleVi
  ) || "Chưa có dữ liệu để dịch.";
  $("#resultUserViText").hidden = false;

  $("#resultSampleText").textContent = item.sampleEn;
  $("#resultSampleViText").textContent = item.sampleVi;
  $("#resultSampleViText").hidden = true;

  const chipsHtml = [
    ...result.matchedKeywords.map(k => `<span class="kw-chip kw-hit">✓ ${escapeHtml(k)}</span>`),
    ...result.missedKeywords.map(k => `<span class="kw-chip kw-miss">+ ${escapeHtml(k)}</span>`)
  ].join("");
  $("#matchedKeywordsBox").innerHTML = chipsHtml;

  // Save history
  state.examHistory.unshift({
    date: new Date().toLocaleString("vi-VN"),
    part: item.part.toUpperCase(),
    question: item.questionEn,
    score: result.total.toFixed(1),
    band: result.bandLabel
  });
  state.examHistory = state.examHistory.slice(0, 20);
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(state.examHistory));
  renderExamHistory();
}

function renderExamHistory() {
  const list = $("#examHistoryList");
  if (state.examHistory.length === 0) {
    list.innerHTML = `<p class="muted">Chưa có lượt thi vấn đáp nào. Hãy bấm "Bắt đầu Vấn đáp Ngẫu nhiên" ở trên nhé!</p>`;
    return;
  }
  list.innerHTML = state.examHistory.map(h => `
    <div class="history-item">
      <div>
        <strong>[${escapeHtml(h.part)}]</strong> ${escapeHtml(h.question)}
        <div style="font-size:0.76rem; color:var(--text-muted);">${escapeHtml(h.date)} · ${escapeHtml(h.band)}</div>
      </div>
      <div class="history-score">${escapeHtml(h.score)} / 10</div>
    </div>
  `).join("");
}

// ==================== INITIALIZATION & GLOBAL EVENTS ====================
function initApp() {
  updateProgressUI();
  renderStudyView();
  renderExamChecklist();
  renderExamHistory();

  // Warm up voices list
  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
  }

  // Tab switching
  $$(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      stopSpeaking();
      $$(".tab-btn").forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      state.activeTab = btn.dataset.tab;
      if (state.activeTab === "exam") {
        $("#studyView").hidden = true;
        $("#examView").hidden = false;
      } else {
        stopAllExamTimersAndMedia();
        $("#examView").hidden = true;
        $("#studyView").hidden = false;
        renderStudyView();
      }
    });
  });

  // Speech rate
  $("#speechRateSelect").addEventListener("change", (e) => {
    state.speechRate = Number(e.target.value);
    showToast(`🐢 Đã chỉnh tốc độ giọng đọc GV: ${state.speechRate}x`);
  });

  // Search
  $("#searchInput").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    $("#btnClearSearch").hidden = !state.searchQuery;
    renderStudyView();
  });

  $("#btnClearSearch").addEventListener("click", () => {
    state.searchQuery = "";
    $("#searchInput").value = "";
    $("#btnClearSearch").hidden = true;
    renderStudyView();
  });

  // Filter status
  $("#statusFilterSelect").addEventListener("change", (e) => {
    state.statusFilter = e.target.value;
    renderStudyView();
  });

  // Toggle Translate All
  $("#btnToggleAllVi").addEventListener("click", (e) => {
    state.translateAll = !state.translateAll;
    e.currentTarget.setAttribute("aria-pressed", String(state.translateAll));
    renderStudyView();
  });

  // Toggle Cloze Mode
  $("#btnToggleCloze").addEventListener("click", (e) => {
    state.clozeMode = !state.clozeMode;
    e.currentTarget.setAttribute("aria-pressed", String(state.clozeMode));
    renderStudyView();
    if (state.clozeMode) showToast("🙈 Đã bật che từ khóa! Bấm vào từng từ mờ để xem.");
  });

  // Export / Import Backup JSON
  $("#btnExportProgress").addEventListener("click", () => {
    const payload = {
      learnedIds: [...state.learnedIds],
      examHistory: state.examHistory,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "b1-speaking-progress.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("💾 Đã tải xuống file sao lưu tiến độ!");
  });

  $("#inputImportProgress").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (Array.isArray(data.learnedIds)) {
          state.learnedIds = new Set(data.learnedIds);
          saveLearned();
        }
        if (Array.isArray(data.examHistory)) {
          state.examHistory = data.examHistory;
          localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(state.examHistory));
          renderExamHistory();
        }
        renderStudyView();
        showToast("✅ Khôi phục dữ liệu thành công!");
      } catch (err) {
        showToast("❌ File sao lưu không hợp lệ.");
      }
    };
    reader.readAsText(file);
  });

  // Exam radio cards
  $$('input[name="examPart"]').forEach(radio => {
    radio.addEventListener("change", () => {
      $$(".radio-card").forEach(c => c.classList.remove("active"));
      radio.closest(".radio-card").classList.add("active");
      state.usedExamPoolIds.clear();
      renderExamChecklist();
    });
  });

  // Exam checklist helpers
  $("#btnExamSelectAll").addEventListener("click", () => {
    $$(".exam-topic-chk").forEach(c => (c.checked = true));
    updateExamSelectedCount();
  });

  $("#btnExamClearAll").addEventListener("click", () => {
    $$(".exam-topic-chk").forEach(c => (c.checked = false));
    updateExamSelectedCount();
  });

  $("#btnExamSelectUnlearned").addEventListener("click", () => {
    $$(".exam-topic-chk").forEach(c => {
      c.checked = !state.learnedIds.has(c.value);
    });
    updateExamSelectedCount();
  });

  // Start / Control Exam
  $("#btnStartExam").addEventListener("click", () => startExamSession());
  $("#btnReplayPrompt").addEventListener("click", () => {
    if (state.currentExamItem) speakText(state.currentExamItem.questionEn);
  });
  $("#btnToggleScaffold").addEventListener("click", () => {
    const box = $("#stageScaffoldBox");
    box.hidden = !box.hidden;
  });
  $("#btnStageTranslate").addEventListener("click", () => {
    const vi = $("#stageQuestionVi");
    vi.hidden = !vi.hidden;
  });
  $("#transcriptInput").addEventListener("input", updateLiveAssistPreview);
  $("#btnFinishRecording").addEventListener("click", finishAndGradeExam);
  $("#btnListenSampleResult").addEventListener("click", () => {
    if (state.currentExamItem) speakText(state.currentExamItem.sampleEn);
  });
  $("#btnToggleResultUserVi").addEventListener("click", () => {
    const el = $("#resultUserViText");
    el.hidden = !el.hidden;
  });
  $("#btnToggleResultSampleVi").addEventListener("click", () => {
    const el = $("#resultSampleViText");
    el.hidden = !el.hidden;
  });
  $("#btnRetryCurrent").addEventListener("click", () => {
    if (state.currentExamItem) startExamSession(state.currentExamItem);
  });
  $("#btnNextRandomQuestion").addEventListener("click", () => startExamSession());
  $("#btnExitExam").addEventListener("click", () => {
    stopAllExamTimersAndMedia();
    stopSpeaking();
    $("#examStageCard").hidden = true;
    $("#examSetupCard").hidden = false;
  });
  $("#btnClearHistory").addEventListener("click", () => {
    state.examHistory = [];
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
    renderExamHistory();
    showToast("🗑️ Đã xóa lịch sử vấn đáp.");
  });
}

document.addEventListener("DOMContentLoaded", initApp);
