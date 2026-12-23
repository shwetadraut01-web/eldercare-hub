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
  LogIn,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import {
  validatePatientProfile,
  validatePhoneNumber,
} from "@/data/alertUtils";
import {
  normalizeLoginId,
  validateEmailRequired,
  validatePassword,
} from "@/data/auth";

function emptyMember(defaultRelation = "Son") {
  return { name: "", relation: defaultRelation, phone: "", email: "", password: "" };
}

export default function RegisterPage() {
  const {
    lang,
    t,
    visiblePatients,
    currentUser,
    logout,
    accountExistsByEmail,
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
  const [patientEmail, setPatientEmail] = useState("");
  const [patientPassword, setPatientPassword] = useState("");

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
    password: "",
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [registeredInfo, setRegisteredInfo] = useState(null);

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

  const handleSubmit = async (e) => {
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

    if (!validateEmailRequired(patientEmail).valid) {
      setErrorMsg(t.register.errors.patientEmail);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (accountExistsByEmail(patientEmail)) {
      setErrorMsg(t.register.errors.patientEmailTaken);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (!validatePassword(patientPassword).valid) {
      setErrorMsg(t.register.errors.patientPassword);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (familyMembers.length < 3) {
      setErrorMsg(t.register.errors.familyCount);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const seenFamilyEmails = new Set();
    for (let i = 0; i < familyMembers.length; i += 1) {
      const m = familyMembers[i];
      const normEmail = normalizeLoginId(m.email);
      const nameOk = m.name.trim().length >= 2;
      const phoneOk = validatePhoneNumber(m.phone).valid;
      const emailOk = validateEmailRequired(normEmail).valid;
      const existingAcc = emailOk ? accountExistsByEmail(normEmail) : null;
      const passOk = existingAcc ? true : validatePassword(m.password).valid;

      if (!nameOk || !phoneOk || !emailOk || !passOk) {
        setErrorMsg(
          t.register.errors.familyMemberInvalid.replace("#{n}", String(i + 1))
        );
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (seenFamilyEmails.has(normEmail)) {
        setErrorMsg(t.register.errors.familyDuplicateEmail);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      seenFamilyEmails.add(normEmail);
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

    if (!validateEmailRequired(doctor.email).valid) {
      setErrorMsg(t.register.errors.doctorEmail);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const existingDoc = accountExistsByEmail(doctor.email);
    if (!existingDoc && !validatePassword(doctor.password).valid) {
      setErrorMsg(t.register.errors.doctorPassword);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const cleanName = name.trim();
    const res = await registerPatient({
      profile: {
        name: cleanName,
        age: Number(age),
        gender,
        location: location.trim(),
        bloodGroup: bloodGroup.trim(),
        medicalNotes: medicalNotes.trim(),
        email: normalizeLoginId(patientEmail),
        password: patientPassword,
      },
      familyMembers: familyMembers.map((m) => ({
        name: m.name.trim(),
        relation: m.relation.trim() || "Family",
        phone: m.phone.trim(),
        email: normalizeLoginId(m.email),
        password: m.password,
      })),
      doctor: {
        name: doctor.name.trim(),
        clinic: doctor.clinic.trim(),
        phone: doctor.phone.trim(),
        email: normalizeLoginId(doctor.email),
        password: doctor.password,
      },
    });

    if (!res.ok) {
      setErrorMsg(t.register.errors[res.errorCode] || t.register.errors.patientEmailTaken);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setRegisteredInfo({
      name: cleanName,
      patientEmail: normalizeLoginId(patientEmail),
      familyEmails: familyMembers.map((m) => normalizeLoginId(m.email)),
      doctorEmail: normalizeLoginId(doctor.email),
    });
    setName("");
    setAge("");
    setLocation("");
    setBloodGroup("");
    setMedicalNotes("");
    setPatientEmail("");
    setPatientPassword("");
    setFamilyMembers([
      emptyMember("Son"),
      emptyMember("Daughter"),
      emptyMember("Spouse"),
    ]);
    setDoctor({ name: "", clinic: "", phone: "", email: "", password: "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getText = (val) => (typeof val === "string" ? val : val?.[lang] || val?.en || "");

  // If already logged in as a Patient, don't show the registration form again
  if (currentUser && currentUser.role === "patient") {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border-2 border-green-200 bg-white p-8 text-center shadow-sm sm:p-12">
        <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-greenSoft text-brand-green">
          <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900">
          {lang === "ja"
            ? `${currentUser.name} さんは既に登録・ログイン済みです`
            : `Already Registered as ${currentUser.name}`}
        </h1>
        <p className="mt-3 text-xl text-slate-600">
          {lang === "ja"
            ? "別の患者様を登録する場合は、先にログアウトするかご家族アカウントから登録してください。"
            : "Your patient account is already active. Open your dashboard or log out to register a different account."}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-blue px-7 py-4 text-xl font-bold text-white hover:bg-brand-blueDark"
          >
            {t.register.goDashboardBtn}
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={logout}
            className="rounded-2xl border-2 border-red-200 bg-brand-redSoft px-7 py-4 text-xl font-bold text-brand-red hover:bg-red-100"
          >
            {t.nav.logout}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          {t.register.title}
        </h1>
        <p className="mt-2 max-w-4xl text-xl text-slate-600">
          {t.register.subtitle}
        </p>
        <p className="mt-2 rounded-2xl border border-blue-100 bg-brand-blueSoft px-4 py-2.5 text-base font-medium text-brand-blueDark">
          {t.register.existingLinkedHint}
        </p>
      </div>

      {/* Success Banner */}
      {registeredInfo && (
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
                <strong>{registeredInfo.name}</strong> {t.register.successDesc}
              </p>
              <div className="rounded-2xl border border-green-200 bg-white p-4 text-base text-slate-700">
                <p>
                  <strong>{t.auth.roles.patient}:</strong>{" "}
                  {registeredInfo.patientEmail}
                </p>
                <p>
                  <strong>{t.auth.roles.family}:</strong>{" "}
                  {registeredInfo.familyEmails.join(", ")}
                </p>
                <p>
                  <strong>{t.auth.roles.doctor}:</strong>{" "}
                  {registeredInfo.doctorEmail}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-2xl bg-brand-blue px-6 py-3.5 text-xl font-bold text-white hover:bg-brand-blueDark"
                >
                  <LogIn className="h-5 w-5" aria-hidden="true" />
                  {t.register.goLoginBtn}
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setRegisteredInfo(null)}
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

      <form noValidate autoComplete="off" onSubmit={handleSubmit} className="space-y-8">
        {/* Step 1: Patient Details + Patient Login */}
        <section className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blueSoft text-brand-blue">
              <UserPlus className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900">
              {t.register.step1Title}
            </h2>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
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

            <div>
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

            <div>
              <label className="mb-1 block text-base font-bold text-brand-blue">
                {t.register.patientEmailLabel}
              </label>
              <input
                type="email"
                autoComplete="off"
                value={patientEmail}
                onChange={(e) => setPatientEmail(e.target.value)}
                placeholder="patient@example.com"
                className="w-full rounded-2xl border-2 border-blue-200 bg-brand-blueSoft/40 px-4 py-3 text-lg focus:border-brand-blue focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-base font-bold text-brand-blue">
                {t.register.patientPasswordLabel}
              </label>
              <input
                type="password"
                autoComplete="new-password"
                value={patientPassword}
                onChange={(e) => setPatientPassword(e.target.value)}
                placeholder="••••••"
                className="w-full rounded-2xl border-2 border-blue-200 bg-brand-blueSoft/40 px-4 py-3 text-lg focus:border-brand-blue focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Step 2: Minimum 3 Family Emergency Contacts + Logins */}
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
            {familyMembers.map((member, idx) => {
              const existingAcc = member.email
                ? accountExistsByEmail(member.email)
                : null;
              return (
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

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    <div>
                      <label className="mb-1 block text-sm font-bold text-slate-600">
                        {t.register.memberNameLabel} *
                      </label>
                      <input
                        type="text"
                        value={member.name}
                        onChange={(e) => updateMember(idx, "name", e.target.value)}
                        className="w-full rounded-xl border-2 border-slate-200 bg-white px-3.5 py-2.5 text-lg focus:border-brand-blue focus:outline-none"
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
                        className="w-full rounded-xl border-2 border-slate-200 bg-white px-3.5 py-2.5 text-lg focus:border-brand-blue focus:outline-none"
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
                        className="w-full rounded-xl border-2 border-slate-200 bg-white px-3.5 py-2.5 text-lg focus:border-brand-blue focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-bold text-brand-blue">
                        {t.register.memberEmailLabel.replace("(optional)", "*")}
                      </label>
                      <input
                        type="email"
                        value={member.email}
                        onChange={(e) => updateMember(idx, "email", e.target.value)}
                        placeholder="family@example.com"
                        className="w-full rounded-xl border-2 border-blue-200 bg-white px-3.5 py-2.5 text-lg focus:border-brand-blue focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-bold text-brand-blue">
                        {existingAcc
                          ? "Linked account"
                          : t.register.memberPasswordLabel}
                      </label>
                      <input
                        type="password"
                        disabled={Boolean(existingAcc)}
                        value={member.password}
                        onChange={(e) =>
                          updateMember(idx, "password", e.target.value)
                        }
                        placeholder={existingAcc ? "Existing login" : "••••••"}
                        className="w-full rounded-xl border-2 border-blue-200 bg-white px-3.5 py-2.5 text-lg focus:border-brand-blue focus:outline-none disabled:bg-green-50 disabled:text-brand-greenDark"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Step 3: Family Doctor (Minimum 1 Required) + Doctor Login */}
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

          {(() => {
            const existingDoc = doctor.email
              ? accountExistsByEmail(doctor.email)
              : null;
            return (
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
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
                    className="w-full rounded-xl border-2 border-slate-200 px-3.5 py-2.5 text-lg focus:border-brand-blue focus:outline-none"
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
                    className="w-full rounded-xl border-2 border-slate-200 px-3.5 py-2.5 text-lg focus:border-brand-blue focus:outline-none"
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
                    className="w-full rounded-xl border-2 border-slate-200 px-3.5 py-2.5 text-lg focus:border-brand-blue focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-bold text-brand-blue">
                    {t.register.doctorEmailLabel}
                  </label>
                  <input
                    type="email"
                    value={doctor.email}
                    onChange={(e) =>
                      setDoctor((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="doctor@clinic.com"
                    className="w-full rounded-xl border-2 border-blue-200 px-3.5 py-2.5 text-lg focus:border-brand-blue focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-bold text-brand-blue">
                    {existingDoc
                      ? "Linked account"
                      : t.register.doctorPasswordLabel}
                  </label>
                  <input
                    type="password"
                    disabled={Boolean(existingDoc)}
                    value={doctor.password}
                    onChange={(e) =>
                      setDoctor((prev) => ({ ...prev, password: e.target.value }))
                    }
                    placeholder={existingDoc ? "Existing login" : "••••••"}
                    className="w-full rounded-xl border-2 border-blue-200 px-3.5 py-2.5 text-lg focus:border-brand-blue focus:outline-none disabled:bg-green-50 disabled:text-brand-greenDark"
                  />
                </div>
              </div>
            );
          })()}
        </section>

        <button
          type="submit"
          className="w-full rounded-2xl bg-brand-blue px-8 py-5 text-2xl font-extrabold text-white shadow-md transition-colors hover:bg-brand-blueDark"
        >
          {t.register.submitBtn}
        </button>
      </form>

      {/* Show ONLY patients visible to current logged-in user */}
      {currentUser && visiblePatients.length > 0 && (
        <section className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-extrabold text-slate-900">
            {t.register.registeredListTitle} ({visiblePatients.length})
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visiblePatients.map((p) => {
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
                    {currentUser.role !== "patient" && visiblePatients.length > 1 && (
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
      )}
    </div>
  );
}
