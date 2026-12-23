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

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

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

function buildDefaultDemoPatient() {
  return {
    id: "patient-demo-1",
    isDemo: true,
    name: clone(ELDERLY_PROFILE.name),
    age: ELDERLY_PROFILE.age,
    gender: "Female",
    location: clone(ELDERLY_PROFILE.location),
    bloodGroup: ELDERLY_PROFILE.bloodGroup || "O+",
    medicalNotes: ELDERLY_PROFILE.medicalNotes || "",
    avatar: ELDERLY_PROFILE.avatar,
    snapshotIndex: 0,
    demoUpdatedAt: "",
    fallStatus: "safe",
    sosActive: false,
    contacts: clone(EMERGENCY_CONTACTS),
    medicines: clone(INITIAL_MEDICINES),
    routine: clone(INITIAL_ROUTINE),
    alertLog: clone(INITIAL_ALERT_LOG),
  };
}

export function AppProvider({ children }) {
  const [lang, setLang] = useState("en");
  const [patients, setPatients] = useState([buildDefaultDemoPatient()]);
  const [activePatientId, setActivePatientId] = useState("patient-demo-1");

  const [selectedScenarioId, setSelectedScenarioId] = useState("general");
  const [locationCoords, setLocationCoords] = useState(null);
  const [gpsStatus, setGpsStatus] = useState("idle");
  const [autoAlertStatus, setAutoAlertStatus] = useState(null);
  const [alarmPlaying, setAlarmPlaying] = useState(false);

  const [bookings, setBookings] = useState([]);
  const [customReminders, setCustomReminders] = useState([]);
  const [currentMinutes, setCurrentMinutes] = useState(null);
  const [lastCheckedTime, setLastCheckedTime] = useState("");
  const [lastSosTime, setLastSosTime] = useState(0);
  const [sosDuplicateWarning, setSosDuplicateWarning] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate persisted language & multi-patient state
  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem("eldercare-lang");
      if (savedLang === "en" || savedLang === "ja") {
        setLang(savedLang);
      }
      const savedV2 = window.localStorage.getItem("eldercare-v2-state");
      if (savedV2) {
        const parsed = JSON.parse(savedV2);
        if (Array.isArray(parsed.patients) && parsed.patients.length > 0) {
          setPatients(parsed.patients);
          if (
            parsed.activePatientId &&
            parsed.patients.some((p) => p.id === parsed.activePatientId)
          ) {
            setActivePatientId(parsed.activePatientId);
          } else {
            setActivePatientId(parsed.patients[0].id);
          }
        }
        if (Array.isArray(parsed.bookings)) setBookings(parsed.bookings);
        if (Array.isArray(parsed.customReminders)) {
          setCustomReminders(parsed.customReminders);
        }
      }
    } catch {
      // Ignore storage errors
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
        "eldercare-v2-state",
        JSON.stringify({
          patients,
          activePatientId,
          bookings,
          customReminders,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [patients, activePatientId, bookings, customReminders, hydrated]);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const activePatient =
    patients.find((p) => p.id === activePatientId) || patients[0];

  const updateActivePatient = useCallback(
    (updater) => {
      setPatients((prev) =>
        prev.map((p) => {
          if (p.id !== activePatientId) return p;
          return typeof updater === "function" ? updater(p) : { ...p, ...updater };
        })
      );
    },
    [activePatientId]
  );

  // Register a brand-new patient with mandatory >=3 family members + >=1 family doctor
  const registerPatient = useCallback(({ profile, familyMembers, doctor }) => {
    const newId = `patient-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const familyContacts = familyMembers.map((m, idx) => ({
      id: `fam-${Date.now()}-${idx}`,
      name: { en: m.name, ja: m.name },
      role: { en: m.relation || "Family", ja: m.relation || "家族" },
      phone: m.phone,
      email: m.email || "",
      relation: { en: "Registered Family Member", ja: "登録済みの家族" },
      isDoctor: false,
      isDemo: false,
    }));

    const doctorContact = {
      id: `doc-${Date.now()}`,
      name: { en: doctor.name, ja: doctor.name },
      role: { en: "Family Doctor", ja: "かかりつけ医" },
      phone: doctor.phone,
      email: doctor.email || "",
      relation: {
        en: doctor.clinic ? `Clinic: ${doctor.clinic}` : "Monitoring Family Doctor",
        ja: doctor.clinic ? `病院・医院：${doctor.clinic}` : "担当かかりつけ医",
      },
      isDoctor: true,
      isDemo: false,
    };

    const newPatient = {
      id: newId,
      isDemo: false,
      name: { en: profile.name, ja: profile.name },
      age: Number(profile.age),
      gender: profile.gender || "",
      location: { en: profile.location, ja: profile.location },
      bloodGroup: profile.bloodGroup || "",
      medicalNotes: profile.medicalNotes || "",
      avatar: "",
      snapshotIndex: 0,
      demoUpdatedAt: "",
      fallStatus: "safe",
      sosActive: false,
      contacts: [...familyContacts, doctorContact],
      medicines: clone(INITIAL_MEDICINES),
      routine: clone(INITIAL_ROUTINE).map((item) => ({ ...item, done: false })),
      alertLog: [
        {
          id: `reg-${Date.now()}`,
          time: formatCurrentTime(),
          type: "safe",
          alert: {
            en: `Patient registered with ${familyMembers.length} family members & Dr. ${doctor.name}`,
            ja: `家族${familyMembers.length}名・担当医（${doctor.name}）とともに登録完了`,
          },
          toWhom: {
            en: [...familyMembers.map((f) => f.name), doctor.name].join(", "),
            ja: [...familyMembers.map((f) => f.name), doctor.name].join("、"),
          },
        },
      ],
    };

    setPatients((prev) => [...prev, newPatient]);
    setActivePatientId(newId);
    return newId;
  }, []);

  const removePatient = useCallback(
    (id) => {
      setPatients((prev) => {
        if (prev.length <= 1) return prev; // Keep at least 1 patient profile
        const next = prev.filter((p) => p.id !== id);
        if (activePatientId === id) {
          setActivePatientId(next[0].id);
        }
        return next;
      });
    },
    [activePatientId]
  );

  const vitals =
    DEMO_VITALS_SNAPSHOTS[activePatient.snapshotIndex || 0] ||
    DEMO_VITALS_SNAPSHOTS[0];

  const loadNextDemoData = useCallback(() => {
    updateActivePatient((p) => ({
      ...p,
      snapshotIndex: ((p.snapshotIndex || 0) + 1) % DEMO_VITALS_SNAPSHOTS.length,
      demoUpdatedAt: formatCurrentTime(),
    }));
  }, [updateActivePatient]);

  const updatePatientProfile = useCallback(
    (updates) => {
      updateActivePatient((p) => ({
        ...p,
        name: { en: updates.name, ja: updates.name },
        age: Number(updates.age),
        location: { en: updates.location, ja: updates.location },
        bloodGroup: updates.bloodGroup || "",
        medicalNotes: updates.medicalNotes || "",
      }));
    },
    [updateActivePatient]
  );

  const addContact = useCallback(
    (contact) => {
      updateActivePatient((p) => ({
        ...p,
        contacts: [
          {
            id: `c-${Date.now()}`,
            name: { en: contact.name, ja: contact.name },
            role: { en: contact.role || "Family", ja: contact.role || "家族" },
            phone: contact.phone,
            email: contact.email || "",
            relation: {
              en: contact.role === "Doctor" ? "Monitoring Doctor" : "Saved Emergency Contact",
              ja: contact.role === "Doctor" ? "担当医師" : "登録済みの緊急連絡先",
            },
            isDoctor: contact.role === "Doctor",
            isDemo: false,
          },
          ...p.contacts,
        ],
      }));
    },
    [updateActivePatient]
  );

  const deleteContact = useCallback(
    (id) => {
      updateActivePatient((p) => ({
        ...p,
        contacts: p.contacts.filter((c) => c.id !== id),
      }));
    },
    [updateActivePatient]
  );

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

  const addAlertLog = useCallback(
    (entry) => {
      const newEntry = {
        id: `alert-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        time: formatCurrentTime(),
        type: entry.type || "fall",
        alert: entry.alert,
        toWhom: entry.toWhom,
      };
      updateActivePatient((p) => ({
        ...p,
        alertLog: [newEntry, ...(p.alertLog || [])],
      }));
    },
    [updateActivePatient]
  );

  const buildRecipientsLabel = useCallback(
    (targetLang) => {
      const list = activePatient.contacts || [];
      if (list.length === 0) {
        return targetLang === "ja" ? "連絡先未登録" : "No contacts saved";
      }
      return list
        .slice(0, 5)
        .map((c) => getContactDisplayName(c, targetLang))
        .join(", ");
    },
    [activePatient.contacts]
  );

  const getCurrentEmergencyMessage = useCallback(
    (source = "SOS", coordsOverride = null) => {
      const scenario =
        EMERGENCY_SCENARIOS.find((s) => s.id === selectedScenarioId) ||
        EMERGENCY_SCENARIOS[0];
      return buildEmergencyMessage({
        patient: activePatient,
        scenarioLabel: scenario.label[lang],
        timestamp: formatCurrentTime(),
        locationCoords: coordsOverride || locationCoords,
        alertSource: source,
        lang,
      });
    },
    [selectedScenarioId, activePatient, locationCoords, lang]
  );

  const sendAutomaticAlertSafe = useCallback(
    async (source, coords) => {
      const message = getCurrentEmergencyMessage(source, coords);
      const pName =
        typeof activePatient.name === "string"
          ? activePatient.name
          : activePatient.name.en;
      const subject = `ElderCare Hub EMERGENCY (${source}) - ${pName}`;
      const status = await dispatchAutomaticAlert({
        contacts: activePatient.contacts || [],
        message,
        subject,
      });
      setAutoAlertStatus(status);
    },
    [activePatient.contacts, activePatient.name, getCurrentEmergencyMessage]
  );

  const triggerFallAlertSent = useCallback(async () => {
    updateActivePatient((p) => ({ ...p, fallStatus: "detected" }));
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
  }, [
    updateActivePatient,
    addAlertLog,
    buildRecipientsLabel,
    refreshGpsLocation,
    sendAutomaticAlertSafe,
  ]);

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
    updateActivePatient((p) => ({ ...p, sosActive: true, fallStatus: "detected" }));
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
    updateActivePatient,
    addAlertLog,
    buildRecipientsLabel,
    lastSosTime,
    refreshGpsLocation,
    selectedScenarioId,
    sendAutomaticAlertSafe,
  ]);

  const resetToSafe = useCallback(() => {
    updateActivePatient((p) => ({ ...p, fallStatus: "safe", sosActive: false }));
    setSosDuplicateWarning(false);
    setAutoAlertStatus(null);
    stopAlarm();
  }, [updateActivePatient, stopAlarm]);

  const setFallStatus = useCallback(
    (status) => {
      updateActivePatient((p) => ({ ...p, fallStatus: status }));
    },
    [updateActivePatient]
  );

  const setMedicineStatus = useCallback(
    (id, status) => {
      const timestamp =
        status === "taken"
          ? new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
          : "";
      updateActivePatient((p) => ({
        ...p,
        medicines: (p.medicines || []).map((med) =>
          med.id === id ? { ...med, status, takenAt: timestamp } : med
        ),
      }));
    },
    [updateActivePatient]
  );

  const toggleRoutineItem = useCallback(
    (id) => {
      updateActivePatient((p) => ({
        ...p,
        routine: (p.routine || []).map((item) =>
          item.id === id ? { ...item, done: !item.done } : item
        ),
      }));
    },
    [updateActivePatient]
  );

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

  const getPatientMedicinesWithStatus = useCallback(
    (patientObj) =>
      (patientObj?.medicines || []).map((med) => ({
        ...med,
        effectiveStatus: getEffectiveMedicineStatus(med, currentMinutes),
      })),
    [currentMinutes]
  );

  const medicinesWithEffectiveStatus = getPatientMedicinesWithStatus(activePatient);

  const value = {
    lang,
    setLang,
    t,
    // Multi-patient state
    patients,
    activePatient,
    activePatientId,
    setActivePatientId,
    registerPatient,
    removePatient,
    getPatientMedicinesWithStatus,
    // Active patient convenience bindings
    vitals,
    demoUpdatedAt: activePatient.demoUpdatedAt || "",
    loadNextDemoData,
    patientProfile: activePatient,
    updatePatientProfile,
    contacts: activePatient.contacts || [],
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
    fallStatus: activePatient.fallStatus || "safe",
    setFallStatus,
    sosActive: Boolean(activePatient.sosActive),
    sosDuplicateWarning,
    lastCheckedTime,
    alertLog: activePatient.alertLog || [],
    triggerFallAlertSent,
    triggerSOSAlert,
    resetToSafe,
    medicines: medicinesWithEffectiveStatus,
    setMedicineStatus,
    routine: activePatient.routine || [],
    toggleRoutineItem,
    // Shared booking & custom reminders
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
