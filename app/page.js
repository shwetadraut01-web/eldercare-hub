"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  PlayCircle,
  ShieldCheck,
  Clock,
  X,
  CheckCircle2,
  MapPin,
  ArrowRight,
  Users,
  MessageSquareHeart,
  Pill,
  PhoneCall,
  UserPlus,
  LogIn,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { ELDERLY_PROFILE, PROJECT_LINKS } from "@/data/data";

const CARD_ICONS = [
  Activity,
  AlertTriangle,
  PhoneCall,
  Pill,
  Users,
  MessageSquareHeart,
];

export default function HomePage() {
  const { lang, t, currentUser, patientProfile, fallStatus } = useApp();
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const shownProfile = currentUser ? patientProfile : ELDERLY_PROFILE;
  const shownFallStatus = currentUser ? fallStatus : "safe";
  const displayName =
    typeof shownProfile.name === "string"
      ? shownProfile.name
      : shownProfile.name[lang];
  const displayLocation =
    typeof shownProfile.location === "string"
      ? shownProfile.location
      : shownProfile.location[lang];

  const handleWatchVideo = () => {
    if (PROJECT_LINKS.videoUrl && PROJECT_LINKS.videoUrl.trim().length > 0) {
      window.open(PROJECT_LINKS.videoUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setVideoModalOpen(true);
  };

  return (
    <div className="space-y-14">
      {/* Hero Section */}
      <section className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-brand-greenSoft px-4 py-2 text-base font-bold text-brand-greenDark">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            <span>{t.home.badge}</span>
          </div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            {t.home.title}
          </h1>

          <p className="max-w-2xl text-xl leading-relaxed text-slate-600">
            {t.home.subtitle}
          </p>

          {/* Primary Action Buttons (20px+ text) */}
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
            {!currentUser && (
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-brand-blue px-5 py-4 text-xl font-bold text-white shadow-sm transition-colors hover:bg-brand-blueDark"
              >
                <LogIn className="h-5 w-5 shrink-0" aria-hidden="true" />
                {t.nav.login}
              </Link>
            )}

            {(!currentUser || currentUser.role !== "patient") && (
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-brand-green px-5 py-4 text-xl font-bold text-white shadow-sm transition-colors hover:bg-brand-greenDark"
              >
                <UserPlus className="h-5 w-5 shrink-0" aria-hidden="true" />
                {t.home.btnRegister}
              </Link>
            )}

            {currentUser && (
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-brand-blue px-5 py-4 text-xl font-bold text-white shadow-sm transition-colors hover:bg-brand-blueDark"
              >
                <Activity className="h-5 w-5 shrink-0" aria-hidden="true" />
                {t.home.btnDashboard}
              </Link>
            )}

            <Link
              href="/fall-detection"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-brand-red px-5 py-4 text-xl font-bold text-white shadow-sm transition-colors hover:bg-brand-redDark"
            >
              <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
              {t.home.btnSimulateFall}
            </Link>

            <button
              type="button"
              onClick={handleWatchVideo}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl border-2 border-brand-blue bg-white px-5 py-4 text-xl font-bold text-brand-blue transition-colors hover:bg-brand-blueSoft"
            >
              <PlayCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              {t.home.btnWatchVideo}
            </button>
          </div>
        </div>

        {/* Clean Elderly Safety Preview Card */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border-2 border-blue-100 bg-white p-6 shadow-md">
            <div className="overflow-hidden rounded-2xl border border-slate-100">
              {shownProfile.avatar ? (
                <img
                  src={shownProfile.avatar}
                  alt={displayName}
                  className="h-64 w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-64 w-full items-center justify-center bg-brand-blueSoft text-7xl font-black text-brand-blue">
                  {displayName.slice(0, 1).toUpperCase()}
                </div>
              )}
            </div>
            <div className="mt-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-xl font-bold text-slate-900">
                  {displayName}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-base font-medium text-slate-600">
                  <MapPin className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                  {displayLocation} · {shownProfile.age} {t.dashboard.years}
                </p>
              </div>
              <span
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-base font-extrabold text-white ${
                  shownFallStatus === "detected" ? "bg-brand-red" : "bg-brand-green"
                }`}
              >
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                {shownFallStatus === "detected"
                  ? t.dashboard.fallDetected
                  : t.dashboard.safe}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Stats Section */}
      <section className="grid gap-5 md:grid-cols-3">
        {t.home.stats.map((stat, idx) => {
          const isGreen = idx === 2;
          return (
            <div
              key={stat.label}
              className={`rounded-3xl border-2 p-7 text-center shadow-sm ${
                isGreen
                  ? "border-green-200 bg-brand-greenSoft"
                  : "border-blue-100 bg-brand-blueSoft"
              }`}
            >
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
                <Clock
                  className={`h-6 w-6 ${
                    isGreen ? "text-brand-green" : "text-brand-blue"
                  }`}
                  aria-hidden="true"
                />
              </div>
              <p
                className={`text-4xl font-black tracking-tight sm:text-5xl ${
                  isGreen ? "text-brand-greenDark" : "text-brand-blue"
                }`}
              >
                {stat.value}
              </p>
              <p className="mt-2 text-xl font-bold text-slate-800">
                {stat.label}
              </p>
            </div>
          );
        })}
      </section>

      {/* Global Ageing Communities Section */}
      <section className="rounded-3xl border-2 border-blue-100 bg-white p-8 shadow-sm sm:p-10">
        <div className="grid items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="rounded-3xl bg-brand-blueSoft p-8 text-center">
              <p className="text-5xl font-black tracking-tight text-brand-blue sm:text-6xl">
                {t.home.globalStat}
              </p>
              <p className="mt-3 text-lg font-bold text-slate-800">
                {t.home.globalStatLabel}
              </p>
            </div>
          </div>
          <div className="space-y-4 md:col-span-8">
            <h2 className="text-3xl font-extrabold text-slate-900">
              {t.home.globalTitle}
            </h2>
            <p className="text-xl leading-relaxed text-slate-600">
              {t.home.globalDesc}
            </p>
          </div>
        </div>
      </section>

      {/* Platform Features Section */}
      <section className="space-y-6">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900">
            {t.home.featuresTitle}
          </h2>
          <p className="mt-2 text-xl text-slate-600">
            {t.home.featuresSubtitle}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.home.featureCards.map((card, idx) => {
            const Icon = CARD_ICONS[idx] || ShieldCheck;
            const isBlue = card.tone === "blue";
            return (
              <Link
                key={card.href}
                href={card.href}
                className="group flex flex-col justify-between rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-brand-blue"
              >
                <div>
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      isBlue
                        ? "bg-brand-blueSoft text-brand-blue"
                        : "bg-brand-greenSoft text-brand-green"
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold text-slate-900">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-base text-slate-600">{card.desc}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-base font-bold text-brand-blue group-hover:underline">
                  {t.home.openFeature}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Clean Info Modal for Demo Video */}
      {videoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
        >
          <div className="w-full max-w-2xl rounded-3xl bg-white p-7 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-2xl font-extrabold text-slate-900">
                {t.home.videoModalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label={t.home.close}
                className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="mt-4 space-y-5">
              <p className="text-lg text-slate-600">{t.home.videoModalDesc}</p>
              <p className="rounded-2xl bg-brand-blueSoft p-4 text-base font-medium text-brand-blueDark">
                {t.home.videoNotLinked}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {t.fall.steps.map((step) => (
                  <div
                    key={step.num}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <span className="text-base font-bold text-brand-blue">
                      {step.num}. {step.title}
                    </span>
                    <p className="mt-1 text-base text-slate-600">{step.desc}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/fall-detection"
                  onClick={() => setVideoModalOpen(false)}
                  className="rounded-2xl bg-brand-red px-6 py-3.5 text-xl font-bold text-white hover:bg-brand-redDark"
                >
                  {t.home.btnSimulateFall}
                </Link>
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(false)}
                  className="rounded-2xl border-2 border-slate-300 px-6 py-3.5 text-xl font-bold text-slate-800 hover:bg-slate-50"
                >
                  {t.home.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
