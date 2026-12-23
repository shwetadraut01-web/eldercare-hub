"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  LogIn,
  User,
  Users,
  Stethoscope,
  AlertCircle,
  UserPlus,
  Info,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { DEMO_ACCOUNT_SEEDS, DEMO_PASSWORD_PLAIN } from "@/data/auth";

export default function LoginPage() {
  const router = useRouter();
  const { t, login, currentUser, logout } = useApp();

  const [role, setRole] = useState("family"); // "patient" | "family" | "doctor"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);
    const res = await login({ email, password, role });
    setSubmitting(false);
    if (!res.ok) {
      setErrorMsg(t.auth[res.errorCode] || t.auth.invalidCredentials);
      return;
    }
    router.push("/dashboard");
  };

  const handleDemoClick = async (demo) => {
    setErrorMsg("");
    setRole(demo.role);
    setEmail(demo.email);
    setPassword(DEMO_PASSWORD_PLAIN);
    const res = await login({
      email: demo.email,
      password: DEMO_PASSWORD_PLAIN,
      role: demo.role,
    });
    if (res.ok) {
      router.push("/dashboard");
    } else {
      setErrorMsg(t.auth[res.errorCode] || t.auth.invalidCredentials);
    }
  };

  const roleTabs = [
    { id: "patient", label: t.auth.roles.patient, Icon: User },
    { id: "family", label: t.auth.roles.family, Icon: Users },
    { id: "doctor", label: t.auth.roles.doctor, Icon: Stethoscope },
  ];

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          {t.auth.title}
        </h1>
        <p className="mt-2 text-xl text-slate-600">{t.auth.subtitle}</p>
      </div>

      {currentUser && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-green-200 bg-brand-greenSoft px-5 py-4">
          <p className="text-lg font-bold text-brand-greenDark">
            {t.auth.signedInAs} {currentUser.name} ({t.auth.roles[currentUser.role]})
          </p>
          <div className="flex gap-2">
            <Link
              href="/dashboard"
              className="rounded-xl bg-brand-blue px-4 py-2 text-base font-bold text-white hover:bg-brand-blueDark"
            >
              {t.nav.dashboard}
            </Link>
            <button
              type="button"
              onClick={logout}
              className="rounded-xl border-2 border-red-200 bg-white px-4 py-2 text-base font-bold text-brand-red hover:bg-brand-redSoft"
            >
              {t.nav.logout}
            </button>
          </div>
        </div>
      )}

      {/* Login Card */}
      <form
        noValidate
        onSubmit={handleSubmit}
        className="space-y-6 rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        {/* Role Tabs */}
        <div>
          <p className="mb-2 text-base font-bold text-slate-700">
            {t.auth.roleLabel}
          </p>
          <div className="grid grid-cols-3 gap-2">
            {roleTabs.map(({ id, label, Icon }) => {
              const active = role === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setRole(id);
                    setErrorMsg("");
                  }}
                  className={`flex flex-col items-center justify-center gap-1 rounded-2xl border-2 px-3 py-3 text-base font-bold transition-colors sm:flex-row sm:gap-2 ${
                    active
                      ? "border-brand-blue bg-brand-blue text-white shadow-sm"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-2xl border-2 border-brand-red bg-brand-redSoft px-4 py-3 text-base font-bold text-brand-red"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div>
          <label
            htmlFor="login-email"
            className="mb-1 block text-base font-bold text-slate-700"
          >
            {t.auth.emailLabel}
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errorMsg) setErrorMsg("");
            }}
            placeholder={t.auth.emailPlaceholder}
            className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3.5 text-lg focus:border-brand-blue focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="mb-1 block text-base font-bold text-slate-700"
          >
            {t.auth.passwordLabel}
          </label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errorMsg) setErrorMsg("");
            }}
            placeholder={t.auth.passwordPlaceholder}
            className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3.5 text-lg focus:border-brand-blue focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-blue px-6 py-4 text-xl font-bold text-white shadow-sm hover:bg-brand-blueDark disabled:opacity-60"
        >
          <LogIn className="h-5 w-5" aria-hidden="true" />
          {t.auth.submitBtn}
        </button>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-base">
          <span className="text-slate-600">{t.auth.noAccountText}</span>
          <Link
            href="/register"
            className="inline-flex items-center gap-1.5 font-bold text-brand-green hover:underline"
          >
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            {t.auth.registerLink}
          </Link>
        </div>
      </form>

      {/* Quick Demo Accounts */}
      <section className="rounded-3xl border-2 border-blue-100 bg-brand-blueSoft/60 p-6">
        <h2 className="text-xl font-extrabold text-slate-900">
          {t.auth.demoTitle}
        </h2>
        <p className="mt-1 text-base text-slate-600">{t.auth.demoSubtitle}</p>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {DEMO_ACCOUNT_SEEDS.map((demo) => (
            <button
              key={demo.email}
              type="button"
              onClick={() => handleDemoClick(demo)}
              className="flex items-center justify-between gap-2 rounded-2xl border border-blue-200 bg-white px-4 py-3 text-left transition-colors hover:border-brand-blue hover:bg-blue-50"
            >
              <div className="min-w-0">
                <p className="truncate text-base font-bold text-slate-900">
                  {demo.name}
                </p>
                <p className="truncate text-sm text-slate-600">{demo.email}</p>
              </div>
              <span className="shrink-0 rounded-lg bg-brand-blueSoft px-2.5 py-1 text-xs font-extrabold text-brand-blue">
                {t.auth.roles[demo.role]}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Transparent Storage Note */}
      <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-600">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
        <p>{t.auth.storageNotice}</p>
      </div>
    </div>
  );
}
