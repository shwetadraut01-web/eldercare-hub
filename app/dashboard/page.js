"use client";

import Link from "next/link";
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
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import DashboardCard from "@/components/DashboardCard";
import { ELDERLY_PROFILE } from "@/data/data";
import {
  assessBloodPressure,
  assessHeartRate,
  assessSleep,
} from "@/data/validation";

export default function DashboardPage() {
  const { lang, t, vitals, demoUpdatedAt, loadNextDemoData, fallStatus, medicines } =
    useApp();

  const takenCount = medicines.filter((m) => m.effectiveStatus === "taken").length;
  const missedCount = medicines.filter((m) => m.effectiveStatus === "missed").length;
  const pendingCount = medicines.filter((m) => m.effectiveStatus === "pending").length;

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

  return (
    <div className="space-y-6">
      {/* Header + Try with Demo Data Button */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {t.dashboard.title}
          </h1>
          <p className="mt-1 text-xl text-slate-600">{t.dashboard.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={loadNextDemoData}
          className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-brand-blue px-7 py-4 text-xl font-bold text-white shadow-sm transition-colors hover:bg-brand-blueDark"
        >
          <RefreshCw className="h-5 w-5" aria-hidden="true" />
          {t.dashboard.btnTryDemo}
        </button>
      </div>

      {/* Feedback Banner for Demo Data Snapshot */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-blue-100 bg-brand-blueSoft px-5 py-2.5 text-base font-semibold text-brand-blueDark">
        <span>{vitals.label[lang]}</span>
        {demoUpdatedAt && (
          <span>
            {t.dashboard.demoUpdated} {demoUpdatedAt}
          </span>
        )}
      </div>

      {/* Elderly Profile Card */}
      <section className="rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <img
            src={ELDERLY_PROFILE.avatar}
            alt={ELDERLY_PROFILE.name[lang]}
            className="h-24 w-24 shrink-0 rounded-2xl border-2 border-blue-100 object-cover object-top sm:h-28 sm:w-28"
          />
          <div className="flex-1 space-y-2">
            <span className="inline-block rounded-full bg-brand-blueSoft px-3.5 py-1 text-sm font-bold text-brand-blue">
              {t.dashboard.demoBadge}
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {ELDERLY_PROFILE.name[lang]}
            </h2>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-lg font-medium text-slate-700">
              <span>
                {t.dashboard.ageLabel}:{" "}
                <strong className="text-slate-900">
                  {ELDERLY_PROFILE.age} {t.dashboard.years}
                </strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-5 w-5 text-brand-blue" aria-hidden="true" />
                {t.dashboard.locationLabel}:{" "}
                <strong className="text-slate-900">
                  {ELDERLY_PROFILE.location[lang]}
                </strong>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Fall Status & Medicine Status Row */}
      <section className="grid gap-6 md:grid-cols-2">
        {/* Fall Status Card */}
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
            href="/fall-detection"
            className={`mt-6 inline-flex w-fit items-center gap-2 rounded-2xl px-6 py-3.5 text-xl font-bold text-white ${
              fallStatus === "detected"
                ? "bg-brand-red hover:bg-brand-redDark"
                : "bg-brand-green hover:bg-brand-greenDark"
            }`}
          >
            {t.dashboard.openFallPage}
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>

        {/* Medicine Status Summary Card */}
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
            {t.dashboard.manageMedicine}
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 4 Validated Health Metric Cards */}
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
    </div>
  );
}
