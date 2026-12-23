// ============================================================
// ElderCare Hub - Real Alert Delivery, GPS & Alarm Utilities
// ============================================================

export function cleanPhoneForTel(phone) {
  return String(phone || "").replace(/[^+\d]/g, "");
}

export function cleanPhoneForWhatsApp(phone) {
  return String(phone || "").replace(/[^\d]/g, "");
}

export function validatePhoneNumber(phone) {
  const digits = String(phone || "").replace(/[^\d]/g, "");
  // Allow emergency short codes (3 digits like 112, 108, 119, 911) or standard 7–15 digit numbers
  if (digits.length === 3) return { valid: true, code: null };
  if (digits.length >= 7 && digits.length <= 15) return { valid: true, code: null };
  return { valid: false, code: "phoneInvalid" };
}

export function validateEmailOptional(email) {
  const clean = String(email || "").trim();
  if (!clean) return { valid: true, code: null };
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
  return ok ? { valid: true, code: null } : { valid: false, code: "emailInvalid" };
}

export function validatePatientProfile({ name, age }) {
  const cleanName = String(name || "").trim();
  if (cleanName.length < 2 || cleanName.length > 80) {
    return { valid: false, code: "nameInvalid" };
  }
  const numAge = Number(age);
  if (!Number.isFinite(numAge) || numAge < 1 || numAge > 120) {
    return { valid: false, code: "ageInvalid" };
  }
  return { valid: true, code: null };
}

export function buildEmergencyMessage({
  patient,
  scenarioLabel,
  timestamp,
  locationCoords,
  alertSource = "SOS",
  lang = "en",
}) {
  const name =
    typeof patient?.name === "string"
      ? patient.name
      : patient?.name?.[lang] || "Patient";
  const age = patient?.age ? `${patient.age}` : "-";
  const homeAddr =
    typeof patient?.location === "string"
      ? patient.location
      : patient?.location?.[lang] || "Home";
  const bloodGroup = patient?.bloodGroup?.trim();
  const medicalNotes = patient?.medicalNotes?.trim();
  const mapsLink = locationCoords
    ? `https://maps.google.com/?q=${locationCoords.lat.toFixed(6)},${locationCoords.lng.toFixed(6)}`
    : null;

  if (lang === "ja") {
    const lines = [
      `【緊急アラート - ${alertSource}】`,
      `内容: ${scenarioLabel}`,
      `お名前: ${name}（${age}歳）`,
      `登録住所: ${homeAddr}`,
    ];
    if (bloodGroup) lines.push(`血液型: ${bloodGroup}`);
    if (medicalNotes) lines.push(`持病・メモ: ${medicalNotes}`);
    lines.push(`発生時刻: ${timestamp}`);
    if (mapsLink) {
      lines.push(`現在地GPS: ${mapsLink}`);
    } else {
      lines.push(`※GPS未取得のため登録住所をご確認ください`);
    }
    lines.push("すぐにご連絡・確認をお願いします。");
    return lines.join("\n");
  }

  const lines = [
    `EMERGENCY ALERT (${alertSource})`,
    `Situation: ${scenarioLabel}`,
    `Patient: ${name} (Age ${age})`,
    `Home Address: ${homeAddr}`,
  ];
  if (bloodGroup) lines.push(`Blood Group: ${bloodGroup}`);
  if (medicalNotes) lines.push(`Medical Notes: ${medicalNotes}`);
  lines.push(`Time: ${timestamp}`);
  if (mapsLink) {
    lines.push(`Live GPS Location: ${mapsLink}`);
  } else {
    lines.push(`Live GPS: Not shared yet (check home address above).`);
  }
  lines.push("Please contact immediately or send help.");
  return lines.join("\n");
}

export function buildSmsHref(phone, message) {
  const target = cleanPhoneForTel(phone);
  return `sms:${target}?body=${encodeURIComponent(message)}`;
}

export function buildWhatsAppHref(phone, message) {
  const digits = cleanPhoneForWhatsApp(phone);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function fetchCurrentLocation() {
  return new Promise((resolve) => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      resolve({ ok: false, error: "unsupported" });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({
          ok: true,
          coords: {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            accuracy: Math.round(pos.coords.accuracy || 0),
          },
        });
      },
      (err) => {
        resolve({ ok: false, error: err?.code === 1 ? "denied" : "unavailable" });
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 15000 }
    );
  });
}

// Pure browser Web Audio API alarm chime (no external MP3 required)
let activeAudioCtx = null;
let activeInterval = null;

export function startEmergencyAlarm() {
  if (typeof window === "undefined") return;
  stopEmergencyAlarm();
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    activeAudioCtx = new AudioCtx();
    const beep = () => {
      if (!activeAudioCtx) return;
      const osc = activeAudioCtx.createOscillator();
      const gain = activeAudioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, activeAudioCtx.currentTime);
      gain.gain.setValueAtTime(0.08, activeAudioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, activeAudioCtx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(activeAudioCtx.destination);
      osc.start();
      osc.stop(activeAudioCtx.currentTime + 0.36);
    };
    beep();
    activeInterval = window.setInterval(beep, 950);
  } catch {
    // Ignore audio errors on devices blocking autoplay
  }
}

export function stopEmergencyAlarm() {
  if (activeInterval) {
    window.clearInterval(activeInterval);
    activeInterval = null;
  }
  if (activeAudioCtx) {
    try {
      activeAudioCtx.close();
    } catch {
      // Ignore close error
    }
    activeAudioCtx = null;
  }
}

// Attempt automatic server-side notification if Twilio/Resend env vars exist on Vercel
export async function dispatchAutomaticAlert({ contacts, message, subject }) {
  try {
    const res = await fetch("/api/send-alert", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contacts, message, subject }),
    });
    if (!res.ok) {
      return { configured: false, sentCount: 0, error: "Server error" };
    }
    return await res.json();
  } catch {
    return { configured: false, sentCount: 0, error: "Network unavailable" };
  }
}
