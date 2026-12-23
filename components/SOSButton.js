"use client";

import { AlertTriangle, CheckCircle2, RotateCcw, VolumeX } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { EMERGENCY_SCENARIOS } from "@/data/data";

export default function SOSButton() {
  const {
    lang,
    t,
    sosActive,
    sosDuplicateWarning,
    selectedScenarioId,
    setSelectedScenarioId,
    autoAlertStatus,
    alarmPlaying,
    stopAlarm,
    triggerSOSAlert,
    resetToSafe,
  } = useApp();

  return (
    <div className="flex flex-col items-center rounded-3xl border-2 border-red-200 bg-white p-6 text-center shadow-sm sm:p-10">
      {/* Emergency Scenario Selector */}
      <div className="mb-7 w-full max-w-2xl">
        <p className="mb-3 text-lg font-bold text-slate-700">
          {t.emergency.scenarioTitle}
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {EMERGENCY_SCENARIOS.map((sc) => {
            const active = selectedScenarioId === sc.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setSelectedScenarioId(sc.id)}
                className={`rounded-full px-4 py-2 text-base font-bold transition-colors ${
                  active
                    ? "bg-brand-red text-white shadow-sm"
                    : "border-2 border-slate-200 bg-slate-50 text-slate-700 hover:bg-red-50 hover:text-brand-red"
                }`}
              >
                {sc.label[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Big Red SOS Button (NO countdown) */}
      <button
        type="button"
        onClick={triggerSOSAlert}
        aria-label={t.emergency.sosLabel}
        className="emergency-pulse flex h-52 w-52 flex-col items-center justify-center rounded-full bg-brand-red text-white shadow-xl transition-transform hover:scale-105 hover:bg-brand-redDark active:scale-95 sm:h-60 sm:w-60"
      >
        <AlertTriangle className="mb-2 h-14 w-14 sm:h-16 sm:w-16" aria-hidden="true" />
        <span className="text-5xl font-black tracking-widest sm:text-6xl">
          {t.emergency.sosLabel}
        </span>
      </button>

      <p className="mt-6 text-xl font-semibold text-slate-700">
        {t.emergency.sosHelper}
      </p>

      {sosDuplicateWarning && (
        <p className="mt-3 rounded-xl border border-blue-200 bg-brand-blueSoft px-4 py-2 text-base font-semibold text-brand-blueDark">
          {t.emergency.sosDuplicateNote}
        </p>
      )}

      {sosActive && (
        <div
          role="alert"
          className="mt-8 w-full max-w-3xl rounded-2xl border-2 border-brand-red bg-brand-redSoft p-6 text-left"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-red text-white">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </span>
            <div className="flex-1 space-y-3">
              <h2 className="text-2xl font-extrabold text-brand-red sm:text-3xl">
                {t.emergency.helpBannerTitle}
              </h2>
              <p className="text-lg text-slate-800">
                {t.emergency.helpBannerDesc}
              </p>

              {/* Honest Server Auto-Alert Status */}
              {autoAlertStatus && (
                <div
                  className={`rounded-xl border px-4 py-3 text-base font-semibold ${
                    autoAlertStatus.configured && autoAlertStatus.sentCount > 0
                      ? "border-green-300 bg-brand-greenSoft text-brand-greenDark"
                      : "border-blue-200 bg-white text-slate-700"
                  }`}
                >
                  {autoAlertStatus.configured && autoAlertStatus.sentCount > 0
                    ? `${t.emergency.autoConfiguredSuccess} ${autoAlertStatus.sentCount}`
                    : t.emergency.autoNotConfiguredNote}
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                {alarmPlaying && (
                  <button
                    type="button"
                    onClick={stopAlarm}
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-5 py-3 text-lg font-bold text-white hover:bg-brand-redDark"
                  >
                    <VolumeX className="h-5 w-5" aria-hidden="true" />
                    {t.emergency.stopSoundBtn}
                  </button>
                )}
                <button
                  type="button"
                  onClick={resetToSafe}
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-slate-300 bg-white px-5 py-3 text-lg font-bold text-slate-800 hover:bg-slate-50"
                >
                  <RotateCcw className="h-5 w-5" aria-hidden="true" />
                  {t.emergency.resetSafeBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
