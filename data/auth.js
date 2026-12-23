// ============================================================
// ElderCare Hub - Client-Side Account Hashing & Role Scoping
// NOTE: Uses Web Crypto SHA-256 inside browser localStorage.
// True cross-device security requires a cloud database + server auth.
// ============================================================

export async function hashPassword(password) {
  const input = String(password || "");
  if (typeof crypto !== "undefined" && crypto.subtle && typeof TextEncoder !== "undefined") {
    const data = new TextEncoder().encode(`eldercare-salt-v1:${input}`);
    const digest = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  // Fallback deterministic hash only if Web Crypto is unavailable
  let h = 2166136261;
  const salted = `eldercare-salt-v1:${input}`;
  for (let i = 0; i < salted.length; i += 1) {
    h ^= salted.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `fb-${(h >>> 0).toString(16)}`;
}

export function normalizeLoginId(id) {
  return String(id || "").trim().toLowerCase();
}

export function validatePassword(password) {
  const clean = String(password || "");
  if (clean.length < 6) {
    return { valid: false, code: "passwordShort" };
  }
  if (clean.length > 64) {
    return { valid: false, code: "passwordLong" };
  }
  return { valid: true, code: null };
}

export function validateEmailRequired(email) {
  const clean = String(email || "").trim();
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
  return ok ? { valid: true, code: null } : { valid: false, code: "emailRequired" };
}

// Strict role-based patient visibility:
// - Patient: sees ONLY their own patient record
// - Family: sees ONLY patients where their login email is a registered family contact
// - Doctor: sees ONLY patients where their login email is the assigned doctor
export function getVisiblePatientsForUser(patients, user) {
  if (!user || !Array.isArray(patients)) return [];
  const uid = normalizeLoginId(user.email);

  if (user.role === "patient") {
    return patients.filter(
      (p) =>
        p.id === user.patientId ||
        (p.loginEmail && normalizeLoginId(p.loginEmail) === uid)
    );
  }

  if (user.role === "family") {
    return patients.filter((p) =>
      (p.contacts || []).some(
        (c) => !c.isDoctor && c.email && normalizeLoginId(c.email) === uid
      )
    );
  }

  if (user.role === "doctor") {
    return patients.filter((p) =>
      (p.contacts || []).some(
        (c) => c.isDoctor && c.email && normalizeLoginId(c.email) === uid
      )
    );
  }

  return [];
}

// Precomputed SHA-256 hash of "Demo@123" with salt "eldercare-salt-v1:"
// Computed dynamically at startup inside AppProvider as well for guaranteed parity.
export const DEMO_PASSWORD_PLAIN = "Demo@123";

export const DEMO_ACCOUNT_SEEDS = [
  {
    email: "patient@demo.com",
    role: "patient",
    name: "Demo - Sato Hanako",
    patientId: "patient-demo-1",
  },
  {
    email: "son@demo.com",
    role: "family",
    name: "Kenji Sato (Son)",
    patientId: null,
  },
  {
    email: "daughter@demo.com",
    role: "family",
    name: "Yumi Takahashi (Daughter)",
    patientId: null,
  },
  {
    email: "relative@demo.com",
    role: "family",
    name: "Haruka Sato (Relative)",
    patientId: null,
  },
  {
    email: "doctor@demo.com",
    role: "doctor",
    name: "Dr. A. Deshmukh",
    patientId: null,
  },
];
