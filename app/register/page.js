"use client";

import Link from "next/link";
import { useState } from "react";
import {
  UserPlus,
  Users,
  Stethoscope,
  CheckCircle2,
  AlertCircle,
  Trash2,
  ArrowRight,
  Plus,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import {
  validateEmailOptional,
  validatePatientProfile,
  validatePhoneNumber,
} from "@/data/alertUtils";

function emptyMember(defaultRelation = "Son") {
  return { name: "", relation: defaultRelation, phone: "", email: "" };
}

export default function RegisterPage() {
  const {
    lang,
    t,
    patients,
    registerPatient,
    removePatient,
    setActivePatientId,
  } = useApp();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("Male");
  const [location, setLocation] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [medicalNotes, setMedicalNotes] = useState("");

  // Minimum 3 family members required by default
  const [familyMembers, setFamilyMembers] = useState([
    emptyMember("Son"),
    emptyMember("Daughter"),
    emptyMember("Spouse"),
  ]);

  // Minimum 1 family doctor required
  const [doctor, setDoctor] = useState({
    name: "",
    clinic: "",
    phone: "",
    email: "",
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [registeredName, setRegisteredName] = useState("");

  const updateMember = (idx, field, value) => {
    setFamilyMembers((prev) =>
      prev.map((m, i) => (i === idx ? { ...m, [field]: value } : m))
    );
    if (errorMsg) setErrorMsg("");
  };

  const addMemberSlot = () => {
    setFamilyMembers((prev) => [...prev, emptyMember("Relative")]);
  };

  const removeMemberSlot = (idx) => {
    if (familyMembers.length <= 3) return;
    setFamilyMembers((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");

    const profileCheck = validatePatientProfile({ name, age });
    if (!profileCheck.valid) {
      setErrorMsg(
        profileCheck.code === "nameInvalid"
          ? t.register.errors.patientName
          : t.register.errors.patientAge
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (location.trim().length < 2) {
      setErrorMsg(t.register.errors.patientAddress);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (familyMembers.length < 3) {
      setErrorMsg(t.register.errors.familyCount);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    for (let i = 0; i < familyMembers.length; i += 1) {
      const m = familyMembers[i];
      const nameOk = m.name.trim().length >= 2;
      const phoneOk = validatePhoneNumber(m.phone).valid;
      const emailOk = validateEmailOptional(m.email).valid;
      if (!nameOk || !phoneOk || !emailOk) {
        setErrorMsg(
          t.register.errors.familyMemberInvalid.replace("#{n}", String(i + 1))
        );
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    if (doctor.name.trim().length < 2) {
      setErrorMsg(t.register.errors.doctorName);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (!validatePhoneNumber(doctor.phone).valid) {
      setErrorMsg(t.register.errors.doctorPhone);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (!validateEmailOptional(doctor.email).valid) {
      setErrorMsg(t.register.errors.doctorEmail);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const cleanName = name.trim();
    registerPatient({
      profile: {
        name: cleanName,
        age: Number(age),
        gender,
        location: location.trim(),
        bloodGroup: bloodGroup.trim(),
        medicalNotes: medicalNotes.trim(),
      },
      familyMembers: familyMembers.map((m) => ({
        name: m.name.trim(),
        relation: m.relation.trim() || "Family",
        phone: m.phone.trim(),
        email: m.email.trim(),
      })),
      doctor: {
        name: doctor.name.trim(),
        clinic: doctor.clinic.trim(),
        phone: doctor.phone.trim(),
        email: doctor.email.trim(),
      },
    });

    setRegisteredName(cleanName);
    setName("");
    setAge("");
    setLocation("");
    setBloodGroup("");
    setMedicalNotes("");
    setFamilyMembers([
      emptyMember("Son"),
      emptyMember("Daughter"),
      emptyMember("Spouse"),
    ]);
    setDoctor({ name: "", clinic: "", phone: "", email: "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getText = (val) => (typeof val === "string" ? val : val?.[lang] || val?.en || "");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          {t.register.title}
        </h1>
        <p className="mt-2 max-w-4xl text-xl text-slate-600">
          {t.register.subtitle}
        </p>
      </div>

      {/* Success Banner */}
      {registeredName && (
        <div
          role="status"
          className="rounded-3xl border-2 border-green-300 bg-brand-greenSoft p-6 sm:p-8"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-green text-white">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </span>
            <div className="space-y-3">
              <h2 className="text-2xl font-extrabold text-brand-greenDark sm:text-3xl">
                {t.register.successTitle}
              </h2>
              <p className="text-lg text-slate-800">
                <strong>{registeredName}</strong> {t.register.successDesc}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-2xl bg-brand-blue px-6 py-3.5 text-xl font-bold text-white hover:bg-brand-blueDark"
                >
                  {t.register.goDashboardBtn}
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setRegisteredName("")}
                  className="rounded-2xl border-2 border-brand-green bg-white px-6 py-3.5 text-xl font-bold text-brand-greenDark hover:bg-green-50"
                >
                  {t.register.registerAnotherBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Validation Error Banner */}
      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border-2 border-brand-red bg-brand-redSoft px-5 py-4 text-lg font-bold text-brand-red"
        >
          <AlertCircle className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form noValidate onSubmit={handleSubmit} className="space-y-8">
        {/* Step 1: Patient Details */}
        <section className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blueSoft text-brand-blue">
              <UserPlus className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900">
              {t.register.step1Title}
            </h2>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="sm:col-span-2 lg:col-span-1">
              <label className="mb-1 block text-base font-bold text-slate-700">
                {t.register.nameLabel} *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.register.namePlaceholder}
                className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg focus:border-brand-blue focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-base font-bold text-slate-700">
                {t.register.ageLabel} *
              </label>
              <input
                type="number"
                min={1}
                max={120}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="75"
                className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg focus:border-brand-blue focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-base font-bold text-slate-700">
                {t.register.genderLabel}
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 text-lg focus:border-brand-blue focus:outline-none"
              >
                {t.register.genderOptions.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2 lg:col-span-1">
              <label className="mb-1 block text-base font-bold text-slate-700">
                {t.register.addressLabel} *
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder={t.register.addressPlaceholder}
                className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg focus:border-brand-blue focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-base font-bold text-slate-700">
                {t.register.bloodGroupLabel}
              </label>
              <input
                type="text"
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                placeholder={t.register.bloodGroupPlaceholder}
                className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg focus:border-brand-blue focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-base font-bold text-slate-700">
                {t.register.medicalNotesLabel}
              </label>
              <input
                type="text"
                value={medicalNotes}
                onChange={(e) => setMedicalNotes(e.target.value)}
                placeholder={t.register.medicalNotesPlaceholder}
                className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg focus:border-brand-blue focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Step 2: Minimum 3 Family Emergency Contacts */}
        <section className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-greenSoft text-brand-green">
                <Users className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900">
                  {t.register.step2Title}
                </h2>
                <p className="mt-1 text-base text-slate-600">
                  {t.register.step2Subtitle}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={addMemberSlot}
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-brand-green bg-brand-greenSoft px-5 py-3 text-base font-bold text-brand-greenDark hover:bg-green-100"
            >
              <Plus className="h-5 w-5" aria-hidden="true" />
              {t.register.addMemberBtn}
            </button>
          </div>

          <div className="mt-6 space-y-4">
            {familyMembers.map((member, idx) => (
              <div
                key={idx}
                className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-5"
              >
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {t.register.familyMemberHeading} #{idx + 1}{" "}
                    {idx < 3 && <span className="text-brand-red">*</span>}
                  </h3>
                  {idx >= 3 && (
                    <button
                      type="button"
                      onClick={() => removeMemberSlot(idx)}
                      className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-white px-3 py-1.5 text-sm font-bold text-brand-red hover:bg-brand-redSoft"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      {t.register.removeMemberBtn}
                    </button>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <label className="mb-1 block text-sm font-bold text-slate-600">
                      {t.register.memberNameLabel} *
                    </label>
                    <input
                      type="text"
                      value={member.name}
                      onChange={(e) => updateMember(idx, "name", e.target.value)}
                      className="w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-2.5 text-lg focus:border-brand-blue focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-bold text-slate-600">
                      {t.register.memberRelationLabel}
                    </label>
                    <select
                      value={member.relation}
                      onChange={(e) =>
                        updateMember(idx, "relation", e.target.value)
                      }
                      className="w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-2.5 text-lg focus:border-brand-blue focus:outline-none"
                    >
                      <option value="Son">Son</option>
                      <option value="Daughter">Daughter</option>
                      <option value="Spouse">Spouse</option>
                      <option value="Grandchild">Grandchild</option>
                      <option value="Caregiver">Caregiver</option>
                      <option value="Relative">Relative</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-bold text-slate-600">
                      {t.register.memberPhoneLabel} *
                    </label>
                    <input
                      type="tel"
                      value={member.phone}
                      onChange={(e) => updateMember(idx, "phone", e.target.value)}
                      placeholder="+919876543210"
                      className="w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-2.5 text-lg focus:border-brand-blue focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-bold text-slate-600">
                      {t.register.memberEmailLabel}
                    </label>
                    <input
                      type="email"
                      value={member.email}
                      onChange={(e) => updateMember(idx, "email", e.target.value)}
                      placeholder="family@example.com"
                      className="w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-2.5 text-lg focus:border-brand-blue focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Step 3: Family Doctor (Minimum 1 Required) */}
        <section className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-blueSoft text-brand-blue">
              <Stethoscope className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                {t.register.step3Title}
              </h2>
              <p className="mt-1 text-base text-slate-600">
                {t.register.step3Subtitle}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-1 block text-sm font-bold text-slate-600">
                {t.register.doctorNameLabel} *
              </label>
              <input
                type="text"
                value={doctor.name}
                onChange={(e) =>
                  setDoctor((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder={t.register.doctorNamePlaceholder}
                className="w-full rounded-xl border-2 border-slate-200 px-4 py-2.5 text-lg focus:border-brand-blue focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-bold text-slate-600">
                {t.register.doctorClinicLabel}
              </label>
              <input
                type="text"
                value={doctor.clinic}
                onChange={(e) =>
                  setDoctor((prev) => ({ ...prev, clinic: e.target.value }))
                }
                placeholder={t.register.doctorClinicPlaceholder}
                className="w-full rounded-xl border-2 border-slate-200 px-4 py-2.5 text-lg focus:border-brand-blue focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-bold text-slate-600">
                {t.register.doctorPhoneLabel} *
              </label>
              <input
                type="tel"
                value={doctor.phone}
                onChange={(e) =>
                  setDoctor((prev) => ({ ...prev, phone: e.target.value }))
                }
                placeholder="+919876500001"
                className="w-full rounded-xl border-2 border-slate-200 px-4 py-2.5 text-lg focus:border-brand-blue focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-bold text-slate-600">
                {t.register.doctorEmailLabel}
              </label>
              <input
                type="email"
                value={doctor.email}
                onChange={(e) =>
                  setDoctor((prev) => ({ ...prev, email: e.target.value }))
                }
                placeholder="doctor@clinic.com"
                className="w-full rounded-xl border-2 border-slate-200 px-4 py-2.5 text-lg focus:border-brand-blue focus:outline-none"
              />
            </div>
          </div>
        </section>

        <button
          type="submit"
          className="w-full rounded-2xl bg-brand-blue px-8 py-5 text-2xl font-extrabold text-white shadow-md transition-colors hover:bg-brand-blueDark"
        >
          {t.register.submitBtn}
        </button>
      </form>

      {/* Currently Registered Patients List */}
      <section className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-2xl font-extrabold text-slate-900">
          {t.register.registeredListTitle} ({patients.length})
        </h2>

        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {patients.map((p) => {
            const familyCount = (p.contacts || []).filter((c) => !c.isDoctor).length;
            const doc = (p.contacts || []).find((c) => c.isDoctor);
            const isAlert = p.fallStatus === "detected";
            return (
              <div
                key={p.id}
                className={`rounded-2xl border-2 p-5 ${
                  isAlert
                    ? "border-brand-red bg-brand-redSoft"
                    : "border-slate-200 bg-slate-50"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900">
                      {getText(p.name)}
                    </h3>
                    <p className="text-base text-slate-600">
                      {p.age} {t.dashboard.years} · {getText(p.location)}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-bold text-white ${
                      isAlert ? "bg-brand-red" : "bg-brand-green"
                    }`}
                  >
                    {isAlert ? (
                      <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    )}
                    {isAlert ? t.dashboard.fallDetected : t.dashboard.safe}
                  </span>
                </div>

                <div className="mt-3 space-y-1 text-sm font-semibold text-slate-700">
                  <p>
                    {t.switcher.familyCount}: {familyCount}
                  </p>
                  <p>
                    {t.switcher.doctorLabel}:{" "}
                    {doc ? getText(doc.name) : t.switcher.noDoctor}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <Link
                    href="/dashboard"
                    onClick={() => setActivePatientId(p.id)}
                    className="rounded-xl bg-brand-blue px-4 py-2 text-base font-bold text-white hover:bg-brand-blueDark"
                  >
                    {t.switcher.selectBtn}
                  </Link>
                  {patients.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removePatient(p.id)}
                      className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-white px-3 py-2 text-base font-bold text-brand-red hover:bg-brand-redSoft"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      {t.switcher.removePatientBtn}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
