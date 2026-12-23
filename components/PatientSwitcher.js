"use client";

import Link from "next/link";
import { UserPlus, Users, AlertTriangle, ShieldCheck } from "lucide-react";
import { useApp } from "@/components/AppProvider";

export default function PatientSwitcher() {
  const { lang, t, currentUser, visiblePatients, activePatientId, setActivePatientId } =
    useApp();

  const getName = (p) => (typeof p.name === "string" ? p.name : p.name[lang]);

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-blue-100 bg-brand-blueSoft/70 px-4 py-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 pr-1 text-base font-bold text-brand-blueDark">
          <Users className="h-5 w-5" aria-hidden="true" />
          {t.switcher.label}:
        </span>
        {visiblePatients.map((p) => {
          const isActive = p.id === activePatientId;
          const isAlert = p.fallStatus === "detected";
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setActivePatientId(p.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-base font-bold transition-colors ${
                isActive
                  ? isAlert
                    ? "bg-brand-red text-white shadow-sm"
                    : "bg-brand-blue text-white shadow-sm"
                  : isAlert
                    ? "border border-red-300 bg-white text-brand-red hover:bg-brand-redSoft"
                    : "border border-blue-200 bg-white text-slate-800 hover:bg-slate-50"
              }`}
            >
              {isAlert ? (
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {getName(p)} ({p.age})
              </span>
            </button>
          );
        })}
      </div>

      {currentUser?.role !== "patient" && (
        <Link
          href="/register"
          className="inline-flex items-center gap-1.5 rounded-xl bg-brand-green px-4 py-2 text-base font-bold text-white hover:bg-brand-greenDark"
        >
          <UserPlus className="h-4 w-4" aria-hidden="true" />
          {t.switcher.registerAnother}
        </Link>
      )}
    </div>
  );
}
