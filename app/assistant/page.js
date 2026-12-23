"use client";

import { useEffect, useState } from "react";
import {
  MessageSquareHeart,
  Send,
  Pill,
  FileText,
  Bell,
  Trash2,
  Upload,
  AlertCircle,
  CheckCircle2,
  ShieldAlert,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import AuthGuard from "@/components/AuthGuard";
import { SAMPLE_MEDICINE_INFO, getAssistantReply } from "@/data/data";
import {
  getTodayDateString,
  validateChatQuestion,
  validateFutureDateTime,
  validateImageUpload,
  validateReminderText,
} from "@/data/validation";

export default function AssistantPage() {
  return (
    <AuthGuard>
      <AssistantContent />
    </AuthGuard>
  );
}

function AssistantContent() {
  const {
    lang,
    t,
    customReminders,
    addCustomReminder,
    deleteCustomReminder,
  } = useApp();

  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "assistant",
      text: {
        en: "Hello! I can answer simple general health questions about fever, blood pressure, dizziness, sleep, hydration, or medicine reminders.",
        ja: "こんにちは。発熱・血圧・めまい・睡眠・水分補給・お薬リマインダーなど、一般的な健康について分かりやすくお答えします。",
      },
    },
  ]);
  const [question, setQuestion] = useState("");
  const [chatError, setChatError] = useState("");

  const [showSampleMed, setShowSampleMed] = useState(false);
  const [uploadedMedName, setUploadedMedName] = useState("");
  const [medUploadError, setMedUploadError] = useState("");

  const [uploadedPrescriptionName, setUploadedPrescriptionName] = useState("");
  const [rxUploadError, setRxUploadError] = useState("");

  const [todayStr, setTodayStr] = useState("");
  const [remText, setRemText] = useState("");
  const [remDate, setRemDate] = useState("");
  const [remTime, setRemTime] = useState("10:00");
  const [remError, setRemError] = useState("");
  const [remSuccess, setRemSuccess] = useState("");

  useEffect(() => {
    const today = getTodayDateString();
    setTodayStr(today);
    setRemDate(today);
    const now = new Date();
    const nextHour = Math.min(23, now.getHours() + 1);
    setRemTime(`${String(nextHour).padStart(2, "0")}:00`);
  }, []);

  const submitQuestion = (textToSend) => {
    setChatError("");
    const check = validateChatQuestion(textToSend);
    if (!check.valid) {
      setChatError(t.assistant.errors[check.code]);
      return;
    }
    const reply = getAssistantReply(check.value, lang);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", rawText: check.value },
      { id: `a-${Date.now() + 1}`, role: "assistant", rawText: reply },
    ]);
    setQuestion("");
  };

  const handleMedFileChange = (e) => {
    setMedUploadError("");
    const file = e.target.files?.[0];
    if (!file) return;
    const check = validateImageUpload(file);
    if (!check.valid) {
      setMedUploadError(t.assistant.errors[check.code]);
      e.target.value = "";
      return;
    }
    setUploadedMedName(file.name);
    setShowSampleMed(true);
  };

  const handleRxFileChange = (e) => {
    setRxUploadError("");
    const file = e.target.files?.[0];
    if (!file) return;
    const check = validateImageUpload(file);
    if (!check.valid) {
      setRxUploadError(t.assistant.errors[check.code]);
      e.target.value = "";
      return;
    }
    setUploadedPrescriptionName(file.name);
  };

  const handleReminderSubmit = (e) => {
    e.preventDefault();
    setRemError("");
    setRemSuccess("");

    const textCheck = validateReminderText(remText);
    if (!textCheck.valid) {
      setRemError(t.assistant.errors[textCheck.code]);
      return;
    }

    const dtCheck = validateFutureDateTime(remDate, remTime);
    if (!dtCheck.valid) {
      setRemError(t.assistant.errors[dtCheck.code]);
      return;
    }

    const isDuplicate = customReminders.some(
      (r) =>
        r.text.toLowerCase() === textCheck.value.toLowerCase() &&
        r.date === remDate &&
        r.time === remTime
    );
    if (isDuplicate) {
      setRemError(t.assistant.errors.duplicateReminder);
      return;
    }

    addCustomReminder({
      text: textCheck.value,
      date: remDate,
      time: remTime,
    });
    setRemText("");
    setRemSuccess(t.assistant.reminderSavedMsg);
    window.setTimeout(() => setRemSuccess(""), 4000);
  };

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          {t.assistant.title}
        </h1>
        <p className="mt-1 text-xl text-slate-600">{t.assistant.subtitle}</p>
      </div>

      {/* Safety Disclaimer Banner */}
      <div className="flex items-start gap-3 rounded-2xl border-2 border-blue-200 bg-brand-blueSoft px-5 py-4 text-base font-semibold text-brand-blueDark">
        <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
        <span>{t.assistant.disclaimer}</span>
      </div>

      {/* AI Medical Chatbot */}
      <section className="rounded-3xl border-2 border-blue-100 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blueSoft text-brand-blue">
            <MessageSquareHeart className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">
              {t.assistant.chatTitle}
            </h2>
            <p className="text-base text-slate-600">{t.assistant.chatSubtitle}</p>
          </div>
        </div>

        {/* Quick Prompt Chips */}
        <div className="mt-5 flex flex-wrap gap-2">
          {t.assistant.quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => submitQuestion(prompt)}
              className="rounded-full border-2 border-blue-100 bg-brand-blueSoft px-4 py-2 text-base font-bold text-brand-blue hover:bg-blue-100"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Message List */}
        <div className="mt-5 max-h-80 space-y-3 overflow-y-auto rounded-2xl border border-slate-200 bg-slate-50 p-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-xl rounded-2xl px-5 py-3 text-lg leading-relaxed ${
                  msg.role === "user"
                    ? "bg-brand-blue text-white"
                    : "border border-slate-200 bg-white text-slate-800"
                }`}
              >
                {msg.rawText || msg.text[lang]}
              </div>
            </div>
          ))}
        </div>

        {chatError && (
          <p
            role="alert"
            className="mt-3 flex items-center gap-2 text-base font-bold text-brand-red"
          >
            <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            {chatError}
          </p>
        )}

        {/* Input Row */}
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            submitQuestion(question);
          }}
          className="mt-4 flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="text"
            maxLength={320}
            value={question}
            onChange={(e) => {
              setQuestion(e.target.value);
              if (chatError) setChatError("");
            }}
            placeholder={t.assistant.chatPlaceholder}
            className="flex-1 rounded-2xl border-2 border-slate-200 px-5 py-3.5 text-lg focus:border-brand-blue focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-blue px-7 py-3.5 text-xl font-bold text-white hover:bg-brand-blueDark"
          >
            <Send className="h-5 w-5" aria-hidden="true" />
            {t.assistant.sendBtn}
          </button>
        </form>
        <p className="mt-1.5 text-right text-sm text-slate-500">
          {question.length} / 300
        </p>
      </section>

      {/* Medicine Identification & Prescription Analyzer */}
      <section className="grid gap-6 lg:grid-cols-2">
        {/* Medicine ID */}
        <div className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm sm:p-7">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-greenSoft text-brand-green">
              <Pill className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900">
              {t.assistant.medIdTitle}
            </h2>
          </div>
          <p className="mt-3 text-base text-slate-600">{t.assistant.medIdDesc}</p>

          <div className="mt-5 flex flex-wrap gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-brand-green bg-white px-5 py-3 text-lg font-bold text-brand-green hover:bg-brand-greenSoft">
              <Upload className="h-5 w-5" aria-hidden="true" />
              {t.assistant.uploadLabel}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={handleMedFileChange}
              />
            </label>
            <button
              type="button"
              onClick={() => {
                setMedUploadError("");
                setShowSampleMed(true);
              }}
              className="rounded-2xl bg-brand-green px-5 py-3 text-lg font-bold text-white hover:bg-brand-greenDark"
            >
              {t.assistant.sampleBtn}
            </button>
          </div>

          {medUploadError && (
            <p
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-xl bg-brand-redSoft px-4 py-3 text-base font-bold text-brand-red"
            >
              <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              {medUploadError}
            </p>
          )}

          {showSampleMed && (
            <div className="mt-5 space-y-2 rounded-2xl border border-green-200 bg-brand-greenSoft p-5 text-base text-slate-800">
              {uploadedMedName && (
                <p className="text-sm font-semibold text-brand-greenDark">
                  File: {uploadedMedName}
                </p>
              )}
              <h3 className="text-xl font-extrabold text-slate-900">
                {SAMPLE_MEDICINE_INFO.name[lang]}
              </h3>
              <p>
                <strong>{t.assistant.dosageLabel}:</strong>{" "}
                {SAMPLE_MEDICINE_INFO.dosage[lang]}
              </p>
              <p>
                <strong>{t.assistant.usageLabel}:</strong>{" "}
                {SAMPLE_MEDICINE_INFO.usage[lang].join(", ")}
              </p>
              <p>
                <strong>{t.assistant.benefitsLabel}:</strong>{" "}
                {SAMPLE_MEDICINE_INFO.benefits[lang].join(", ")}
              </p>
              <p>
                <strong>{t.assistant.sideEffectsLabel}:</strong>{" "}
                {SAMPLE_MEDICINE_INFO.sideEffects[lang].join(", ")}
              </p>
              <p className="pt-1 text-sm font-medium text-slate-600">
                {SAMPLE_MEDICINE_INFO.summary[lang]}
              </p>
            </div>
          )}
        </div>

        {/* Prescription Analyzer */}
        <div className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm sm:p-7">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blueSoft text-brand-blue">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900">
              {t.assistant.prescriptionTitle}
            </h2>
          </div>
          <p className="mt-3 text-base text-slate-600">
            {t.assistant.prescriptionDesc}
          </p>

          <label className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-brand-blue px-5 py-3 text-lg font-bold text-white hover:bg-brand-blueDark">
            <Upload className="h-5 w-5" aria-hidden="true" />
            {t.assistant.uploadPrescriptionLabel}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={handleRxFileChange}
            />
          </label>

          {rxUploadError && (
            <p
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-xl bg-brand-redSoft px-4 py-3 text-base font-bold text-brand-red"
            >
              <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              {rxUploadError}
            </p>
          )}

          {uploadedPrescriptionName && !rxUploadError && (
            <div className="mt-5 rounded-2xl border border-blue-200 bg-brand-blueSoft p-5 text-base text-brand-blueDark">
              <p className="font-bold">File: {uploadedPrescriptionName}</p>
              <p className="mt-2">{t.assistant.prescriptionPreviewNote}</p>
            </div>
          )}
        </div>
      </section>

      {/* Custom Medicine Reminders */}
      <section className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blueSoft text-brand-blue">
            <Bell className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900">
            {t.assistant.reminderTitle}
          </h2>
        </div>

        {remError && (
          <div
            role="alert"
            className="mt-5 flex items-center gap-2 rounded-2xl border-2 border-brand-red bg-brand-redSoft px-5 py-3.5 text-base font-bold text-brand-red"
          >
            <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            {remError}
          </div>
        )}

        {remSuccess && (
          <div
            role="status"
            className="mt-5 flex items-center gap-2 rounded-2xl border-2 border-green-200 bg-brand-greenSoft px-5 py-3.5 text-base font-bold text-brand-greenDark"
          >
            <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            {remSuccess}
          </div>
        )}

        <form
          noValidate
          onSubmit={handleReminderSubmit}
          className="mt-5 grid gap-4 md:grid-cols-12"
        >
          <div className="md:col-span-5">
            <label
              htmlFor="rem-text"
              className="mb-1 block text-sm font-bold text-slate-600"
            >
              {t.assistant.reminderTextLabel}
            </label>
            <input
              id="rem-text"
              type="text"
              maxLength={105}
              value={remText}
              onChange={(e) => {
                setRemText(e.target.value);
                if (remError) setRemError("");
              }}
              placeholder={t.assistant.reminderTextPlaceholder}
              className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg focus:border-brand-blue focus:outline-none"
            />
          </div>
          <div className="md:col-span-3">
            <label
              htmlFor="rem-date"
              className="mb-1 block text-sm font-bold text-slate-600"
            >
              {t.assistant.reminderDateLabel}
            </label>
            <input
              id="rem-date"
              type="date"
              min={todayStr}
              value={remDate}
              onChange={(e) => {
                setRemDate(e.target.value);
                if (remError) setRemError("");
              }}
              className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg focus:border-brand-blue focus:outline-none"
            />
          </div>
          <div className="md:col-span-2">
            <label
              htmlFor="rem-time"
              className="mb-1 block text-sm font-bold text-slate-600"
            >
              {t.assistant.reminderTimeLabel}
            </label>
            <input
              id="rem-time"
              type="time"
              value={remTime}
              onChange={(e) => {
                setRemTime(e.target.value);
                if (remError) setRemError("");
              }}
              className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg focus:border-brand-blue focus:outline-none"
            />
          </div>
          <div className="flex items-end md:col-span-2">
            <button
              type="submit"
              className="w-full rounded-2xl bg-brand-green px-4 py-3.5 text-lg font-bold text-white hover:bg-brand-greenDark"
            >
              {t.assistant.addReminderBtn}
            </button>
          </div>
        </form>

        <div className="mt-6">
          <h3 className="text-xl font-bold text-slate-800">
            {t.assistant.savedRemindersTitle}
          </h3>
          {customReminders.length === 0 ? (
            <p className="mt-2 text-lg text-slate-500">{t.assistant.noReminders}</p>
          ) : (
            <div className="mt-3 space-y-2.5">
              {customReminders.map((rem) => (
                <div
                  key={rem.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5"
                >
                  <div>
                    <p className="text-lg font-bold text-slate-900">{rem.text}</p>
                    <p className="text-base text-slate-600">
                      {rem.date} · {rem.time}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteCustomReminder(rem.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white px-4 py-2 text-base font-bold text-brand-red hover:bg-brand-redSoft"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    {t.assistant.deleteBtn}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
