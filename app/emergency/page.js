"use client";

import { Phone, Clock, User, Hospital } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import SOSButton from "@/components/SOSButton";
import { EMERGENCY_CONTACTS } from "@/data/data";

export default function EmergencyPage() {
  const { lang, t, alertLog } = useApp();

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          {t.emergency.title}
        </h1>
        <p className="mt-1 text-xl text-slate-600">{t.emergency.subtitle}</p>
      </div>

      {/* Big RED SOS Button (No Countdown) */}
      <SOSButton />

      {/* Emergency Contacts: Son, Daughter, Nearest Hospital */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {t.emergency.contactsTitle}
          </h2>
          <p className="text-base text-slate-500">{t.emergency.demoPhoneNote}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {EMERGENCY_CONTACTS.map((contact) => {
            const isHospital = contact.id === "hospital";
            return (
              <div
                key={contact.id}
                className="flex flex-col justify-between rounded-2xl border-2 border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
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
                  <p className="mt-4 text-base font-bold text-brand-blue">
                    {contact.role[lang]}
                  </p>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    {contact.name[lang]}
                  </h3>
                  <p className="mt-1 text-base text-slate-600">
                    {contact.relation[lang]}
                  </p>
                  <p className="mt-2 text-lg font-semibold tabular-nums text-slate-800">
                    {contact.phone}
                  </p>
                </div>

                <a
                  href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
                  className={`mt-5 inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-4 text-xl font-bold text-white transition-colors ${
                    isHospital
                      ? "bg-brand-red hover:bg-brand-redDark"
                      : "bg-brand-green hover:bg-brand-greenDark"
                  }`}
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  {t.emergency.callBtn}
                </a>
              </div>
            );
          })}
        </div>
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
