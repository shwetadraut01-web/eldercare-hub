"use client";

import { useState } from "react";
import { MapPin, Navigation, ExternalLink, Maximize2, Crosshair } from "lucide-react";
import { MAHARASHTRA_HOME_CITIES } from "@/data/data";

// Haversine formula to compute straight-line distance (km) between two GPS points
function calculateDistanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

function formatEta(distanceKm, lang) {
  if (distanceKm <= 15) {
    const mins = Math.max(15, Math.round((distanceKm / 25) * 60));
    return lang === "ja" ? `約 ${mins} 分` : `~${mins} mins`;
  }
  const hours = distanceKm / 55;
  if (hours < 1) {
    const mins = Math.round(hours * 60);
    return lang === "ja" ? `約 ${mins} 分` : `~${mins} mins`;
  }
  const roundedHours = hours.toFixed(1);
  return lang === "ja" ? `約 ${roundedHours} 時間` : `~${roundedHours} hrs`;
}

// Maharashtra, India bounding box
const MAHARASHTRA_BBOX = {
  left: 72.55,
  bottom: 15.6,
  right: 80.9,
  top: 22.1,
};

export default function MaharashtraMap({
  selectedHelper,
  bookings,
  homeCityId,
  onHomeCityChange,
  onSelectBookingHelper,
  lang,
  t,
}) {
  const [zoomMode, setZoomMode] = useState("maharashtra"); // "maharashtra" | "helper"

  const homeCity =
    MAHARASHTRA_HOME_CITIES.find((c) => c.id === homeCityId) ||
    MAHARASHTRA_HOME_CITIES[0];

  const activeHelper = selectedHelper || bookings[0] || null;
  const activeLat = activeHelper ? activeHelper.lat : homeCity.lat;
  const activeLng = activeHelper ? activeHelper.lng : homeCity.lng;

  const isZoomed = zoomMode === "helper" && activeHelper;

  const bbox = isZoomed
    ? `${(activeLng - 0.35).toFixed(4)},${(activeLat - 0.25).toFixed(4)},${(activeLng + 0.35).toFixed(4)},${(activeLat + 0.25).toFixed(4)}`
    : `${MAHARASHTRA_BBOX.left},${MAHARASHTRA_BBOX.bottom},${MAHARASHTRA_BBOX.right},${MAHARASHTRA_BBOX.top}`;

  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${activeLat},${activeLng}`;

  const distanceKm = activeHelper
    ? calculateDistanceKm(activeHelper.lat, activeHelper.lng, homeCity.lat, homeCity.lng)
    : null;

  const directionsUrl = activeHelper
    ? `https://www.google.com/maps/dir/?api=1&origin=${activeHelper.lat},${activeHelper.lng}&destination=${homeCity.lat},${homeCity.lng}`
    : `https://www.google.com/maps/search/?api=1&query=Maharashtra,India`;

  return (
    <section
      id="maharashtra-map"
      className="rounded-3xl border-2 border-blue-100 bg-white p-6 shadow-sm sm:p-8"
    >
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex items-start gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-blueSoft text-brand-blue">
            <MapPin className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {t.helpers.mapTitle}
            </h2>
            <p className="text-base text-slate-600">{t.helpers.mapSubtitle}</p>
          </div>
        </div>

        {/* Your Home City Selector */}
        <div className="flex flex-wrap items-center gap-2">
          <label
            htmlFor="home-city-select"
            className="text-base font-bold text-slate-700"
          >
            {t.helpers.homeCityLabel}:
          </label>
          <select
            id="home-city-select"
            value={homeCityId}
            onChange={(e) => onHomeCityChange(e.target.value)}
            className="rounded-xl border-2 border-slate-200 bg-white px-4 py-2 text-base font-semibold text-slate-900 focus:border-brand-blue focus:outline-none"
          >
            {MAHARASHTRA_HOME_CITIES.map((city) => (
              <option key={city.id} value={city.id}>
                {city.name[lang]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Map View Controls */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setZoomMode("maharashtra")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-base font-bold transition-colors ${
            zoomMode === "maharashtra"
              ? "bg-brand-blue text-white"
              : "border-2 border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
          {t.helpers.btnFullMap}
        </button>

        <button
          type="button"
          disabled={!activeHelper}
          onClick={() => setZoomMode("helper")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-base font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
            zoomMode === "helper" && activeHelper
              ? "bg-brand-green text-white"
              : "border-2 border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          <Crosshair className="h-4 w-4" aria-hidden="true" />
          {t.helpers.btnZoomHelper}
        </button>

        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto inline-flex items-center gap-2 rounded-xl border-2 border-brand-blue bg-brand-blueSoft px-4 py-2 text-base font-bold text-brand-blue hover:bg-blue-100"
        >
          <Navigation className="h-4 w-4" aria-hidden="true" />
          {t.helpers.btnDirections}
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {/* Selected Helper Route Summary */}
      {activeHelper ? (
        <div className="mt-5 grid gap-4 rounded-2xl border-2 border-green-200 bg-brand-greenSoft p-5 sm:grid-cols-3">
          <div>
            <p className="text-sm font-bold text-slate-600">
              {t.helpers.comingFromLabel}
            </p>
            <p className="mt-0.5 text-xl font-extrabold text-slate-900">
              {activeHelper.name ? activeHelper.name[lang] : activeHelper.helperName[lang]}
            </p>
            <p className="text-base font-semibold text-brand-greenDark">
              {activeHelper.area[lang]}
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-600">
              {t.helpers.destinationLabel}
            </p>
            <p className="mt-0.5 text-xl font-extrabold text-slate-900">
              {homeCity.name[lang]}
            </p>
            <p className="text-base text-slate-700">
              {activeHelper.rate}
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-600">
              {t.helpers.distanceLabel}
            </p>
            <p className="mt-0.5 text-2xl font-black text-brand-blue">
              {distanceKm === 0
                ? t.helpers.sameCity
                : `${distanceKm} km`}
            </p>
            <p className="text-base font-semibold text-slate-700">
              {distanceKm === 0
                ? formatEta(8, lang)
                : formatEta(distanceKm, lang)}
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-base font-medium text-slate-600">
          {t.helpers.mapEmptyHint}
        </div>
      )}

      {/* Embedded Interactive OpenStreetMap of Maharashtra, India */}
      <div className="mt-5 overflow-hidden rounded-2xl border-2 border-slate-200 bg-slate-100">
        <iframe
          key={mapSrc}
          title={t.helpers.mapTitle}
          src={mapSrc}
          className="h-[380px] w-full border-0 sm:h-[440px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      {/* Quick Chips for Booked Helpers */}
      {bookings.length > 0 && (
        <div className="mt-5">
          <p className="mb-2 text-base font-bold text-slate-700">
            {t.helpers.bookedLocationsLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {bookings.map((bk) => {
              const name = bk.helperName[lang];
              const isSelected =
                activeHelper &&
                ((activeHelper.id && activeHelper.id === bk.id) ||
                  (activeHelper.helperName && activeHelper.helperName.en === bk.helperName.en));
              return (
                <button
                  key={bk.id}
                  type="button"
                  onClick={() => {
                    onSelectBookingHelper(bk);
                    setZoomMode("helper");
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-base font-bold transition-colors ${
                    isSelected
                      ? "bg-brand-green text-white"
                      : "border-2 border-green-200 bg-brand-greenSoft text-brand-greenDark hover:bg-green-100"
                  }`}
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  {name} ({bk.city || bk.area[lang]})
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
