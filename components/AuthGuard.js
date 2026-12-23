"use client";

import Link from "next/link";
import { Lock, UserPlus, LogIn } from "lucide-react";
import { useApp } from "@/components/AppProvider";

export default function AuthGuard({ children }) {
  const { hydrated, currentUser, visiblePatients, t } = useApp();

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border-2 border-slate-200 bg-white p-10 text-center text-xl font-semibold text-slate-500">
        Loading...
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border-2 border-blue-100 bg-white p-8 text-center shadow-sm sm:p-12">
        <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-blueSoft text-brand-blue">
          <Lock className="h-8 w-8" aria-hidden="true" />
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900">
          {t.auth.guardTitle}
        </h1>
        <p className="mt-3 text-xl text-slate-600">{t.auth.guardDesc}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-blue px-7 py-4 text-xl font-bold text-white hover:bg-brand-blueDark"
          >
            <LogIn className="h-5 w-5" aria-hidden="true" />
            {t.auth.guardLoginBtn}
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-green px-7 py-4 text-xl font-bold text-white hover:bg-brand-greenDark"
          >
            <UserPlus className="h-5 w-5" aria-hidden="true" />
            {t.auth.guardRegisterBtn}
          </Link>
        </div>
      </div>
    );
  }

  if (visiblePatients.length === 0) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border-2 border-slate-200 bg-white p-10 text-center">
        <p className="text-xl font-bold text-slate-700">
          {t.auth.noAssignedPatients}
        </p>
        <Link
          href="/register"
          className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-brand-green px-6 py-3.5 text-xl font-bold text-white hover:bg-brand-greenDark"
        >
          <UserPlus className="h-5 w-5" aria-hidden="true" />
          {t.auth.guardRegisterBtn}
        </Link>
      </div>
    );
  }

  return children;
}
