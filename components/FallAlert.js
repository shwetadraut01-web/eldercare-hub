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
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { FALL_DETECTION_CODE_SNIPPET } from "@/data/data";

const COUNTDOWN_SECONDS = 10;

export default function FallAlert() {
  const { t, fallStatus, triggerFallAlertSent, resetToSafe } = useApp();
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

  const handleSimulateFall = () => {
    if (countdownActive) return;
    alertFiredRef.current = false;
    setOutcome(null);
    setSecondsLeft(COUNTDOWN_SECONDS);
    setCountdownActive(true);
  };

  const handleCancelFall = () => {
    setCountdownActive(false);
    setSecondsLeft(COUNTDOWN_SECONDS);
    setOutcome("cancelled");
    resetToSafe();
  };

  const handleResetSafe = () => {
    setCountdownActive(false);
    setSecondsLeft(COUNTDOWN_SECONDS);
    setOutcome(null);
    resetToSafe();
  };

  const progressPercent = (secondsLeft / COUNTDOWN_SECONDS) * 100;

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
        <div className="rounded-3xl border-2 border-brand-red bg-brand-redSoft p-6 sm:p-8">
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
                  {t.fall.statusAlertSentDesc}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/emergency"
                className="inline-flex items-center gap-2 rounded-2xl bg-brand-red px-6 py-4 text-xl font-bold text-white hover:bg-brand-redDark"
              >
                {t.fall.viewAlertLog}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={handleResetSafe}
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-slate-300 bg-white px-6 py-4 text-xl font-bold text-slate-800 hover:bg-slate-50"
              >
                <RotateCcw className="h-5 w-5" aria-hidden="true" />
                {t.fall.btnReset}
              </button>
            </div>
          </div>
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

            <button
              type="button"
              onClick={handleSimulateFall}
              className="w-full rounded-2xl bg-brand-red px-8 py-5 text-2xl font-extrabold text-white shadow-md transition-colors hover:bg-brand-redDark md:w-auto"
            >
              {t.fall.btnSimulate}
            </button>
          </div>
        </div>
      )}

      {/* Simulate button also visible after alert sent for quick re-testing */}
      {(outcome === "sent" || fallStatus === "detected") && (
        <div>
          <button
            type="button"
            onClick={handleSimulateFall}
            className="rounded-2xl bg-brand-blue px-8 py-4 text-xl font-bold text-white shadow-sm hover:bg-brand-blueDark"
          >
            {t.fall.btnSimulate}
          </button>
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

      {/* Code Logic Section */}
      <section className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-2xl font-bold text-slate-900">
          {t.fall.codeTitle}
        </h2>
        <p className="mt-2 text-lg text-slate-600">{t.fall.codeSubtitle}</p>
        <div className="mt-4 overflow-x-auto rounded-2xl bg-slate-900 p-5 text-slate-100">
          <pre className="text-sm leading-relaxed sm:text-base">
            <code>{FALL_DETECTION_CODE_SNIPPET}</code>
          </pre>
        </div>
      </section>
    </div>
  );
}
