"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Heart,
  Activity,
  Footprints,
  Moon,
  ShieldCheck,
  AlertTriangle,
  Pill,
  MapPin,
  RefreshCw,
  ArrowRight,
  Pencil,
  CheckCircle2,
  AlertCircle,
  UserPlus,
  Users,
  Stethoscope,
  Eye,
  Clock,
  PhoneCall,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import AuthGuard from "@/components/AuthGuard";
import DashboardCard from "@/components/DashboardCard";
import {
  assessBloodPressure,
  assessHeartRate,
  assessSleep,
} from "@/data/validation";
import { validatePatientProfile } from "@/data/alertUtils";

export default function DashboardPage() {
  return (
    <AuthGuard>
      <DashboardContent />
    </AuthGuard>
  );
}

function DashboardContent() {
  const {
    lang,
    t,
    currentUser,
    visiblePatients,
    activePatientId,
    setActivePatientId,
    getPatientMedicinesWithStatus,
    vitals,
    demoUpdatedAt,
    loadNextDemoData,
    patientProfile,
    updatePatientProfile,
    fallStatus,
    medicines,
    alertLog,
  } = useApp();

  const role = currentUser?.role || "patient";
  const isPatient = role === "patient";
  const isFamily = role === "family";
  const isDoctor = role === "doctor";

  const [editing, setEditing] = useState(false);
  const [formName, setFormName] = useState("");
  const [formAge, setFormAge] = useState("");
  const [formLocation, setFormLocation] = useState("");
  const [formBlood, setFormBlood] = useState("");
  const [formNotes, setFormNotes] = useState("");
  const [profileError, setProfileError] = useState("");
  const [profileSaved, setProfileSaved] = useState(false);

  const openEditor = () => {
    setFormName(
      typeof patientProfile.name === "string"
        ? patientProfile.name
        : patientProfile.name[lang]
    );
    setFormAge(String(patientProfile.age || ""));
    setFormLocation(
      typeof patientProfile.location === "string"
        ? patientProfile.location
        : patientProfile.location[lang]
    );
    setFormBlood(patientProfile.bloodGroup || "");
    setFormNotes(patientProfile.medicalNotes || "");
    setProfileError("");
    setEditing(true);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfileError("");
    const check = validatePatientProfile({ name: formName, age: formAge });
    if (!check.valid) {
      setProfileError(t.dashboard.profileErrors[check.code]);
      return;
    }
    updatePatientProfile({
      name: formName.trim(),
      age: Number(formAge),
      location: formLocation.trim() || "Home",
      bloodGroup: formBlood.trim(),
      medicalNotes: formNotes.trim(),
    });
    setEditing(false);
    setProfileSaved(true);
    window.setTimeout(() => setProfileSaved(false), 4500);
  };

  const takenCount = medicines.filter((m) => m.effectiveStatus === "taken").length;
  const missedCount = medicines.filter((m) => m.effectiveStatus === "missed").length;
  const pendingCount = medicines.filter((m) => m.effectiveStatus === "pending").length;
  const adherencePercent =
    medicines.length > 0 ? Math.round((takenCount / medicines.length) * 100) : 0;

  const hrStatus = assessHeartRate(vitals.heartRate);
  const bpStatus = assessBloodPressure(vitals.bloodPressure);
  const sleepStatus = assessSleep(vitals.sleep);

  const stepsPercent = Math.min(100, Math.round((vitals.steps / 5000) * 100));

  const hrNote =
    hrStatus.level === "low"
      ? t.dashboard.hrLowNote
      : hrStatus.level === "high"
        ? t.dashboard.hrHighNote
        : t.dashboard.heartRateNote;

  const bpNote =
    bpStatus.level === "high"
      ? t.dashboard.bpHighNote
      : bpStatus.level === "elevated"
        ? t.dashboard.bpElevatedNote
        : t.dashboard.bloodPressureNote;

  const sleepNote =
    sleepStatus.level === "low"
      ? t.dashboard.sleepLowNote
      : sleepStatus.level === "fair"
        ? t.dashboard.sleepFairNote
        : t.dashboard.sleepNote;

  const getBadgeLabel = (level) => {
    const map = {
      normal: t.dashboard.statusNormal,
      elevated: t.dashboard.statusElevated,
      high: t.dashboard.statusHigh,
      low: t.dashboard.statusLow,
      fair: t.dashboard.statusFair,
    };
    return map[level] || t.dashboard.statusNormal;
  };

  const displayName =
    typeof patientProfile.name === "string"
      ? patientProfile.name
      : patientProfile.name[lang];
  const displayLocation =
    typeof patientProfile.location === "string"
      ? patientProfile.location
      : patientProfile.location[lang];

  return (
    <div className="space-y-6">
      {/* DISTINCT ROLE-BASED HEADER */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              {isDoctor
                ? t.auth.doctorDashTitle
                : isFamily
                  ? t.auth.familyDashTitle
                  : t.dashboard.title}
            </h1>
            {!isPatient && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1 text-base font-bold ${
                  isDoctor
                    ? "bg-brand-blueSoft text-brand-blue"
                    : "bg-brand-greenSoft text-brand-greenDark"
                }`}
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                {t.auth.viewOnlyBadge}
              </span>
            )}
          </div>
          <p className="mt-1 text-xl text-slate-600">
            {isDoctor
              ? t.auth.doctorDashSubtitle
              : isFamily
                ? t.auth.familyDashSubtitle
                : `${displayName} · ${t.auth.patientDashSubtitle}`}
          </p>
        </div>

        {/* Role-specific Primary Action Button */}
        {isPatient && (
          <button
            type="button"
            onClick={loadNextDemoData}
            className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-2xl bg-brand-blue px-7 py-4 text-xl font-bold text-white shadow-sm transition-colors hover:bg-brand-blueDark"
          >
            <RefreshCw className="h-5 w-5" aria-hidden="true" />
            {t.dashboard.btnTryDemo}
          </button>
        )}

        {isFamily && (
          <Link
            href="/helpers"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-brand-green px-7 py-4 text-xl font-bold text-white shadow-sm transition-colors hover:bg-brand-greenDark"
          >
            <Users className="h-5 w-5" aria-hidden="true" />
            {t.auth.bookHelperForPatientBtn}
          </Link>
        )}
      </div>

      {profileSaved && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-2xl border-2 border-green-200 bg-brand-greenSoft px-5 py-3.5 text-lg font-bold text-brand-greenDark"
        >
          <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span>{t.dashboard.profileSavedMsg}</span>
        </div>
      )}

      {/* Multi-Patient Monitor Grid (Shown for Family & Doctor only) */}
      {!isPatient && (
        <section
          className={`rounded-3xl border-2 p-5 shadow-sm sm:p-6 ${
            isDoctor
              ? "border-slate-200 bg-slate-50"
              : "border-green-200 bg-brand-greenSoft/40"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${
                  isDoctor ? "bg-slate-800" : "bg-brand-green"
                }`}
              >
                {isDoctor ? (
                  <Stethoscope className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <Users className="h-6 w-6" aria-hidden="true" />
                )}
              </span>
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                  {t.switcher.familyMonitorTitle} ({visiblePatients.length})
                </h2>
                <p className="text-sm font-medium text-slate-600 sm:text-base">
                  {t.switcher.familyMonitorSubtitle}
                </p>
              </div>
            </div>

            {isFamily && (
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-2xl bg-brand-blue px-5 py-3 text-base font-bold text-white hover:bg-brand-blueDark"
              >
                <UserPlus className="h-5 w-5" aria-hidden="true" />
                {t.switcher.registerAnother}
              </Link>
            )}
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visiblePatients.map((p) => {
              const pName = typeof p.name === "string" ? p.name : p.name[lang];
              const pLoc =
                typeof p.location === "string" ? p.location : p.location[lang];
              const isActive = p.id === activePatientId;
              const isAlert = p.fallStatus === "detected";
              const pMeds = getPatientMedicinesWithStatus(p);
              const pTaken = pMeds.filter(
                (m) => m.effectiveStatus === "taken"
              ).length;
              const pMissed = pMeds.filter(
                (m) => m.effectiveStatus === "missed"
              ).length;
              const famCount = (p.contacts || []).filter((c) => !c.isDoctor).length;
              const doc = (p.contacts || []).find((c) => c.isDoctor);
              const docName = doc
                ? typeof doc.name === "string"
                  ? doc.name
                  : doc.name[lang]
                : t.switcher.noDoctor;

              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActivePatientId(p.id)}
                  className={`rounded-2xl border-2 bg-white p-4 text-left transition-all ${
                    isAlert
                      ? "border-brand-red ring-2 ring-red-200"
                      : isActive
                        ? "border-brand-blue shadow-md"
                        : "border-slate-200 hover:border-blue-300"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-lg font-extrabold text-slate-900">
                        {pName}
                      </p>
                      <p className="text-sm font-medium text-slate-600">
                        {p.age} {t.dashboard.years} · {pLoc}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-extrabold text-white ${
                        isAlert ? "bg-brand-red" : "bg-brand-green"
                      }`}
                    >
                      {isAlert ? t.dashboard.fallDetected : t.dashboard.safe}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold">
                    <span className="rounded-lg bg-brand-greenSoft px-2.5 py-1 text-brand-greenDark">
                      {t.dashboard.takenCount}: {pTaken}/{pMeds.length}
                    </span>
                    {pMissed > 0 && (
                      <span className="rounded-lg bg-brand-redSoft px-2.5 py-1 text-brand-red">
                        {t.dashboard.missedCount}: {pMissed}
                      </span>
                    )}
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700">
                      {t.switcher.familyCount}: {famCount}
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-2 text-xs font-semibold text-slate-600">
                    <span className="inline-flex items-center gap-1 truncate">
                      <Stethoscope
                        className="h-3.5 w-3.5 shrink-0 text-brand-blue"
                        aria-hidden="true"
                      />
                      {docName}
                    </span>
                    {isActive && (
                      <span className="shrink-0 rounded-md bg-brand-blueSoft px-2 py-0.5 font-bold text-brand-blue">
                        {t.switcher.activeBadge}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Snapshot Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-blue-100 bg-brand-blueSoft px-5 py-2.5 text-base font-semibold text-brand-blueDark">
        <span>{vitals.label[lang]}</span>
        {demoUpdatedAt && (
          <span>
            {t.dashboard.demoUpdated} {demoUpdatedAt}
          </span>
        )}
      </div>

      {/* Patient Profile Card (Editable ONLY by Patient) */}
      <section className="rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        {!editing || !isPatient ? (
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            {patientProfile.avatar ? (
              <img
                src={patientProfile.avatar}
                alt={displayName}
                className="h-24 w-24 shrink-0 rounded-2xl border-2 border-blue-100 object-cover object-top sm:h-28 sm:w-28"
              />
            ) : (
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border-2 border-blue-100 bg-brand-blueSoft text-4xl font-black text-brand-blue sm:h-28 sm:w-28">
                {displayName.slice(0, 1).toUpperCase()}
              </div>
            )}
            <div className="flex-1 space-y-2">
              <span className="inline-block rounded-full bg-brand-blueSoft px-3.5 py-1 text-sm font-bold text-brand-blue">
                {t.dashboard.demoBadge}
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {displayName}
              </h2>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-lg font-medium text-slate-700">
                <span>
                  {t.dashboard.ageLabel}:{" "}
                  <strong className="text-slate-900">
                    {patientProfile.age} {t.dashboard.years}
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-5 w-5 text-brand-blue" aria-hidden="true" />
                  {t.dashboard.locationLabel}:{" "}
                  <strong className="text-slate-900">{displayLocation}</strong>
                </span>
                {patientProfile.bloodGroup && (
                  <span>
                    {t.dashboard.bloodGroupLabel}:{" "}
                    <strong className="text-slate-900">
                      {patientProfile.bloodGroup}
                    </strong>
                  </span>
                )}
              </div>
              <p className="text-base text-slate-600">
                <strong>{t.dashboard.medicalNotesLabel}:</strong>{" "}
                {patientProfile.medicalNotes || t.auth.noMedicalNotes}
              </p>
            </div>

            {isPatient && (
              <button
                type="button"
                onClick={openEditor}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl border-2 border-brand-blue bg-white px-5 py-3 text-lg font-bold text-brand-blue hover:bg-brand-blueSoft"
              >
                <Pencil className="h-5 w-5" aria-hidden="true" />
                {t.dashboard.editProfileBtn}
              </button>
            )}

            {isDoctor && (
              <div className="shrink-0 rounded-2xl border-2 border-blue-200 bg-brand-blueSoft px-5 py-4 text-center">
                <p className="text-3xl font-black text-brand-blue">
                  {adherencePercent}%
                </p>
                <p className="text-sm font-bold text-slate-700">
                  {t.auth.adherenceLabel}
                </p>
              </div>
            )}
          </div>
        ) : (
          <form noValidate onSubmit={handleSaveProfile} className="space-y-4">
            <h2 className="text-2xl font-extrabold text-slate-900">
              {t.dashboard.editProfileBtn}
            </h2>
            {profileError && (
              <p
                role="alert"
                className="flex items-center gap-2 rounded-xl bg-brand-redSoft px-4 py-3 text-base font-bold text-brand-red"
              >
                <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                {profileError}
              </p>
            )}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="mb-1 block text-sm font-bold text-slate-600">
                  {t.dashboard.nameFieldLabel}
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg focus:border-brand-blue focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold text-slate-600">
                  {t.dashboard.ageFieldLabel}
                </label>
                <input
                  type="number"
                  min={1}
                  max={120}
                  value={formAge}
                  onChange={(e) => setFormAge(e.target.value)}
                  className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg focus:border-brand-blue focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold text-slate-600">
                  {t.dashboard.bloodGroupLabel}
                </label>
                <input
                  type="text"
                  value={formBlood}
                  onChange={(e) => setFormBlood(e.target.value)}
                  placeholder={t.dashboard.bloodGroupPlaceholder}
                  className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg focus:border-brand-blue focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-bold text-slate-600">
                  {t.dashboard.addressFieldLabel}
                </label>
                <input
                  type="text"
                  value={formLocation}
                  onChange={(e) => setFormLocation(e.target.value)}
                  className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg focus:border-brand-blue focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2 lg:col-span-1">
                <label className="mb-1 block text-sm font-bold text-slate-600">
                  {t.dashboard.medicalNotesLabel}
                </label>
                <input
                  type="text"
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder={t.dashboard.medicalNotesPlaceholder}
                  className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg focus:border-brand-blue focus:outline-none"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="rounded-2xl bg-brand-green px-6 py-3 text-lg font-bold text-white hover:bg-brand-greenDark"
              >
                {t.dashboard.saveProfileBtn}
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="rounded-2xl border-2 border-slate-300 px-6 py-3 text-lg font-bold text-slate-800 hover:bg-slate-50"
              >
                {t.dashboard.cancelEditBtn}
              </button>
            </div>
          </form>
        )}
      </section>

      {/* 4 Clinical Vitals Cards */}
      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          icon={Heart}
          title={t.dashboard.heartRate}
          value={vitals.heartRate}
          unit={t.dashboard.heartRateUnit}
          badgeText={getBadgeLabel(hrStatus.level)}
          note={hrNote}
          tone={hrStatus.tone}
        />
        <DashboardCard
          icon={Activity}
          title={t.dashboard.bloodPressure}
          value={vitals.bloodPressure}
          unit={t.dashboard.bloodPressureUnit}
          badgeText={getBadgeLabel(bpStatus.level)}
          note={bpNote}
          tone={bpStatus.tone}
        />
        <DashboardCard
          icon={Footprints}
          title={t.dashboard.steps}
          value={vitals.steps.toLocaleString()}
          unit={t.dashboard.stepsUnit}
          badgeText={`${stepsPercent}%`}
          note={`${stepsPercent}% ${t.dashboard.stepsGoalLabel}`}
          tone={stepsPercent >= 100 ? "green" : "blue"}
        />
        <DashboardCard
          icon={Moon}
          title={t.dashboard.sleep}
          value={vitals.sleep}
          unit={t.dashboard.sleepUnit}
          badgeText={getBadgeLabel(sleepStatus.level)}
          note={sleepNote}
          tone={sleepStatus.tone}
        />
      </section>

      {/* Fall Status & Medicine Status Row */}
      <section className="grid gap-6 md:grid-cols-2">
        <div
          className={`flex flex-col justify-between rounded-3xl border-2 p-6 shadow-sm sm:p-7 ${
            fallStatus === "detected"
              ? "border-brand-red bg-brand-redSoft"
              : "border-green-200 bg-brand-greenSoft"
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-lg font-semibold text-slate-700">
                {t.dashboard.fallStatusTitle}
              </span>
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-xl text-white ${
                  fallStatus === "detected" ? "bg-brand-red" : "bg-brand-green"
                }`}
              >
                {fallStatus === "detected" ? (
                  <AlertTriangle className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                )}
              </span>
            </div>
            <p
              className={`mt-4 text-4xl font-black ${
                fallStatus === "detected"
                  ? "text-brand-red"
                  : "text-brand-greenDark"
              }`}
            >
              {fallStatus === "detected"
                ? t.dashboard.fallDetected
                : t.dashboard.safe}
            </p>
            <p className="mt-2 text-lg text-slate-700">
              {fallStatus === "detected"
                ? t.dashboard.fallDetectedDesc
                : t.dashboard.safeDesc}
            </p>
          </div>
          <Link
            href={isPatient ? "/fall-detection" : "/emergency"}
            className={`mt-6 inline-flex w-fit items-center gap-2 rounded-2xl px-6 py-3.5 text-xl font-bold text-white ${
              fallStatus === "detected"
                ? "bg-brand-red hover:bg-brand-redDark"
                : "bg-brand-green hover:bg-brand-greenDark"
            }`}
          >
            {isPatient ? (
              t.dashboard.openFallPage
            ) : (
              <>
                <PhoneCall className="h-5 w-5" aria-hidden="true" />
                {t.nav.emergency}
              </>
            )}
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm sm:p-7">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-lg font-semibold text-slate-700">
                {t.dashboard.medicineStatusTitle}
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blueSoft text-brand-blue">
                <Pill className="h-6 w-6" aria-hidden="true" />
              </span>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl border border-green-200 bg-brand-greenSoft p-4">
                <p className="text-3xl font-black text-brand-greenDark">
                  {takenCount}
                </p>
                <p className="mt-1 text-base font-bold text-slate-700">
                  {t.dashboard.takenCount}
                </p>
              </div>
              <div className="rounded-2xl border border-red-200 bg-brand-redSoft p-4">
                <p className="text-3xl font-black text-brand-red">
                  {missedCount}
                </p>
                <p className="mt-1 text-base font-bold text-slate-700">
                  {t.dashboard.missedCount}
                </p>
              </div>
              <div className="rounded-2xl border border-blue-100 bg-brand-blueSoft p-4">
                <p className="text-3xl font-black text-brand-blue">
                  {pendingCount}
                </p>
                <p className="mt-1 text-base font-bold text-slate-700">
                  {t.dashboard.pendingCount}
                </p>
              </div>
            </div>
          </div>

          <Link
            href="/medicine"
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-2xl bg-brand-blue px-6 py-3.5 text-xl font-bold text-white hover:bg-brand-blueDark"
          >
            {isPatient ? t.dashboard.manageMedicine : t.nav.medicine}
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Recent Alerts Summary (Doctor & Family quick monitoring table) */}
      {!isPatient && (
        <section className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blueSoft text-brand-blue">
              <Clock className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900">
              {t.auth.recentAlertsTitle}
            </h2>
          </div>

          {alertLog.length === 0 ? (
            <p className="text-lg text-slate-500">{t.emergency.logEmpty}</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-slate-200 text-base font-bold text-slate-600">
                    <th className="py-2.5 pr-4">{t.emergency.colTime}</th>
                    <th className="py-2.5 pr-4">{t.emergency.colAlert}</th>
                    <th className="py-2.5">{t.emergency.colToWhom}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-base">
                  {alertLog.slice(0, 5).map((entry) => {
                    const isAlert =
                      entry.type === "fall" || entry.type === "sos";
                    return (
                      <tr key={entry.id}>
                        <td className="whitespace-nowrap py-3 pr-4 font-semibold tabular-nums text-slate-700">
                          {entry.time}
                        </td>
                        <td
                          className={`py-3 pr-4 font-bold ${
                            isAlert ? "text-brand-red" : "text-slate-900"
                          }`}
                        >
                          {entry.alert[lang]}
                        </td>
                        <td className="py-3 text-slate-700">
                          {entry.toWhom[lang]}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
