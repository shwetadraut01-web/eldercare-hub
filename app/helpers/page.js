"use client";

import { useState } from "react";
import {
  Search,
  Star,
  MapPin,
  CalendarCheck,
  CheckCircle2,
  Trash2,
  Users,
  Navigation,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import MaharashtraMap from "@/components/MaharashtraMap";
import { HELPER_CATEGORIES, HELPERS_DIRECTORY } from "@/data/data";

export default function HelpersPage() {
  const { lang, t, bookings, addBooking, cancelBooking } = useApp();
  const [selectedService, setSelectedService] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("10:00");
  const [bookedNotice, setBookedNotice] = useState("");
  const [selectedMapHelper, setSelectedMapHelper] = useState(HELPERS_DIRECTORY[0]);
  const [homeCityId, setHomeCityId] = useState("pune");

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

  const scrollToMap = () => {
    const el = document.getElementById("maharashtra-map");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleBook = (helper) => {
    const dateValue = selectedDate || new Date().toISOString().slice(0, 10);
    const newBooking = {
      helperName: helper.name,
      service: helper.service,
      city: helper.city,
      area: helper.area,
      lat: helper.lat,
      lng: helper.lng,
      rate: helper.rate,
      date: dateValue,
      time: selectedTime || "10:00",
    };
    addBooking(newBooking);
    setSelectedMapHelper(helper);
    setBookedNotice(
      `${t.helpers.bookedMsg} ${helper.name[lang]} — ${helper.area[lang]} (${dateValue} ${selectedTime}, ${helper.rate})`
    );
    window.setTimeout(() => setBookedNotice(""), 5500);
    scrollToMap();
  };

  const handleViewOnMap = (helper) => {
    setSelectedMapHelper(helper);
    scrollToMap();
  };

  const getCategoryLabel = (serviceId) => {
    const found = HELPER_CATEGORIES.find((c) => c.id === serviceId);
    return found ? found.label[lang] : serviceId;
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          {t.helpers.title}
        </h1>
        <p className="mt-1 text-xl text-slate-600">{t.helpers.subtitle}</p>
        <p className="mt-2 inline-block rounded-full bg-brand-greenSoft px-4 py-1 text-base font-bold text-brand-greenDark">
          {t.helpers.currencyNote}
        </p>
      </div>

      {/* Confirmation Notice */}
      {bookedNotice && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-2xl border-2 border-green-200 bg-brand-greenSoft px-5 py-4 text-lg font-bold text-brand-greenDark"
        >
          <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span>{bookedNotice}</span>
        </div>
      )}

      {/* Maharashtra, India Helper Location Map */}
      <MaharashtraMap
        selectedHelper={selectedMapHelper}
        bookings={bookings}
        homeCityId={homeCityId}
        onHomeCityChange={setHomeCityId}
        onSelectBookingHelper={(bk) => setSelectedMapHelper(bk)}
        lang={lang}
        t={t}
      />

      {/* Search + Preferred Date / Time */}
      <section className="grid gap-4 rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm md:grid-cols-12">
        <div className="relative md:col-span-6">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.helpers.searchPlaceholder}
            className="w-full rounded-2xl border-2 border-slate-200 py-3.5 pl-12 pr-4 text-lg text-slate-900 focus:border-brand-blue focus:outline-none"
          />
        </div>
        <div className="md:col-span-3">
          <label className="mb-1 block text-sm font-bold text-slate-600">
            {t.helpers.dateLabel}
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full rounded-2xl border-2 border-slate-200 px-4 py-2.5 text-lg text-slate-900 focus:border-brand-blue focus:outline-none"
          />
        </div>
        <div className="md:col-span-3">
          <label className="mb-1 block text-sm font-bold text-slate-600">
            {t.helpers.timeLabel}
          </label>
          <input
            type="time"
            value={selectedTime}
            onChange={(e) => setSelectedTime(e.target.value)}
            className="w-full rounded-2xl border-2 border-slate-200 px-4 py-2.5 text-lg text-slate-900 focus:border-brand-blue focus:outline-none"
          />
        </div>
      </section>

      {/* Service Filter Pills */}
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

      {/* Helpers Grid */}
      {filteredHelpers.length === 0 ? (
        <div className="rounded-3xl border-2 border-slate-200 bg-white p-10 text-center text-xl text-slate-500">
          {t.helpers.noResults}
        </div>
      ) : (
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredHelpers.map((helper) => (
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
                <p className="mt-3 text-2xl font-extrabold text-brand-greenDark">
                  {helper.rate}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleBook(helper)}
                  className="w-full rounded-2xl bg-brand-blue px-6 py-3.5 text-xl font-bold text-white transition-colors hover:bg-brand-blueDark"
                >
                  {t.helpers.bookBtn}
                </button>
                <button
                  type="button"
                  onClick={() => handleViewOnMap(helper)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-5 py-2.5 text-base font-bold text-slate-700 hover:bg-slate-50"
                >
                  <Navigation className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                  {t.helpers.viewMapBtn}
                </button>
              </div>
            </div>
          ))}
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
                    <strong className="text-brand-greenDark">{bk.rate}</strong>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {typeof bk.lat === "number" && typeof bk.lng === "number" && (
                    <button
                      type="button"
                      onClick={() => handleViewOnMap(bk)}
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
    </div>
  );
}
