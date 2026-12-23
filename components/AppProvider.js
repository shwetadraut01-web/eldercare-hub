"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  DEMO_VITALS_SNAPSHOTS,
  ELDERLY_PROFILE,
  EMERGENCY_CONTACTS,
  EMERGENCY_SCENARIOS,
  INITIAL_ALERT_LOG,
  INITIAL_MEDICINES,
  INITIAL_ROUTINE,
  TRANSLATIONS,
} from "@/data/data";
import { formatReadableDateTime } from "@/data/validation";
import {
  buildEmergencyMessage,
  dispatchAutomaticAlert,
  fetchCurrentLocation,
  startEmergencyAlarm,
  stopEmergencyAlarm,
} from "@/data/alertUtils";

const AppContext = createContext(null);

function formatCurrentTime() {
  return formatReadableDateTime(new Date());
}

function getEffectiveMedicineStatus(med, currentMinutes) {
  if (med.status === "taken") return "taken";
  if (med.status === "missed") return "missed";
  if (currentMinutes === null) return "pending";
  const scheduledMinutes = med.hour * 60 + med.minute;
  return currentMinutes >= scheduledMinutes ? "missed" : "pending";
}

function getContactDisplayName(contact, lang) {
  if (typeof contact?.name === "string") return contact.name;
  return contact?.name?.[lang] || contact?.name?.en || "Contact";
}

export function AppProvider({ children }) {
  const [lang, setLang] = useState("en");
  const [snapshotIndex, setSnapshotIndex] = useState(0);
  const [demoUpdatedAt, setDemoUpdatedAt] = useState("");
  const [patientProfile, setPatientProfile] = useState({
    name: ELDERLY_PROFILE.name,
    age: ELDERLY_PROFILE.age,
    location: ELDERLY_PROFILE.location,
    bloodGroup: ELDERLY_PROFILE.bloodGroup,
    medicalNotes: ELDERLY_PROFILE.medicalNotes,
    avatar: ELDERLY_PROFILE.avatar,
  });
  const [contacts, setContacts] = useState(EMERGENCY_CONTACTS);
  const [selectedScenarioId, setSelectedScenarioId] = useState("general");
  const [locationCoords, setLocationCoords] = useState(null);
  const [gpsStatus, setGpsStatus] = useState("idle"); // "idle" | "loading" | "ready" | "denied" | "unavailable"
  const [autoAlertStatus, setAutoAlertStatus] = useState(null);
  const [alarmPlaying, setAlarmPlaying] = useState(false);

  const [fallStatus, setFallStatus] = useState("safe"); // "safe" | "detected"
  const [sosActive, setSosActive] = useState(false);
  const [alertLog, setAlertLog] = useState(INITIAL_ALERT_LOG);
  const [medicines, setMedicines] = useState(INITIAL_MEDICINES);
  const [routine, setRoutine] = useState(INITIAL_ROUTINE);
  const [bookings, setBookings] = useState([]);
  const [customReminders, setCustomReminders] = useState([]);
  const [currentMinutes, setCurrentMinutes] = useState(null);
  const [lastCheckedTime, setLastCheckedTime] = useState("");
  const [lastSosTime, setLastSosTime] = useState(0);
  const [sosDuplicateWarning, setSosDuplicateWarning] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate persisted language & user state from localStorage safely
  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem("eldercare-lang");
      if (savedLang === "en" || savedLang === "ja") {
        setLang(savedLang);
      }
      const savedState = window.localStorage.getItem("eldercare-state");
      if (savedState) {
        const parsed = JSON.parse(savedState);
        if (typeof parsed.snapshotIndex === "number") setSnapshotIndex(parsed.snapshotIndex);
        if (parsed.patientProfile && typeof parsed.patientProfile === "object") {
          setPatientProfile((prev) => ({ ...prev, ...parsed.patientProfile }));
        }
        if (Array.isArray(parsed.contacts) && parsed.contacts.length > 0) {
          setContacts(parsed.contacts);
        }
        if (parsed.fallStatus === "safe" || parsed.fallStatus === "detected") {
          setFallStatus(parsed.fallStatus);
        }
        if (typeof parsed.sosActive === "boolean") setSosActive(parsed.sosActive);
        if (Array.isArray(parsed.alertLog)) setAlertLog(parsed.alertLog);
        if (Array.isArray(parsed.medicines)) setMedicines(parsed.medicines);
        if (Array.isArray(parsed.routine)) setRoutine(parsed.routine);
        if (Array.isArray(parsed.bookings)) setBookings(parsed.bookings);
        if (Array.isArray(parsed.customReminders)) setCustomReminders(parsed.customReminders);
      }
    } catch {
      // Ignore storage errors in restricted browsing modes
    }

    const updateClock = () => {
      const now = new Date();
      setCurrentMinutes(now.getHours() * 60 + now.getMinutes());
      setLastCheckedTime(
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    setHydrated(true);

    return () => {
      window.clearInterval(timer);
      stopEmergencyAlarm();
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem("eldercare-lang", lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        "eldercare-state",
        JSON.stringify({
          snapshotIndex,
          patientProfile,
          contacts,
          fallStatus,
          sosActive,
          alertLog,
          medicines,
          routine,
          bookings,
          customReminders,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [
    snapshotIndex,
    patientProfile,
    contacts,
    fallStatus,
    sosActive,
    alertLog,
    medicines,
    routine,
    bookings,
    customReminders,
    hydrated,
  ]);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const vitals = DEMO_VITALS_SNAPSHOTS[snapshotIndex] || DEMO_VITALS_SNAPSHOTS[0];

  const loadNextDemoData = useCallback(() => {
    setSnapshotIndex((prev) => (prev + 1) % DEMO_VITALS_SNAPSHOTS.length);
    setDemoUpdatedAt(formatCurrentTime());
  }, []);

  const updatePatientProfile = useCallback((updates) => {
    setPatientProfile((prev) => ({
      ...prev,
      name: { en: updates.name, ja: updates.name },
      age: Number(updates.age),
      location: { en: updates.location, ja: updates.location },
      bloodGroup: updates.bloodGroup || "",
      medicalNotes: updates.medicalNotes || "",
    }));
  }, []);

  const addContact = useCallback((contact) => {
    setContacts((prev) => [
      {
        id: `c-${Date.now()}`,
        name: { en: contact.name, ja: contact.name },
        role: { en: contact.role || "Family", ja: contact.role || "家族" },
        phone: contact.phone,
        email: contact.email || "",
        relation: { en: "Saved Emergency Contact", ja: "登録済みの緊急連絡先" },
        isDemo: false,
      },
      ...prev,
    ]);
  }, []);

  const deleteContact = useCallback((id) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const refreshGpsLocation = useCallback(async () => {
    setGpsStatus("loading");
    const result = await fetchCurrentLocation();
    if (result.ok) {
      setLocationCoords(result.coords);
      setGpsStatus("ready");
      return result.coords;
    }
    setGpsStatus(result.error === "denied" ? "denied" : "unavailable");
    return null;
  }, []);

  const stopAlarm = useCallback(() => {
    stopEmergencyAlarm();
    setAlarmPlaying(false);
  }, []);

  const addAlertLog = useCallback((entry) => {
    const newEntry = {
      id: `alert-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      time: formatCurrentTime(),
      type: entry.type || "fall",
      alert: entry.alert,
      toWhom: entry.toWhom,
    };
    setAlertLog((prev) => [newEntry, ...prev]);
  }, []);

  const buildRecipientsLabel = useCallback(
    (targetLang) => {
      if (contacts.length === 0) {
        return targetLang === "ja" ? "連絡先未登録" : "No contacts saved";
      }
      return contacts
        .slice(0, 4)
        .map((c) => getContactDisplayName(c, targetLang))
        .join(", ");
    },
    [contacts]
  );

  const getCurrentEmergencyMessage = useCallback(
    (source = "SOS", coordsOverride = null) => {
      const scenario =
        EMERGENCY_SCENARIOS.find((s) => s.id === selectedScenarioId) ||
        EMERGENCY_SCENARIOS[0];
      return buildEmergencyMessage({
        patient: patientProfile,
        scenarioLabel: scenario.label[lang],
        timestamp: formatCurrentTime(),
        locationCoords: coordsOverride || locationCoords,
        alertSource: source,
        lang,
      });
    },
    [selectedScenarioId, patientProfile, locationCoords, lang]
  );

  const sendAutomaticAlertSafe = useCallback(
    async (source, coords) => {
      const message = getCurrentEmergencyMessage(source, coords);
      const subject = `ElderCare Hub EMERGENCY (${source})`;
      const status = await dispatchAutomaticAlert({
        contacts,
        message,
        subject,
      });
      setAutoAlertStatus(status);
    },
    [contacts, getCurrentEmergencyMessage]
  );

  const triggerFallAlertSent = useCallback(async () => {
    setFallStatus("detected");
    startEmergencyAlarm();
    setAlarmPlaying(true);
    addAlertLog({
      type: "fall",
      alert: {
        en: TRANSLATIONS.en.emergency.fallLogMessage,
        ja: TRANSLATIONS.ja.emergency.fallLogMessage,
      },
      toWhom: {
        en: buildRecipientsLabel("en"),
        ja: buildRecipientsLabel("ja"),
      },
    });
    const coords = await refreshGpsLocation();
    await sendAutomaticAlertSafe("FALL DETECTED", coords);
  }, [addAlertLog, buildRecipientsLabel, refreshGpsLocation, sendAutomaticAlertSafe]);

  const triggerSOSAlert = useCallback(async () => {
    const nowMs = Date.now();
    if (nowMs - lastSosTime < 5000) {
      setSosDuplicateWarning(true);
      window.setTimeout(() => setSosDuplicateWarning(false), 3500);
      return;
    }
    const scenario =
      EMERGENCY_SCENARIOS.find((s) => s.id === selectedScenarioId) ||
      EMERGENCY_SCENARIOS[0];
    setLastSosTime(nowMs);
    setSosDuplicateWarning(false);
    setSosActive(true);
    setFallStatus("detected");
    startEmergencyAlarm();
    setAlarmPlaying(true);
    addAlertLog({
      type: "sos",
      alert: {
        en: `SOS (${scenario.label.en}) — Immediate Emergency Alert`,
        ja: `SOS（${scenario.label.ja}）— 即時緊急アラート`,
      },
      toWhom: {
        en: buildRecipientsLabel("en"),
        ja: buildRecipientsLabel("ja"),
      },
    });
    const coords = await refreshGpsLocation();
    await sendAutomaticAlertSafe("SOS", coords);
  }, [
    addAlertLog,
    buildRecipientsLabel,
    lastSosTime,
    refreshGpsLocation,
    selectedScenarioId,
    sendAutomaticAlertSafe,
  ]);

  const resetToSafe = useCallback(() => {
    setFallStatus("safe");
    setSosActive(false);
    setSosDuplicateWarning(false);
    setAutoAlertStatus(null);
    stopAlarm();
  }, [stopAlarm]);

  const setMedicineStatus = useCallback((id, status) => {
    const timestamp =
      status === "taken"
        ? new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        : "";
    setMedicines((prev) =>
      prev.map((med) =>
        med.id === id ? { ...med, status, takenAt: timestamp } : med
      )
    );
  }, []);

  const toggleRoutineItem = useCallback((id) => {
    setRoutine((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  }, []);

  const addBooking = useCallback((booking) => {
    setBookings((prev) => [{ id: `bk-${Date.now()}`, ...booking }, ...prev]);
  }, []);

  const cancelBooking = useCallback((id) => {
    setBookings((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addCustomReminder = useCallback((reminder) => {
    setCustomReminders((prev) => [{ id: `rem-${Date.now()}`, ...reminder }, ...prev]);
  }, []);

  const deleteCustomReminder = useCallback((id) => {
    setCustomReminders((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const medicinesWithEffectiveStatus = medicines.map((med) => ({
    ...med,
    effectiveStatus: getEffectiveMedicineStatus(med, currentMinutes),
  }));

  const value = {
    lang,
    setLang,
    t,
    vitals,
    demoUpdatedAt,
    loadNextDemoData,
    patientProfile,
    updatePatientProfile,
    contacts,
    addContact,
    deleteContact,
    selectedScenarioId,
    setSelectedScenarioId,
    locationCoords,
    gpsStatus,
    refreshGpsLocation,
    autoAlertStatus,
    alarmPlaying,
    stopAlarm,
    getCurrentEmergencyMessage,
    fallStatus,
    setFallStatus,
    sosActive,
    sosDuplicateWarning,
    lastCheckedTime,
    alertLog,
    triggerFallAlertSent,
    triggerSOSAlert,
    resetToSafe,
    medicines: medicinesWithEffectiveStatus,
    setMedicineStatus,
    routine,
    toggleRoutineItem,
    bookings,
    addBooking,
    cancelBooking,
    customReminders,
    addCustomReminder,
    deleteCustomReminder,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
