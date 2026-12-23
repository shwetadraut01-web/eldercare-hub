// ============================================================
// ElderCare Hub - Input Validation & Accuracy Helpers
// Pure JavaScript, client-side, deterministic, zero dependencies.
// ============================================================

export function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getCurrentTimeHHMM() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

export function formatReadableDateTime(date = new Date()) {
  try {
    return date.toLocaleString([], {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return getCurrentTimeHHMM();
  }
}

export function validateFutureDateTime(dateStr, timeStr) {
  const today = getTodayDateString();
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return { valid: false, code: "dateInvalid" };
  }
  if (dateStr < today) {
    return { valid: false, code: "datePast" };
  }
  if (!timeStr || !/^\d{2}:\d{2}$/.test(timeStr)) {
    return { valid: false, code: "timeInvalid" };
  }
  if (dateStr === today) {
    const nowTime = getCurrentTimeHHMM();
    if (timeStr <= nowTime) {
      return { valid: false, code: "timePast" };
    }
  }
  return { valid: true, code: null };
}

export function validateReminderText(text) {
  const clean = (text || "").trim();
  if (clean.length < 3) {
    return { valid: false, code: "textShort" };
  }
  if (clean.length > 100) {
    return { valid: false, code: "textLong" };
  }
  return { valid: true, code: null, value: clean };
}

export function validateChatQuestion(text) {
  const clean = (text || "").trim();
  if (clean.length === 0) {
    return { valid: false, code: "chatEmpty" };
  }
  if (clean.length > 300) {
    return { valid: false, code: "chatLong" };
  }
  return { valid: true, code: null, value: clean };
}

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateImageUpload(file) {
  if (!file) {
    return { valid: false, code: "fileMissing" };
  }
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return { valid: false, code: "fileType" };
  }
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return { valid: false, code: "fileSize" };
  }
  return { valid: true, code: null };
}

// Evaluate Heart Rate resting accuracy (adults/seniors standard 60-100 bpm)
export function assessHeartRate(bpm) {
  const num = Number(bpm);
  if (num < 60) return { level: "low", tone: "blue" };
  if (num <= 100) return { level: "normal", tone: "green" };
  return { level: "high", tone: "red" };
}

// Evaluate Blood Pressure string ("118 / 76")
export function assessBloodPressure(bpStr) {
  const parts = String(bpStr || "").split("/").map((p) => Number(p.trim()));
  const sys = parts[0];
  const dia = parts[1];
  if (!Number.isFinite(sys) || !Number.isFinite(dia)) {
    return { level: "normal", tone: "blue" };
  }
  if (sys >= 140 || dia >= 90) return { level: "high", tone: "red" };
  if (sys >= 120 || dia >= 80) return { level: "elevated", tone: "blue" };
  return { level: "normal", tone: "green" };
}

// Evaluate Sleep hours (7-9 hrs healthy target)
export function assessSleep(hours) {
  const num = Number(hours);
  if (num < 6) return { level: "low", tone: "red" };
  if (num < 7) return { level: "fair", tone: "blue" };
  return { level: "normal", tone: "green" };
}
