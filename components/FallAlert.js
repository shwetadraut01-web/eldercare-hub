"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  RotateCcw,
  ArrowRight,
  Activity,
  VolumeX,
  Phone,
  MessageSquare,
  Send,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import {
  buildSmsHref,
  buildWhatsAppHref,
  cleanPhoneForTel,
  startEmergencyAlarm,
  stopEmergencyAlarm,
} from "@/data/alertUtils";

const COUNTDOWN_SECONDS = 10;

export default function FallAlert() {
  const {
    lang,
    t,
    currentUser,
    contacts,
    fallStatus,
    alarmPlaying,
    stopAlarm,
    getCurrentEmergencyMessage,
    triggerFallAlertSent,
    resetToSafe,
  } = useApp();

  const isReadOnly = currentUser?.role !== "patient";

  const [countdownActive, setCountdownActive] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(COUNTDOWN_SECONDS);
  const [outcome, setOutcome] = useState(null); // null | "cancelled" | "sent"
  const alertFiredRef = useRef(false);

  useEffect(() => {
    if (!countdownActive) return;

    if (secondsLeft <= 0) {
      setCountdownActive(false);
      if (!alertFiredRef.current) {
        alertFiredRef.current = true;
        setOutcome("sent");
        triggerFallAlertSent();
      }
      return;
    }

    const timer = window.setTimeout(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [countdownActive, secondsLeft, triggerFallAlertSent]);

  useEffect(() => {
    return () => stopEmergencyAlarm();
  }, []);

  const handleSimulateFall = () => {
    if (countdownActive) return;
    alertFiredRef.current = false;
    setOutcome(null);
    setSecondsLeft(COUNTDOWN_SECONDS);
    setCountdownActive(true);
    startEmergencyAlarm();
  };

  const handleCancelFall = () => {
    stopEmergencyAlarm();
    setCountdownActive(false);
    setSecondsLeft(COUNTDOWN_SECONDS);
    setOutcome("cancelled");
    resetToSafe();
  };

  const handleResetSafe = () => {
    stopEmergencyAlarm();
    setCountdownActive(false);
    setSecondsLeft(COUNTDOWN_SECONDS);
    setOutcome(null);
    resetToSafe();
  };

  const progressPercent = (secondsLeft / COUNTDOWN_SECONDS) * 100;
  const primaryContact =
    contacts.find((c) => cleanPhoneForTel(c.phone).length > 4) || contacts[0] || null;
  const primaryIsShortCode = primaryContact
    ? cleanPhoneForTel(primaryContact.phone).length <= 4
    : false;
  const fallMessage = getCurrentEmergencyMessage("FALL DETECTED");
  const primaryName =
    primaryContact &&
    (typeof primaryContact.name === "string"
      ? primaryContact.name
      : primaryContact.name?.[lang]);

  return (
    <div className="space-y-8">
      {/* FULL-SCREEN RED COUNTDOWN OVERLAY */}
      {countdownActive && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="fall-alert-heading"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-red px-6 py-10 text-center text-white"
        >
          <div className="mx-auto flex w-full max-w-xl flex-col items-center">
            <div className="emergency-pulse mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-white text-brand-red">
              <AlertTriangle className="h-14 w-14" aria-hidden="true" />
            </div>

            <h2
              id="fall-alert-heading"
              className="text-4xl font-extrabold tracking-wide sm:text-6xl"
            >
              {t.fall.overlayTitle}
            </h2>

            <p className="mt-4 text-xl font-medium text-red-100 sm:text-2xl">
              {t.fall.overlaySubtitle}
            </p>

            {/* Big Countdown Number */}
            <div className="mt-6 flex h-40 w-40 items-center justify-center rounded-full border-8 border-white bg-brand-redDark shadow-xl sm:h-48 sm:w-48">
              <span
                className="text-7xl font-black tabular-nums sm:text-8xl"
                aria-live="assertive"
              >
                {secondsLeft}
              </span>
            </div>
            <p className="mt-3 text-xl font-semibold text-red-100">
              {t.fall.secondsLeft}
            </p>

            {/* Progress Bar */}
            <div className="mt-6 h-4 w-full overflow-hidden rounded-full bg-red-900/50">
              <div
                className="h-full bg-white transition-all duration-1000 ease-linear"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Big Cancel Button */}
            <button
              type="button"
              onClick={handleCancelFall}
              className="mt-10 w-full max-w-md rounded-2xl bg-white px-8 py-5 text-2xl font-extrabold text-brand-green shadow-lg transition-transform hover:scale-[1.02] hover:bg-green-50 active:scale-[0.99]"
            >
              {t.fall.btnCancel}
            </button>
          </div>
        </div>
      )}

      {/* Main Status Card */}
      {outcome === "sent" || fallStatus === "detected" ? (
        <div className="space-y-5 rounded-3xl border-2 border-brand-red bg-brand-redSoft p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-red text-white">
                <AlertTriangle className="h-9 w-9" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-2xl font-extrabold text-brand-red sm:text-3xl">
                  {t.fall.statusAlertSent}
                </h2>
                <p className="mt-2 text-lg text-slate-700">
                  {t.fall.fallDispatchHint}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {alarmPlaying && (
                <button
                  type="button"
                  onClick={stopAlarm}
                  className="inline-flex items-center gap-2 rounded-2xl bg-brand-red px-5 py-4 text-lg font-bold text-white hover:bg-brand-redDark"
                >
                  <VolumeX className="h-5 w-5" aria-hidden="true" />
                  {t.fall.soundOffLabel}
                </button>
              )}
              {!isReadOnly && (
                <button
                  type="button"
                  onClick={handleResetSafe}
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-slate-300 bg-white px-6 py-4 text-xl font-bold text-slate-800 hover:bg-slate-50"
                >
                  <RotateCcw className="h-5 w-5" aria-hidden="true" />
                  {t.fall.btnReset}
                </button>
              )}
            </div>
          </div>

          {/* One-Tap Immediate Family Notification Buttons */}
          {primaryContact && (
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-red-200 bg-white p-4">
              <span className="text-lg font-bold text-slate-900">
                {primaryName} ({primaryContact.phone}):
              </span>
              <a
                href={`tel:${cleanPhoneForTel(primaryContact.phone)}`}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-green px-5 py-2.5 text-lg font-bold text-white hover:bg-brand-greenDark"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                {t.emergency.callBtn}
              </a>
              {!primaryIsShortCode && (
                <>
                  <a
                    href={buildSmsHref(primaryContact.phone, fallMessage)}
                    className="inline-flex items-center gap-2 rounded-xl border-2 border-brand-blue bg-brand-blueSoft px-5 py-2.5 text-lg font-bold text-brand-blue hover:bg-blue-100"
                  >
                    <MessageSquare className="h-5 w-5" aria-hidden="true" />
                    {t.emergency.smsBtn}
                  </a>
                  <a
                    href={buildWhatsAppHref(primaryContact.phone, fallMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border-2 border-green-300 bg-brand-greenSoft px-5 py-2.5 text-lg font-bold text-brand-greenDark hover:bg-green-100"
                  >
                    <Send className="h-5 w-5" aria-hidden="true" />
                    {t.emergency.whatsappBtn}
                  </a>
                </>
              )}
              <Link
                href="/emergency"
                className="ml-auto inline-flex items-center gap-1.5 text-lg font-bold text-brand-red hover:underline"
              >
                {t.fall.viewAlertLog}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-3xl border-2 border-green-200 bg-brand-greenSoft p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-green text-white">
                {outcome === "cancelled" ? (
                  <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="h-9 w-9" aria-hidden="true" />
                )}
              </span>
              <div>
                <h2 className="text-2xl font-extrabold text-brand-greenDark sm:text-3xl">
                  {outcome === "cancelled"
                    ? t.fall.statusCancelled
                    : t.fall.statusSafe}
                </h2>
                <p className="mt-2 text-lg text-slate-700">
                  {outcome === "cancelled"
                    ? t.fall.statusCancelledDesc
                    : t.fall.statusSafeDesc}
                </p>
              </div>
            </div>

            {!isReadOnly ? (
              <button
                type="button"
                onClick={handleSimulateFall}
                className="w-full rounded-2xl bg-brand-red px-8 py-5 text-2xl font-extrabold text-white shadow-md transition-colors hover:bg-brand-redDark md:w-auto"
              >
                {t.fall.btnSimulate}
              </button>
            ) : (
              <span className="rounded-xl bg-white px-4 py-2.5 text-base font-bold text-brand-blue shadow-sm">
                {t.auth.viewOnlyBadge}
              </span>
            )}
          </div>
          {isReadOnly && (
            <p className="mt-4 rounded-xl border border-blue-200 bg-white/90 px-4 py-2.5 text-base font-medium text-slate-700">
              {t.auth.fallReadOnlyNote}
            </p>
          )}
        </div>
      )}

      {/* How It Works - 4 Steps Box */}
      <section className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blueSoft text-brand-blue">
            <Activity className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              {t.fall.howTitle}
            </h2>
          </div>
        </div>
        <p className="mt-3 text-lg text-slate-600">{t.fall.howSubtitle}</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.fall.steps.map((step, index) => {
            const isFinal = index === t.fall.steps.length - 1;
            return (
              <div
                key={step.num}
                className={`rounded-2xl border-2 p-5 ${
                  isFinal
                    ? "border-red-200 bg-brand-redSoft"
                    : "border-blue-100 bg-slate-50"
                }`}
              >
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-xl font-extrabold text-white ${
                    isFinal ? "bg-brand-red" : "bg-brand-blue"
                  }`}
                >
                  {step.num}
                </span>
                <h3 className="mt-4 text-xl font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-base text-slate-600">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
