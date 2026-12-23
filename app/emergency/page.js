"use client";

import { useState } from "react";
import {
  Phone,
  Clock,
  User,
  Hospital,
  MessageSquare,
  Send,
  MapPin,
  Copy,
  CheckCircle2,
  UserPlus,
  Trash2,
  AlertCircle,
  X,
  ExternalLink,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import AuthGuard from "@/components/AuthGuard";
import SOSButton from "@/components/SOSButton";
import PatientSwitcher from "@/components/PatientSwitcher";
import {
  buildSmsHref,
  buildWhatsAppHref,
  cleanPhoneForTel,
  validateEmailOptional,
  validatePhoneNumber,
} from "@/data/alertUtils";

export default function EmergencyPage() {
  return (
    <AuthGuard>
      <EmergencyContent />
    </AuthGuard>
  );
}

function EmergencyContent() {
  const {
    lang,
    t,
    currentUser,
    contacts,
    addContact,
    deleteContact,
    locationCoords,
    gpsStatus,
    refreshGpsLocation,
    getCurrentEmergencyMessage,
    alertLog,
  } = useApp();

  const isDoctor = currentUser?.role === "doctor";

  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("Family");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [contactError, setContactError] = useState("");
  const [contactNotice, setContactNotice] = useState("");
  const [copied, setCopied] = useState(false);

  const alertMessage = getCurrentEmergencyMessage("SOS");

  const handleSaveContact = (e) => {
    e.preventDefault();
    setContactError("");
    setContactNotice("");

    if (name.trim().length < 2) {
      setContactError(t.emergency.errors.nameInvalid);
      return;
    }
    const phoneCheck = validatePhoneNumber(phone);
    if (!phoneCheck.valid) {
      setContactError(t.emergency.errors[phoneCheck.code]);
      return;
    }
    const emailCheck = validateEmailOptional(email);
    if (!emailCheck.valid) {
      setContactError(t.emergency.errors[emailCheck.code]);
      return;
    }

    addContact({
      name: name.trim(),
      role: role.trim() || "Family",
      phone: phone.trim(),
      email: email.trim(),
    });
    setName("");
    setPhone("");
    setEmail("");
    setShowAddForm(false);
    setContactNotice(t.emergency.contactSavedMsg);
    window.setTimeout(() => setContactNotice(""), 4500);
  };

  const handleQuickAddIndia112 = () => {
    const alreadyExists = contacts.some(
      (c) => cleanPhoneForTel(c.phone) === "112"
    );
    if (alreadyExists) return;
    addContact({
      name: "National Emergency Response",
      role: "Emergency (India)",
      phone: "112",
      email: "",
    });
    setContactNotice(t.emergency.contactSavedMsg);
    window.setTimeout(() => setContactNotice(""), 4000);
  };

  const handleCopyAlert = async () => {
    try {
      await navigator.clipboard.writeText(alertMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  };

  const getText = (val) => (typeof val === "string" ? val : val?.[lang] || val?.en || "");

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          {t.emergency.title}
        </h1>
        <p className="mt-1 text-xl text-slate-600">{t.emergency.subtitle}</p>
      </div>

      {/* Big RED SOS Button + Scenarios + Honest Status */}
      <PatientSwitcher />

      <SOSButton />

      {/* Live GPS Location & Copy Alert Card */}
      <section className="rounded-3xl border-2 border-blue-100 bg-white p-6 shadow-sm sm:p-7">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="flex items-start gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-blueSoft text-brand-blue">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                {t.emergency.gpsTitle}
              </h2>
              <p className="mt-0.5 text-base font-medium text-slate-600">
                {gpsStatus === "loading" && t.emergency.gpsFetching}
                {gpsStatus === "ready" &&
                  locationCoords &&
                  `${t.emergency.gpsReady} ${locationCoords.lat.toFixed(5)}, ${locationCoords.lng.toFixed(5)} (±${locationCoords.accuracy}m)`}
                {gpsStatus === "denied" && t.emergency.gpsDenied}
                {gpsStatus === "unavailable" && t.emergency.gpsUnavailable}
                {gpsStatus === "idle" && t.emergency.gpsIdle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={refreshGpsLocation}
              className="inline-flex items-center gap-2 rounded-2xl bg-brand-blue px-5 py-3 text-lg font-bold text-white hover:bg-brand-blueDark"
            >
              <MapPin className="h-5 w-5" aria-hidden="true" />
              {t.emergency.gpsBtn}
            </button>
            <button
              type="button"
              onClick={handleCopyAlert}
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-slate-300 bg-white px-5 py-3 text-lg font-bold text-slate-800 hover:bg-slate-50"
            >
              <Copy className="h-5 w-5" aria-hidden="true" />
              {copied ? t.emergency.copiedMsg : t.emergency.copyAlertBtn}
            </button>
            {locationCoords && (
              <a
                href={`https://maps.google.com/?q=${locationCoords.lat},${locationCoords.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-brand-green bg-brand-greenSoft px-5 py-3 text-lg font-bold text-brand-greenDark hover:bg-green-100"
              >
                Google Maps
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Ready-to-send message preview */}
        <details className="mt-4">
          <summary className="cursor-pointer text-base font-bold text-brand-blue hover:underline">
            {t.emergency.alertMessagePreviewTitle}
          </summary>
          <pre className="mt-3 whitespace-pre-wrap rounded-2xl border border-slate-200 bg-slate-50 p-4 font-sans text-base text-slate-800">
            {alertMessage}
          </pre>
        </details>
      </section>

      {/* Emergency Contacts (Editable + Call / SMS / WhatsApp) */}
      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {t.emergency.contactsTitle}
            </h2>
            <p className="mt-1 text-base text-slate-600">
              {t.emergency.demoPhoneNote}
            </p>
          </div>
          {!isDoctor && (
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleQuickAddIndia112}
                className="rounded-2xl border-2 border-red-200 bg-brand-redSoft px-4 py-3 text-base font-bold text-brand-red hover:bg-red-100"
              >
                {t.emergency.addQuickIndiaBtn}
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-2xl bg-brand-blue px-5 py-3 text-lg font-bold text-white hover:bg-brand-blueDark"
              >
                {showAddForm ? (
                  <>
                    <X className="h-5 w-5" aria-hidden="true" />
                    {t.emergency.hideContactFormBtn}
                  </>
                ) : (
                  <>
                    <UserPlus className="h-5 w-5" aria-hidden="true" />
                    {t.emergency.addContactBtn}
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {contactNotice && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-2xl border-2 border-green-200 bg-brand-greenSoft px-5 py-3.5 text-lg font-bold text-brand-greenDark"
          >
            <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
            <span>{contactNotice}</span>
          </div>
        )}

        {/* Add Contact Form */}
        {showAddForm && (
          <form
            noValidate
            onSubmit={handleSaveContact}
            className="space-y-4 rounded-3xl border-2 border-blue-200 bg-white p-6 shadow-sm"
          >
            {contactError && (
              <p
                role="alert"
                className="flex items-center gap-2 rounded-xl bg-brand-redSoft px-4 py-3 text-base font-bold text-brand-red"
              >
                <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                {contactError}
              </p>
            )}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1 block text-sm font-bold text-slate-600">
                  {t.emergency.contactNameLabel}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg focus:border-brand-blue focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold text-slate-600">
                  {t.emergency.contactRoleLabel}
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 text-lg focus:border-brand-blue focus:outline-none"
                >
                  <option value="Son">Son</option>
                  <option value="Daughter">Daughter</option>
                  <option value="Spouse">Spouse</option>
                  <option value="Doctor">Doctor</option>
                  <option value="Neighbor">Neighbor</option>
                  <option value="Nearest Hospital">Nearest Hospital</option>
                  <option value="Family">Family</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold text-slate-600">
                  {t.emergency.contactPhoneLabel}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+919876543210"
                  className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg focus:border-brand-blue focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold text-slate-600">
                  {t.emergency.contactEmailLabel}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="family@example.com"
                  className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg focus:border-brand-blue focus:outline-none"
                />
              </div>
            </div>
            <button
              type="submit"
              className="rounded-2xl bg-brand-green px-7 py-3.5 text-xl font-bold text-white hover:bg-brand-greenDark"
            >
              {t.emergency.saveContactBtn}
            </button>
          </form>
        )}

        {/* Contact Cards */}
        {contacts.length === 0 ? (
          <div className="rounded-3xl border-2 border-red-200 bg-brand-redSoft p-8 text-center text-xl font-bold text-brand-red">
            {t.emergency.noContactsMsg}
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {contacts.map((contact) => {
              const roleText = getText(contact.role);
              const isHospital =
                roleText.toLowerCase().includes("hospital") ||
                roleText.toLowerCase().includes("emergency") ||
                cleanPhoneForTel(contact.phone) === "108" ||
                cleanPhoneForTel(contact.phone) === "112";
              const telHref = `tel:${cleanPhoneForTel(contact.phone)}`;
              const isShortCode = cleanPhoneForTel(contact.phone).length <= 4;

              return (
                <div
                  key={contact.id}
                  className="flex flex-col justify-between rounded-2xl border-2 border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                          isHospital
                            ? "bg-brand-redSoft text-brand-red"
                            : "bg-brand-blueSoft text-brand-blue"
                        }`}
                      >
                        {isHospital ? (
                          <Hospital className="h-6 w-6" aria-hidden="true" />
                        ) : (
                          <User className="h-6 w-6" aria-hidden="true" />
                        )}
                      </span>
                      {!isDoctor && (
                        <button
                          type="button"
                          onClick={() => deleteContact(contact.id)}
                          aria-label={t.emergency.deleteContactBtn}
                          className="rounded-xl p-2 text-slate-400 hover:bg-brand-redSoft hover:text-brand-red"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      )}
                    </div>
                    <p className="mt-4 text-base font-bold text-brand-blue">
                      {roleText}
                    </p>
                    <h3 className="text-2xl font-extrabold text-slate-900">
                      {getText(contact.name)}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-500">
                      {getText(contact.relation)}
                    </p>
                    <p className="mt-2 text-lg font-bold tabular-nums text-slate-800">
                      {contact.phone}
                    </p>
                    {contact.email && (
                      <p className="truncate text-sm text-slate-600">
                        {contact.email}
                      </p>
                    )}
                  </div>

                  {/* Real One-Tap Call / SMS / WhatsApp Buttons */}
                  <div className="mt-5 space-y-2.5">
                    <a
                      href={telHref}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-xl font-bold text-white transition-colors ${
                        isHospital
                          ? "bg-brand-red hover:bg-brand-redDark"
                          : "bg-brand-green hover:bg-brand-greenDark"
                      }`}
                    >
                      <Phone className="h-5 w-5" aria-hidden="true" />
                      {t.emergency.callBtn}
                    </a>

                    {!isShortCode && (
                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={buildSmsHref(contact.phone, alertMessage)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-brand-blue bg-brand-blueSoft px-3 py-2.5 text-base font-bold text-brand-blue hover:bg-blue-100"
                        >
                          <MessageSquare className="h-4 w-4" aria-hidden="true" />
                          {t.emergency.smsBtn}
                        </a>
                        <a
                          href={buildWhatsAppHref(contact.phone, alertMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-green-300 bg-brand-greenSoft px-3 py-2.5 text-base font-bold text-brand-greenDark hover:bg-green-100"
                        >
                          <Send className="h-4 w-4" aria-hidden="true" />
                          {t.emergency.whatsappBtn}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Alert Log List: Time + Alert + To Whom */}
      <section className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blueSoft text-brand-blue">
            <Clock className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {t.emergency.logTitle}
          </h2>
        </div>

        {alertLog.length === 0 ? (
          <p className="text-lg text-slate-500">{t.emergency.logEmpty}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-slate-200 text-base font-bold text-slate-600">
                  <th className="py-3 pr-4">{t.emergency.colTime}</th>
                  <th className="py-3 pr-4">{t.emergency.colAlert}</th>
                  <th className="py-3">{t.emergency.colToWhom}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-lg">
                {alertLog.map((entry) => {
                  const isEmergency =
                    entry.type === "fall" || entry.type === "sos";
                  return (
                    <tr key={entry.id}>
                      <td className="whitespace-nowrap py-4 pr-4 font-semibold tabular-nums text-slate-700">
                        {entry.time}
                      </td>
                      <td
                        className={`py-4 pr-4 font-bold ${
                          isEmergency ? "text-brand-red" : "text-slate-900"
                        }`}
                      >
                        {entry.alert[lang]}
                      </td>
                      <td className="py-4 text-slate-700">
                        {entry.toWhom[lang]}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
