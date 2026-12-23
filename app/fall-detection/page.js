"use client";

import { useApp } from "@/components/AppProvider";
import AuthGuard from "@/components/AuthGuard";
import FallAlert from "@/components/FallAlert";
import PatientSwitcher from "@/components/PatientSwitcher";

export default function FallDetectionPage() {
  const { t } = useApp();

  return (
    <AuthGuard>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {t.fall.title}
          </h1>
          <p className="mt-1 text-xl text-slate-600">{t.fall.subtitle}</p>
        </div>

        <PatientSwitcher />

        <FallAlert />
      </div>
    </AuthGuard>
  );
}
