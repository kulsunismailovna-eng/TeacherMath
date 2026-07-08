/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Calendar, Clock, Users, ArrowRight, CheckCircle2, QrCode, AlertCircle, RefreshCw, Smartphone } from "lucide-react";
import { BookingDetails } from "../types";
import { Language, TRANSLATIONS } from "../translations";

export default function BookingSystem({ language }: { language: Language }) {
  const t = TRANSLATIONS[language];
  const [step, setStep] = useState(1); // 1: form, 2: QR / payment, 3: success
  const [error, setError] = useState("");

  const topics: Record<Language, string[]> = {
    ky: [
      "ЖРТ (ОРТ) математикага даярдоо",
      "Геометрия боюнча жекече консультация",
      "Мектеп математикасы (5-9-класс) темаларын өздөштүрүү",
      "Логика жана Олимпиадалык эсептерди чыгаруу"
    ],
    ru: [
      "Подготовка к ОРТ по математике",
      "Индивидуальная консультация по геометрии",
      "Освоение тем школьной математики (5-9 классы)",
      "Решение логических и олимпиадных задач"
    ],
    en: [
      "Preparation for ORT Mathematics",
      "Individual Consultation on Geometry",
      "Mastering School Math Topics (Grades 5-9)",
      "Solving Logical and Olympiad Problems"
    ]
  };

  const availableDates: Record<Language, { label: string; value: string }[]> = {
    ky: [
      { label: "Дүйшөмбү, 6-июль", value: "2026-07-06" },
      { label: "Шейшемби, 7-июль", value: "2026-07-07" },
      { label: "Шаршемби, 8-июль", value: "2026-07-08" },
      { label: "Бейшемби, 9-июль", value: "2026-07-09" },
      { label: "Жума, 10-июль", value: "2026-07-10" }
    ],
    ru: [
      { label: "Понедельник, 6 июля", value: "2026-07-06" },
      { label: "Вторник, 7 июля", value: "2026-07-07" },
      { label: "Среда, 8 июля", value: "2026-07-08" },
      { label: "Четверг, 9 июля", value: "2026-07-09" },
      { label: "Пятница, 10 июля", value: "2026-07-10" }
    ],
    en: [
      { label: "Monday, July 6", value: "2026-07-06" },
      { label: "Tuesday, July 7", value: "2026-07-07" },
      { label: "Wednesday, July 8", value: "2026-07-08" },
      { label: "Thursday, July 9", value: "2026-07-09" },
      { label: "Friday, July 10", value: "2026-07-10" }
    ]
  };

  const [details, setDetails] = useState<BookingDetails>({
    date: "",
    time: "",
    name: "",
    phone: "",
    topic: ""
  });

  useEffect(() => {
    // Sync default topic if not set or when language changes
    setDetails(prev => ({
      ...prev,
      topic: topics[language][0]
    }));
  }, [language]);

  const availableTimes = ["14:00 – 15:00", "15:30 – 16:30", "17:00 – 18:00"];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setDetails(prev => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleDateSelect = (val: string) => {
    setDetails(prev => ({ ...prev, date: val }));
    setError("");
  };

  const handleTimeSelect = (val: string) => {
    setDetails(prev => ({ ...prev, time: val }));
    setError("");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.date || !details.time || !details.name || !details.phone) {
      setError(t.bookingErrorAllFields);
      return;
    }
    setError("");
    setStep(2);
  };

  const handlePaymentConfirm = () => {
    setStep(3);
  };

  const handleReset = () => {
    setStep(1);
    setError("");
    setDetails({
      date: "",
      time: "",
      name: "",
      phone: "",
      topic: topics[language][0]
    });
  };

  return (
    <div id="booking" className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] shadow-2xl overflow-hidden transition-all text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-950/80 via-slate-900/80 to-teal-950/80 p-5 border-b border-white/10 text-white">
        <h3 className="font-bold text-sm md:text-lg tracking-tight">{t.bookingTitle}</h3>
        <p className="text-teal-400 text-[11px] md:text-xs">
          {t.bookingSubtitle}
        </p>
      </div>

      <div className="p-6 bg-slate-950/30 min-h-[350px]">
        {/* Error message */}
        {error && (
          <div className="mb-4 p-3 bg-rose-500/20 border border-rose-500/40 text-rose-300 rounded-xl flex items-center gap-2 text-xs font-semibold">
            <AlertCircle className="w-4 h-4" /> {error}
          </div>
        )}

        {/* Step 1: Form */}
        {step === 1 && (
          <form onSubmit={handleFormSubmit} className="space-y-5">
            {/* Topic Select */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-indigo-300 uppercase tracking-wider block">{t.bookingLabelTopic}</label>
              <select
                name="topic"
                value={details.topic}
                onChange={handleInputChange}
                className="w-full px-3 py-2.5 bg-slate-900 border border-white/10 rounded-xl focus:outline-none focus:border-teal-500 text-sm font-medium text-white"
              >
                {topics[language].map((tVal, idx) => (
                  <option key={idx} value={tVal} className="bg-slate-900 text-white">{tVal}</option>
                ))}
              </select>
            </div>

            {/* Date Picker */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-indigo-300 uppercase tracking-wider block">{t.bookingLabelDate}</label>
              <div className="flex flex-wrap gap-2">
                {availableDates[language].map((d, idx) => {
                  const isSelected = details.date === d.value;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleDateSelect(d.value)}
                      className={`px-3 py-2 text-xs md:text-sm font-medium rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                          : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                      }`}
                    >
                      {d.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time Picker */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-indigo-300 uppercase tracking-wider block">{t.bookingLabelTime}</label>
              <div className="flex flex-wrap gap-2">
                {availableTimes.map((timeVal, idx) => {
                  const isSelected = details.time === timeVal;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleTimeSelect(timeVal)}
                      className={`px-3.5 py-2 text-xs md:text-sm font-medium rounded-xl border transition-all flex items-center gap-1.5 cursor-pointer ${
                        isSelected
                          ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                          : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5 animate-pulse" /> {timeVal}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Personal Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-indigo-300 uppercase tracking-wider block">{t.bookingLabelName}</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={details.name}
                  onChange={handleInputChange}
                  placeholder={t.bookingPlaceholderName}
                  className="w-full px-4 py-2.5 bg-slate-900 border border-white/10 rounded-xl focus:outline-none focus:border-teal-500 text-sm text-white placeholder-slate-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-indigo-300 uppercase tracking-wider block">{t.bookingLabelPhone}</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={details.phone}
                  onChange={handleInputChange}
                  placeholder={t.bookingPlaceholderPhone}
                  className="w-full px-4 py-2.5 bg-slate-900 border border-white/10 rounded-xl focus:outline-none focus:border-teal-500 text-sm text-white placeholder-slate-500"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl text-sm md:text-base transition-all hover:bg-indigo-500 flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/15 cursor-pointer"
              >
                {t.bookingBtnSubmit} <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </form>
        )}

        {/* Step 2: Payment & QR code */}
        {step === 2 && (
          <div className="max-w-md mx-auto space-y-6 py-2">
            <div className="bg-slate-900/80 border border-white/10 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h4 className="font-bold text-white text-sm md:text-base">{t.bookingSlipHeader}</h4>
                <span className="text-[10px] bg-amber-500/25 text-amber-300 border border-amber-500/35 px-2 py-0.5 rounded font-bold font-mono">
                  {t.bookingSlipPending}
                </span>
              </div>

              <div className="space-y-2.5 text-xs md:text-sm text-slate-300 font-medium">
                <div className="flex justify-between">
                  <span>{t.bookingSlipStudent}</span>
                  <span className="font-bold text-white">{details.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.bookingSlipPhone}</span>
                  <span className="font-bold text-white">{details.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.bookingSlipTopic}</span>
                  <span className="font-bold text-white text-right max-w-[200px]">{details.topic}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.bookingSlipTime}</span>
                  <span className="font-bold text-white">
                    {availableDates[language].find(d => d.value === details.date)?.label}, {details.time}
                  </span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-2 text-base">
                  <span className="font-bold text-white">{t.bookingSlipPrice}</span>
                  <span className="font-black text-teal-400">{t.bookingSlipPriceVal}</span>
                </div>
              </div>
            </div>

            {/* Simulated MBANK QR code box */}
            <div className="bg-gradient-to-br from-indigo-600/90 to-teal-600/90 text-white rounded-2xl p-6 shadow-md text-center space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 bg-white/5 rounded-full translate-x-8 -translate-y-8"></div>
              <p className="text-xs uppercase font-black tracking-wider">{t.bookingQrHeader}</p>

              {/* Styled QR container */}
              <div className="bg-white p-4 rounded-2xl w-44 h-44 mx-auto flex flex-col items-center justify-center shadow-lg relative border-4 border-teal-400/50">
                {/* Simulated stylized QR lines */}
                <div className="relative w-full h-full flex items-center justify-center">
                  <QrCode className="w-full h-full text-slate-900" />
                  {/* Central MBANK logo style */}
                  <div className="absolute w-10 h-10 bg-indigo-600 border-2 border-white rounded-xl flex items-center justify-center font-black text-white text-base shadow-md font-sans">
                    M
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-xs md:text-sm font-bold">{t.bookingQrHeader}</p>
                <p className="text-[10px] text-teal-100 leading-normal max-w-xs mx-auto font-medium">
                  {t.bookingQrInstruction}
                </p>
              </div>

              {/* Action */}
              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={handlePaymentConfirm}
                  className="w-full py-2.5 bg-slate-950 border border-white/10 hover:bg-slate-900 text-white font-bold rounded-xl text-xs md:text-sm transition-all flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
                >
                  <Smartphone className="w-4 h-4 text-teal-400" /> {t.bookingQrMbankDemoBtn}
                </button>
                <button
                  onClick={handleReset}
                  className="text-xs text-teal-100 hover:text-white underline cursor-pointer"
                >
                  {t.bookingQrResetBtn}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Success Receipt */}
        {step === 3 && (
          <div className="max-w-md mx-auto space-y-6 text-center py-4">
            <div className="inline-flex p-3.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <h4 className="font-bold text-white text-xl md:text-2xl">{t.bookingSuccessTitle}</h4>
              <p className="text-slate-400 text-xs md:text-sm">
                {t.bookingSuccessDesc}
              </p>
            </div>

            <div className="bg-slate-900/80 border border-emerald-500/40 rounded-2xl p-6 shadow-sm text-left relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-emerald-500/5 rounded-full -z-10"></div>
              <h5 className="font-bold text-white text-sm uppercase tracking-wide border-b border-white/10 pb-2 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> {t.bookingReceiptHeader}
              </h5>

              <div className="space-y-2 mt-4 text-xs md:text-sm text-slate-300 font-medium">
                <div>
                  <span className="text-slate-500 font-normal">{t.bookingReceiptCode}</span>
                  <span className="font-mono font-bold text-teal-400 float-right">KLSN-{Date.now().toString().slice(-6)}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-normal">{t.bookingReceiptName}</span>
                  <span className="font-bold text-white float-right">{details.name}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-normal">{t.bookingReceiptTime}</span>
                  <span className="font-bold text-white float-right">
                    {availableDates[language].find(d => d.value === details.date)?.label}, {details.time}
                  </span>
                </div>
                <div className="border-t border-white/10 pt-2 mt-2">
                  <span className="text-slate-500 font-normal">{t.bookingReceiptTopic}</span>
                  <p className="font-bold text-white mt-0.5">{details.topic}</p>
                </div>
              </div>

              <div className="bg-emerald-950/40 border border-emerald-500/20 rounded-xl p-3.5 mt-4 text-[11px] text-emerald-300 leading-normal">
                💡 <span className="font-bold">{t.bookingTipHeader}</span> {t.bookingTipBody}
              </div>
            </div>

            <button
              onClick={handleReset}
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs transition-all flex items-center gap-1.5 mx-auto cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" /> {t.bookingBtnAddNew}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
