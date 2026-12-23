"use client";

import { AlertTriangle, CheckCircle2, RotateCcw } from "lucide-react";
import { useApp } from "@/components/AppProvider";

export default function SOSButton() {
  const { t, sosActive, sosDuplicateWarning, triggerSOSAlert, resetToSafe } = useApp();

  return (
    <div className="flex flex-col items-center rounded-3xl border-2 border-red-200 bg-white p-8 text-center shadow-sm sm:p-10">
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
          className="mt-8 w-full max-w-2xl rounded-2xl border-2 border-brand-red bg-brand-redSoft p-6 text-left"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-red text-white">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </span>
            <div className="flex-1">
              <h2 className="text-2xl font-extrabold text-brand-red sm:text-3xl">
                {t.emergency.helpBannerTitle}
              </h2>
              <p className="mt-2 text-lg text-slate-800">
                {t.emergency.helpBannerDesc}
              </p>
              <button
                type="button"
                onClick={resetToSafe}
                className="mt-5 inline-flex items-center gap-2 rounded-xl border-2 border-slate-300 bg-white px-5 py-3 text-lg font-bold text-slate-800 hover:bg-slate-50"
              >
                <RotateCcw className="h-5 w-5" aria-hidden="true" />
                {t.emergency.resetSafeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
