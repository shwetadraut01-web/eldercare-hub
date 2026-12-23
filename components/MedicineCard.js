"use client";

import { Pill, CheckCircle2, XCircle, Clock, RotateCcw } from "lucide-react";

export default function MedicineCard({ med, lang, t, onSetStatus, readOnly = false }) {
  const status = med.effectiveStatus;

  const badgeConfig = {
    taken: {
      label: t.medicine.taken,
      classes: "bg-brand-greenSoft text-brand-green border-green-200",
      cardBorder: "border-green-200 bg-white",
      Icon: CheckCircle2,
    },
    missed: {
      label: t.medicine.missed,
      classes: "bg-brand-redSoft text-brand-red border-red-300",
      cardBorder: "border-brand-red bg-brand-redSoft",
      Icon: XCircle,
    },
    pending: {
      label: t.medicine.pending,
      classes: "bg-brand-blueSoft text-brand-blue border-blue-200",
      cardBorder: "border-slate-200 bg-white",
      Icon: Clock,
    },
  };

  const cfg = badgeConfig[status] || badgeConfig.pending;
  const StatusIcon = cfg.Icon;

  return (
    <div
      className={`rounded-2xl border-2 p-6 shadow-sm transition-colors ${cfg.cardBorder}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <span
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${
              status === "missed"
                ? "bg-brand-red text-white"
                : status === "taken"
                  ? "bg-brand-green text-white"
                  : "bg-brand-blueSoft text-brand-blue"
            }`}
          >
            <Pill className="h-7 w-7" aria-hidden="true" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-2xl font-bold text-slate-900">
                {med.slot[lang]}
              </h3>
              <span className="rounded-lg bg-slate-100 px-3 py-1 text-base font-semibold text-slate-700">
                {t.medicine.scheduledAt}: {med.timeLabel}
              </span>
            </div>
            <p className="mt-1 text-xl font-semibold text-slate-800">
              {med.medicineName[lang]}
            </p>
            <p className="text-base text-slate-600">{med.dosage[lang]}</p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-2 rounded-full border-2 px-4 py-1.5 text-lg font-extrabold ${cfg.classes}`}
        >
          <StatusIcon className="h-5 w-5" aria-hidden="true" />
          {cfg.label}
        </span>
      </div>

      {status === "taken" && med.takenAt && (
        <p className="mt-3 text-base font-semibold text-brand-greenDark">
          {t.medicine.takenAtLabel}: {med.takenAt}
        </p>
      )}

      {!readOnly && (
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => onSetStatus(med.id, "taken")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-2xl px-6 py-4 text-xl font-bold transition-colors ${
              status === "taken"
                ? "bg-brand-green text-white shadow-sm"
                : "border-2 border-brand-green bg-white text-brand-green hover:bg-brand-greenSoft"
            }`}
          >
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            {t.medicine.btnMarkTaken}
          </button>

          <button
            type="button"
            onClick={() => onSetStatus(med.id, "missed")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-2xl px-6 py-4 text-xl font-bold transition-colors ${
              status === "missed"
                ? "bg-brand-red text-white shadow-sm"
                : "border-2 border-red-300 bg-white text-brand-red hover:bg-brand-redSoft"
            }`}
          >
            <XCircle className="h-6 w-6" aria-hidden="true" />
            {t.medicine.btnMarkMissed}
          </button>

          {(med.status === "taken" || med.status === "missed") && (
            <button
              type="button"
              onClick={() => onSetStatus(med.id, "pending")}
              className="inline-flex items-center justify-center gap-1.5 rounded-2xl border-2 border-slate-200 bg-white px-5 py-4 text-lg font-bold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-5 w-5" aria-hidden="true" />
              {t.medicine.btnResetPending}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
