"use client";

import { CheckSquare, Square, Clock, Eye } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import AuthGuard from "@/components/AuthGuard";
import MedicineCard from "@/components/MedicineCard";
import PatientSwitcher from "@/components/PatientSwitcher";

export default function MedicinePage() {
  return (
    <AuthGuard>
      <MedicineContent />
    </AuthGuard>
  );
}

function MedicineContent() {
  const {
    lang,
    t,
    currentUser,
    medicines,
    setMedicineStatus,
    routine,
    toggleRoutineItem,
    lastCheckedTime,
  } = useApp();

  // Only the Patient can mark medicines or daily routine checkboxes
  const isReadOnly = currentUser?.role !== "patient";

  const completedCount = routine.filter((item) => item.done).length;
  const takenMedCount = medicines.filter((m) => m.effectiveStatus === "taken").length;

  return (
    <div className="space-y-10">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {t.medicine.title}
          </h1>
          {isReadOnly && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-blueSoft px-4 py-1 text-base font-bold text-brand-blue">
              <Eye className="h-4 w-4" aria-hidden="true" />
              {t.auth.viewOnlyBadge}
            </span>
          )}
        </div>
        <p className="mt-1 text-xl text-slate-600">{t.medicine.subtitle}</p>
        {lastCheckedTime && (
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-4 py-1 text-base font-semibold text-slate-700">
            <Clock className="h-4 w-4 text-brand-blue" aria-hidden="true" />
            {t.medicine.lastCheckedLabel}: {lastCheckedTime}
          </p>
        )}
      </div>

      <PatientSwitcher />

      {/* Read-Only Notice for Family / Doctor */}
      {isReadOnly && (
        <div className="flex items-start gap-3 rounded-2xl border-2 border-blue-200 bg-brand-blueSoft px-5 py-4 text-base font-semibold text-brand-blueDark">
          <Eye className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{t.auth.medReadOnlyNote}</span>
        </div>
      )}

      {/* Medicine Schedule: Morning / Afternoon / Night */}
      <section className="space-y-5">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {t.medicine.medSectionTitle}
          </h2>
          <p className="mt-1 text-lg text-slate-600">{t.medicine.medRuleNote}</p>
        </div>

        <div className="grid gap-5">
          {medicines.map((med) => (
            <MedicineCard
              key={med.id}
              med={med}
              lang={lang}
              t={t}
              readOnly={isReadOnly}
              onSetStatus={setMedicineStatus}
            />
          ))}
        </div>
      </section>

      {/* Daily Routine Checkboxes */}
      <section className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {t.medicine.routineSectionTitle}
            </h2>
            {!isReadOnly && (
              <p className="mt-1 text-lg text-slate-600">
                {t.medicine.routineSubtitle}
              </p>
            )}
          </div>
          <span className="rounded-full bg-brand-greenSoft px-4 py-2 text-lg font-extrabold text-brand-greenDark">
            {completedCount} / {routine.length} {t.medicine.completedLabel}
          </span>
        </div>

        <div className="mt-6 space-y-3">
          {routine.map((item) => (
            <label
              key={item.id}
              className={`flex items-center justify-between gap-4 rounded-2xl border-2 p-5 transition-colors ${
                isReadOnly ? "cursor-default" : "cursor-pointer"
              } ${
                item.done
                  ? "border-green-200 bg-brand-greenSoft"
                  : isReadOnly
                    ? "border-slate-200 bg-slate-50"
                    : "border-slate-200 bg-white hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-4">
                <input
                  type="checkbox"
                  checked={item.done}
                  disabled={isReadOnly}
                  onChange={() => {
                    if (!isReadOnly) toggleRoutineItem(item.id);
                  }}
                  className="sr-only"
                />
                {item.done ? (
                  <CheckSquare
                    className="h-8 w-8 shrink-0 text-brand-green"
                    aria-hidden="true"
                  />
                ) : (
                  <Square
                    className="h-8 w-8 shrink-0 text-slate-400"
                    aria-hidden="true"
                  />
                )}
                <div>
                  <span
                    className={`block text-2xl font-bold ${
                      item.done
                        ? "text-brand-greenDark line-through"
                        : "text-slate-900"
                    }`}
                  >
                    {item.label[lang]}
                  </span>
                  {item.id === "medicine" && (
                    <span className="text-sm font-semibold text-slate-600">
                      {t.dashboard.takenCount}: {takenMedCount} / {medicines.length}
                    </span>
                  )}
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-base font-semibold text-slate-600">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {item.time}
              </span>
            </label>
          ))}
        </div>
      </section>
    </div>
  );
}
