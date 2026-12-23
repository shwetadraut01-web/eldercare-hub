"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Search,
  Star,
  MapPin,
  CalendarCheck,
  CheckCircle2,
  Trash2,
  Users,
  Navigation,
  Map,
  X,
  AlertCircle,
  Stethoscope,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import AuthGuard from "@/components/AuthGuard";
import MaharashtraMap from "@/components/MaharashtraMap";
import { HELPER_CATEGORIES, HELPERS_DIRECTORY } from "@/data/data";
import {
  getTodayDateString,
  validateFutureDateTime,
} from "@/data/validation";

export default function HelpersPage() {
  return (
    <AuthGuard>
      <DoctorBlockWrapper />
    </AuthGuard>
  );
}

function DoctorBlockWrapper() {
  const { currentUser, t } = useApp();

  if (currentUser?.role === "doctor") {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border-2 border-blue-200 bg-white p-8 text-center shadow-sm sm:p-12">
        <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-blueSoft text-brand-blue">
          <Stethoscope className="h-8 w-8" aria-hidden="true" />
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900">
          {t.auth.helpersDoctorBlockedTitle}
        </h1>
        <p className="mt-3 text-xl text-slate-600">
          {t.auth.helpersDoctorBlockedDesc}
        </p>
        <Link
          href="/dashboard"
          className="mt-8 inline-flex items-center justify-center rounded-2xl bg-brand-blue px-7 py-4 text-xl font-bold text-white hover:bg-brand-blueDark"
        >
          {t.auth.backToClinicalBtn}
        </Link>
      </div>
    );
  }

  return <HelpersContent />;
}

function HelpersContent() {
  const { lang, t, bookings, addBooking, cancelBooking } = useApp();
  const [selectedService, setSelectedService] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [todayStr, setTodayStr] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("10:00");
  const [durationHours, setDurationHours] = useState(2);
  const [validationError, setValidationError] = useState("");
  const [bookedNotice, setBookedNotice] = useState("");
  const [pendingBookingHelper, setPendingBookingHelper] = useState(null);

  // Map stays CLOSED by default — user opens it only when needed
  const [mapOpen, setMapOpen] = useState(false);
  const [selectedMapHelper, setSelectedMapHelper] = useState(null);
  const [homeCityId, setHomeCityId] = useState("pune");

  useEffect(() => {
    const today = getTodayDateString();
    setTodayStr(today);
    setSelectedDate(today);
    // Default time to next full hour so today's booking starts valid
    const now = new Date();
    const nextHour = Math.min(23, now.getHours() + 1);
    setSelectedTime(`${String(nextHour).padStart(2, "0")}:00`);
  }, []);

  const filteredHelpers = HELPERS_DIRECTORY.filter((helper) => {
    const matchesCategory =
      selectedService === "all" || helper.service === selectedService;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      helper.name.en.toLowerCase().includes(q) ||
      helper.name.ja.toLowerCase().includes(q) ||
      helper.area.en.toLowerCase().includes(q) ||
      helper.area.ja.toLowerCase().includes(q) ||
      helper.city.toLowerCase().includes(q) ||
      helper.service.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const clearFilters = () => {
    setSelectedService("all");
    setSearchQuery("");
  };

  const scrollToMap = () => {
    window.setTimeout(() => {
      const el = document.getElementById("maharashtra-map");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const openMapForHelper = (helper) => {
    setSelectedMapHelper(helper);
    setMapOpen(true);
    scrollToMap();
  };

  const handleRequestBooking = (helper) => {
    setValidationError("");

    const check = validateFutureDateTime(selectedDate, selectedTime);
    if (!check.valid) {
      setValidationError(t.helpers.errors[check.code]);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const isDuplicate = bookings.some(
      (bk) =>
        bk.helperName.en === helper.name.en &&
        bk.date === selectedDate &&
        bk.time === selectedTime
    );
    if (isDuplicate) {
      setValidationError(t.helpers.errors.duplicateBooking);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setPendingBookingHelper(helper);
  };

  const handleConfirmBooking = () => {
    if (!pendingBookingHelper) return;
    const helper = pendingBookingHelper;
    const totalInr = helper.rateValue * durationHours;

    addBooking({
      helperName: helper.name,
      service: helper.service,
      city: helper.city,
      area: helper.area,
      lat: helper.lat,
      lng: helper.lng,
      rate: helper.rate,
      hours: durationHours,
      totalInr,
      date: selectedDate,
      time: selectedTime,
    });

    setSelectedMapHelper(helper);
    setPendingBookingHelper(null);
    setBookedNotice(
      `${t.helpers.bookedMsg} ${helper.name[lang]} — ${helper.area[lang]} (${selectedDate} ${selectedTime}, ${durationHours} ${
        durationHours === 1 ? t.helpers.hourUnit : t.helpers.hoursUnit
      }, ₹${totalInr.toLocaleString("en-IN")})`
    );
    window.setTimeout(() => setBookedNotice(""), 6000);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getCategoryLabel = (serviceId) => {
    const found = HELPER_CATEGORIES.find((c) => c.id === serviceId);
    return found ? found.label[lang] : serviceId;
  };

  return (
    <div className="space-y-8">
      {/* Header + Optional Map Toggle */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {t.helpers.title}
          </h1>
          <p className="mt-1 text-xl text-slate-600">{t.helpers.subtitle}</p>
          <p className="mt-2 inline-block rounded-full bg-brand-greenSoft px-4 py-1 text-base font-bold text-brand-greenDark">
            {t.helpers.currencyNote}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setMapOpen((prev) => !prev)}
          className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl px-6 py-4 text-xl font-bold shadow-sm transition-colors ${
            mapOpen
              ? "border-2 border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
              : "bg-brand-blue text-white hover:bg-brand-blueDark"
          }`}
        >
          {mapOpen ? (
            <>
              <X className="h-5 w-5" aria-hidden="true" />
              {t.helpers.hideMapBtn}
            </>
          ) : (
            <>
              <Map className="h-5 w-5" aria-hidden="true" />
              {t.helpers.openMapBtn}
            </>
          )}
        </button>
      </div>

      {/* Validation Error Banner */}
      {validationError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border-2 border-brand-red bg-brand-redSoft px-5 py-4 text-lg font-bold text-brand-red"
        >
          <AlertCircle className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
          <span className="flex-1">{validationError}</span>
          <button
            type="button"
            onClick={() => setValidationError("")}
            aria-label="Dismiss error"
            className="rounded-lg p-1 hover:bg-red-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* Confirmation Notice */}
      {bookedNotice && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-green-200 bg-brand-greenSoft px-5 py-4 text-lg font-bold text-brand-greenDark"
        >
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
            <span>{bookedNotice}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setMapOpen(true);
              scrollToMap();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-base font-bold text-brand-blue shadow-sm hover:bg-brand-blueSoft"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {t.helpers.openMapBtn}
          </button>
        </div>
      )}

      {/* Collapsible Maharashtra Map (ONLY rendered when user opens it) */}
      {mapOpen && (
        <MaharashtraMap
          selectedHelper={selectedMapHelper}
          bookings={bookings}
          homeCityId={homeCityId}
          onHomeCityChange={setHomeCityId}
          onSelectBookingHelper={(bk) => setSelectedMapHelper(bk)}
          lang={lang}
          t={t}
        />
      )}

      {/* Search + Validated Date / Time / Duration */}
      <section className="grid gap-4 rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm md:grid-cols-12">
        <div className="md:col-span-4">
          <label
            htmlFor="helper-search"
            className="mb-1 block text-sm font-bold text-slate-600"
          >
            {t.helpers.searchPlaceholder}
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="helper-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.helpers.searchPlaceholder}
              className="w-full rounded-2xl border-2 border-slate-200 py-3 pl-11 pr-4 text-lg text-slate-900 focus:border-brand-blue focus:outline-none"
            />
          </div>
        </div>
        <div className="md:col-span-3">
          <label
            htmlFor="booking-date"
            className="mb-1 block text-sm font-bold text-slate-600"
          >
            {t.helpers.dateLabel}
          </label>
          <input
            id="booking-date"
            type="date"
            min={todayStr}
            value={selectedDate}
            onChange={(e) => {
              setSelectedDate(e.target.value);
              setValidationError("");
            }}
            className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg text-slate-900 focus:border-brand-blue focus:outline-none"
          />
        </div>
        <div className="md:col-span-3">
          <label
            htmlFor="booking-time"
            className="mb-1 block text-sm font-bold text-slate-600"
          >
            {t.helpers.timeLabel}
          </label>
          <input
            id="booking-time"
            type="time"
            value={selectedTime}
            onChange={(e) => {
              setSelectedTime(e.target.value);
              setValidationError("");
            }}
            className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg text-slate-900 focus:border-brand-blue focus:outline-none"
          />
        </div>
        <div className="md:col-span-2">
          <label
            htmlFor="booking-duration"
            className="mb-1 block text-sm font-bold text-slate-600"
          >
            {t.helpers.durationLabel}
          </label>
          <select
            id="booking-duration"
            value={durationHours}
            onChange={(e) => setDurationHours(Number(e.target.value))}
            className="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 text-lg font-semibold text-slate-900 focus:border-brand-blue focus:outline-none"
          >
            {[1, 2, 3, 4].map((hr) => (
              <option key={hr} value={hr}>
                {hr} {hr === 1 ? t.helpers.hourUnit : t.helpers.hoursUnit}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Service Filter Pills + Count */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {HELPER_CATEGORIES.map((cat) => {
            const active = selectedService === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedService(cat.id)}
                className={`rounded-2xl px-5 py-2.5 text-lg font-bold transition-colors ${
                  active
                    ? "bg-brand-blue text-white shadow-sm"
                    : "border-2 border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {cat.label[lang]}
              </button>
            );
          })}
        </div>

        <p className="text-base font-bold text-slate-600">
          {t.helpers.showingCount} {filteredHelpers.length} {t.helpers.ofCount}{" "}
          {HELPERS_DIRECTORY.length} {t.helpers.helpersLabel}
        </p>
      </div>

      {/* Helpers Grid */}
      {filteredHelpers.length === 0 ? (
        <div className="space-y-4 rounded-3xl border-2 border-slate-200 bg-white p-10 text-center">
          <p className="text-xl font-semibold text-slate-600">
            {t.helpers.noResults}
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="rounded-2xl bg-brand-blue px-6 py-3 text-lg font-bold text-white hover:bg-brand-blueDark"
          >
            {t.helpers.clearFiltersBtn}
          </button>
        </div>
      ) : (
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredHelpers.map((helper) => {
            const estimatedTotal = helper.rateValue * durationHours;
            return (
              <div
                key={helper.id}
                className="flex flex-col justify-between rounded-2xl border-2 border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blueSoft text-brand-blue">
                      <Users className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-greenSoft px-3 py-1 text-base font-bold text-brand-greenDark">
                      <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                      {helper.rating}
                    </span>
                  </div>
                  <h2 className="mt-4 text-2xl font-extrabold text-slate-900">
                    {helper.name[lang]}
                  </h2>
                  <p className="mt-1 text-lg font-semibold text-brand-blue">
                    {getCategoryLabel(helper.service)}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-base text-slate-600">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {helper.area[lang]}
                      {helper.experience && ` · ${helper.experience[lang]}`}
                    </span>
                  </p>
                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <p className="text-2xl font-extrabold text-brand-greenDark">
                      {helper.rate}
                    </p>
                    <p className="text-sm font-bold text-slate-500">
                      {durationHours}{" "}
                      {durationHours === 1 ? t.helpers.hourUnit : t.helpers.hoursUnit}
                      : ₹{estimatedTotal.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleRequestBooking(helper)}
                    className="w-full rounded-2xl bg-brand-blue px-6 py-3.5 text-xl font-bold text-white transition-colors hover:bg-brand-blueDark"
                  >
                    {t.helpers.bookBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => openMapForHelper(helper)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-5 py-2.5 text-base font-bold text-slate-700 hover:bg-slate-50"
                  >
                    <Navigation
                      className="h-4 w-4 text-brand-blue"
                      aria-hidden="true"
                    />
                    {t.helpers.viewMapBtn}
                  </button>
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* My Bookings */}
      <section className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-greenSoft text-brand-green">
            <CalendarCheck className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {t.helpers.myBookingsTitle}
          </h2>
        </div>

        {bookings.length === 0 ? (
          <p className="text-lg text-slate-500">{t.helpers.noBookings}</p>
        ) : (
          <div className="space-y-3">
            {bookings.map((bk) => (
              <div
                key={bk.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-green-100 bg-brand-greenSoft/60 p-5"
              >
                <div>
                  <p className="text-xl font-extrabold text-slate-900">
                    {bk.helperName[lang]} — {getCategoryLabel(bk.service)}
                  </p>
                  <p className="mt-1 text-base font-medium text-slate-700">
                    {bk.date} · {bk.time} · {bk.area[lang]} ·{" "}
                    {bk.hours ? `${bk.hours} ${bk.hours === 1 ? t.helpers.hourUnit : t.helpers.hoursUnit} · ` : ""}
                    <strong className="text-brand-greenDark">
                      {bk.totalInr
                        ? `₹${Number(bk.totalInr).toLocaleString("en-IN")}`
                        : bk.rate}
                    </strong>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {typeof bk.lat === "number" && typeof bk.lng === "number" && (
                    <button
                      type="button"
                      onClick={() => openMapForHelper(bk)}
                      className="inline-flex items-center gap-2 rounded-xl border-2 border-brand-blue bg-white px-4 py-2.5 text-base font-bold text-brand-blue hover:bg-brand-blueSoft"
                    >
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      {t.helpers.trackBtn}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => cancelBooking(bk.id)}
                    className="inline-flex items-center gap-2 rounded-xl border-2 border-red-200 bg-white px-4 py-2.5 text-base font-bold text-brand-red hover:bg-brand-redSoft"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    {t.helpers.cancelBtn}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Calm Confirmation Modal before finalizing booking */}
      {pendingBookingHelper && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-booking-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
        >
          <div className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl">
            <h3
              id="confirm-booking-title"
              className="text-2xl font-extrabold text-slate-900"
            >
              {t.helpers.confirmBookingTitle}
            </h3>

            <div className="mt-5 space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-lg text-slate-800">
              <p className="text-xl font-extrabold text-slate-900">
                {pendingBookingHelper.name[lang]}
              </p>
              <p>
                <strong>{getCategoryLabel(pendingBookingHelper.service)}</strong>{" "}
                · {pendingBookingHelper.area[lang]}
              </p>
              <p>
                <strong>{t.helpers.dateLabel}:</strong> {selectedDate}
              </p>
              <p>
                <strong>{t.helpers.timeLabel}:</strong> {selectedTime}
              </p>
              <p>
                <strong>{t.helpers.durationLabel}:</strong> {durationHours}{" "}
                {durationHours === 1 ? t.helpers.hourUnit : t.helpers.hoursUnit}{" "}
                ({pendingBookingHelper.rate})
              </p>
              <p className="pt-2 text-2xl font-black text-brand-greenDark">
                {t.helpers.totalLabel}: ₹
                {(
                  pendingBookingHelper.rateValue * durationHours
                ).toLocaleString("en-IN")}
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleConfirmBooking}
                className="flex-1 rounded-2xl bg-brand-green px-6 py-4 text-xl font-bold text-white hover:bg-brand-greenDark"
              >
                {t.helpers.confirmBookingBtn}
              </button>
              <button
                type="button"
                onClick={() => setPendingBookingHelper(null)}
                className="rounded-2xl border-2 border-slate-300 px-6 py-4 text-xl font-bold text-slate-800 hover:bg-slate-50"
              >
                {t.helpers.cancelDialogBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
