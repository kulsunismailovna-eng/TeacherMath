/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  Briefcase,
  GraduationCap,
  MapPin,
  Mail,
  Phone,
  Calendar,
  Users,
  Instagram,
  Send,
  MessageSquare,
  Clock,
  ChevronRight,
  ChevronDown,
  Calculator,
  Share2,
  BookOpenCheck,
  Target,
  CheckCircle2
} from "lucide-react";

import MathAssistant from "./components/MathAssistant";
import MathQuiz from "./components/MathQuiz";
import PythagoreanTheorem from "./components/PythagoreanTheorem";
import BookingSystem from "./components/BookingSystem";
import { Language, TRANSLATIONS } from "./translations";

export default function App() {
  const [language, setLanguage] = useState<Language>("ky");
  const t = TRANSLATIONS[language];

  const [activeTab, setActiveTab] = useState<"assistant" | "quiz" | "pythagoras">("assistant");
  const [expandedWorkIdx, setExpandedWorkIdx] = useState<number | null>(0);
  const [copiedNotification, setCopiedNotification] = useState(false);

  const toggleWorkplace = (idx: number) => {
    setExpandedWorkIdx(expandedWorkIdx === idx ? null : idx);
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 flex flex-col relative overflow-x-hidden selection:bg-indigo-500/30 selection:text-white">
      {/* Background decoration elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none -z-20"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-teal-500/15 rounded-full blur-[150px] pointer-events-none -z-20"></div>
      <div className="absolute top-[20%] right-[10%] w-[350px] h-[350px] bg-purple-600/15 rounded-full blur-[100px] pointer-events-none -z-20"></div>
      <div className="absolute bottom-[40%] left-[5%] w-[300px] h-[300px] bg-sky-500/10 rounded-full blur-[100px] pointer-events-none -z-20"></div>
      
      {/* Dynamic floating math equations for top visual atmosphere */}
      <div className="absolute top-24 left-[10%] opacity-20 text-indigo-300 font-serif text-3xl select-none pointer-events-none floating-math-1">
        a² + b² = c²
      </div>
      <div className="absolute top-48 left-[5%] opacity-15 text-teal-300 font-serif text-2xl select-none pointer-events-none floating-math-2">
        π = 3.14
      </div>
      <div className="absolute top-36 right-[15%] opacity-20 text-purple-300 font-serif text-3xl select-none pointer-events-none floating-math-3">
        y = x² + 2x
      </div>
      <div className="absolute top-16 right-[30%] opacity-15 text-sky-300 font-mono text-xl select-none pointer-events-none floating-math-1">
        E = mc²
      </div>

      {/* Navigation Header */}
      <header className="w-full max-w-7xl mx-auto px-4 py-4 z-10">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl px-6 py-4 shadow-xl shadow-indigo-500/5">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative group cursor-pointer">
              {/* Monogram styled K with leaves around it */}
              <div className="w-11 h-11 bg-gradient-to-tr from-indigo-500 to-teal-400 rounded-2xl flex items-center justify-center font-serif text-2xl font-black text-white shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                {t.footerLogo}
              </div>
              {/* Outer glass design represented via decorative ring */}
              <div className="absolute -top-1 -left-1 -right-1 -bottom-1 border border-indigo-400/30 rounded-2xl pointer-events-none group-hover:rotate-12 transition-transform duration-500"></div>
            </div>
            <div>
              <p className="text-white font-serif font-black tracking-widest text-sm sm:text-base leading-tight">
                {t.heroLastName}
              </p>
              <p className="text-teal-400 font-sans font-bold text-[9px] tracking-widest leading-none mt-0.5">
                {t.heroFirstName}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-5 text-[11px] font-bold text-slate-300 uppercase tracking-wider">
            <a href="#home" className="hover:text-teal-300 transition-colors">{t.navHome}</a>
            <a href="#about" className="hover:text-teal-300 transition-colors">{t.navAbout}</a>
            <a href="#education" className="hover:text-teal-300 transition-colors">{t.navResume}</a>
            <a href="#work" className="hover:text-teal-300 transition-colors">{t.navWork}</a>
            <a href="#digital-corner" className="hover:text-teal-300 transition-colors">{t.navDigitalCorner}</a>
            <a href="#booking" className="hover:text-teal-300 transition-colors">{t.navBooking}</a>
          </nav>

          {/* Language Switcher & Share widgets */}
          <div className="flex items-center gap-3">
            {/* Elegant glass Language Switcher buttons */}
            <div className="flex bg-slate-900/80 border border-white/10 rounded-xl p-1 shadow-inner">
              {(["ky", "ru", "en"] as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-3 py-1 text-[10px] sm:text-xs font-black rounded-lg uppercase tracking-wider transition-all cursor-pointer ${
                    language === lang
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {lang === "ky" ? "Кы" : lang === "ru" ? "Ру" : "En"}
                </button>
              ))}
            </div>

            {/* Share widget */}
            <button 
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: t.shareTitle,
                    text: t.shareDesc,
                    url: window.location.href,
                  }).catch(err => console.log(err));
                } else {
                  navigator.clipboard.writeText(window.location.href);
                  setCopiedNotification(true);
                  setTimeout(() => setCopiedNotification(false), 2500);
                }
              }}
              className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all border border-white/10 shadow-md cursor-pointer"
              title={t.shareTitle}
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="home" className="w-full max-w-7xl mx-auto px-4 pt-8 pb-12 z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Hero Left Content */}
        <div className="md:col-span-7 space-y-6 text-left">
          <div className="space-y-2">
            <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[11px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest inline-block animate-pulse">
              {t.heroCategory}
            </span>
            <h1 className="text-white font-serif font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none">
              {t.heroLastName} <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-teal-300">
                {t.heroFirstName}
              </span> <br />
              {t.heroMiddleName}
            </h1>
            <p className="text-teal-400 font-bold text-base sm:text-lg tracking-widest uppercase">
              {t.heroRole}
            </p>
          </div>

          {/* Inspirational Quote Block */}
          <div className="bg-white/5 border border-white/10 rounded-[28px] p-6 relative overflow-hidden backdrop-blur-xl">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-indigo-500 to-teal-400"></div>
            <span className="font-serif text-indigo-400 text-5xl absolute -top-1 -left-2 opacity-25 select-none">“</span>
            <p className="text-slate-200 text-sm md:text-base italic leading-relaxed pl-4">
              {t.heroQuote}
            </p>
            <span className="font-serif text-indigo-400 text-5xl absolute bottom-0 right-2 opacity-25 select-none">”</span>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="#digital-corner"
              className="px-6 py-3.5 bg-gradient-to-r from-indigo-500 to-teal-500 text-white font-bold rounded-xl text-sm transition-all hover:scale-[1.02] shadow-lg shadow-indigo-500/25 flex items-center gap-2 cursor-pointer"
            >
              <Calculator className="w-4 h-4" /> {t.heroBtnDigital}
            </a>
            <a
              href="#booking"
              className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-white border border-white/15 font-bold rounded-xl text-sm transition-all flex items-center gap-1.5 backdrop-blur-md cursor-pointer"
            >
              {t.heroBtnBooking}
            </a>
          </div>
        </div>

        {/* Hero Right Content - Artistic Portrait Area */}
        <div className="md:col-span-5 flex justify-center items-center relative">
          <div className="absolute w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl -z-10"></div>
          <div className="absolute w-60 h-60 bg-teal-400/15 rounded-full blur-2xl -z-10"></div>

          {/* Premium Real Portrait Layout representing Kulsunai eje */}
          <div className="relative w-72 h-80 sm:w-80 sm:h-96 bg-white/5 border border-white/10 rounded-[32px] overflow-hidden p-5 shadow-2xl backdrop-blur-xl flex flex-col justify-between group hover:border-teal-500/30 transition-all duration-500">
            {/* Top coordinate curves sketches on the panel */}
            <div className="absolute top-4 left-4 w-11/12 h-2/3 border-b border-l border-white/5 flex items-end pl-2 pb-1 text-[8px] text-white/20 font-mono pointer-events-none">
              <span className="absolute left-1/3 bottom-1/2 border-t border-dashed border-white/10 w-2/3"></span>
              <span className="absolute bottom-1/3 left-1/2 border-l border-dashed border-white/10 h-2/3"></span>
              <span className="absolute bottom-1/2 left-10 font-serif italic text-white/15">y = sin(x)</span>
            </div>

            <div className="text-right text-[10px] text-teal-400/40 font-serif font-bold relative z-10">
              π ≈ 3.14159
            </div>

            {/* Real photo of Kulsunai eje with a stylish frame and badge */}
            <div className="w-full flex justify-center py-2 relative z-10">
              <div className="relative w-48 h-48 sm:w-52 sm:h-52 rounded-full bg-gradient-to-tr from-indigo-500 via-teal-400 to-purple-500 p-1 flex items-center justify-center shadow-lg shadow-indigo-500/10 group-hover:shadow-teal-500/10 group-hover:scale-105 transition-all duration-500">
                <div className="w-full h-full bg-slate-900 rounded-full overflow-hidden relative border border-white/10">
                  <img
                    src="/src/assets/images/kulsunai_portrait_real_1783488182474.jpg"
                    alt={`${t.heroLastName} ${t.heroFirstName}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent"></div>
                </div>
                {/* Mathematical or professional Badge */}
                <div className="absolute bottom-1 right-1 w-8 h-8 bg-gradient-to-r from-indigo-600 to-teal-500 rounded-full border-2 border-slate-950 flex items-center justify-center text-xs text-white font-bold shadow-md">
                  ∑
                </div>
              </div>
            </div>

            {/* Bottom credential text */}
            <div className="text-center space-y-1 relative z-10 bg-slate-950/80 p-3 rounded-2xl border border-white/10 backdrop-blur-md">
              <p className="text-white font-bold text-sm">{t.heroLastName} {t.heroFirstName}</p>
              <p className="text-teal-400 text-[10px] uppercase font-bold tracking-widest">{t.heroRole}</p>
            </div>
          </div>
        </div>
      </section>

      {/* DARK BLUE CONTACTS FLEX-BAR */}
      <section className="w-full bg-white/5 backdrop-blur-xl border-y border-white/10 py-6 text-white overflow-x-auto relative shadow-lg shadow-indigo-500/5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 min-w-[700px] md:min-w-0">
          
          {/* Phone */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/5 hover:bg-white/10 text-teal-400 rounded-xl flex items-center justify-center border border-white/10 transition-colors">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">{t.contactsPhone}</p>
              <a href="tel:+996709515088" className="text-white text-sm font-semibold hover:text-teal-300 transition-colors">
                +996 709 515 088
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/5 hover:bg-white/10 text-teal-400 rounded-xl flex items-center justify-center border border-white/10 transition-colors">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">{t.contactsEmail}</p>
              <a href="mailto:kulsun.ismailovna@gmail.com" className="text-white text-sm font-semibold hover:text-teal-300 transition-colors">
                kulsun.ismailovna@gmail.com
              </a>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/5 hover:bg-white/10 text-teal-400 rounded-xl flex items-center justify-center border border-white/10 transition-colors">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">{t.contactsAddress}</p>
              <p className="text-white text-sm font-semibold">
                {t.contactsAddressVal}
              </p>
            </div>
          </div>

          {/* Birthday */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/5 hover:bg-white/10 text-teal-400 rounded-xl flex items-center justify-center border border-white/10 transition-colors">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">{t.contactsBirthday}</p>
              <p className="text-white text-sm font-semibold">{t.contactsBirthdayVal}</p>
            </div>
          </div>

          {/* Marital Status */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/5 hover:bg-white/10 text-teal-400 rounded-xl flex items-center justify-center border border-white/10 transition-colors">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">{t.contactsMarital}</p>
              <p className="text-white text-sm font-semibold">{t.contactsMaritalVal}</p>
            </div>
          </div>

        </div>
      </section>

      {/* MAIN TWO-COLUMN LAYOUT AND DIGITAL CORNER */}
      <main className="w-full max-w-7xl mx-auto px-4 py-12 space-y-16">
        
        {/* RESUME & BIO SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: ABOUT, EDUCATION & EXP */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* ABOUT ME CARD */}
            <div id="about" className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 md:p-8 rounded-[32px] shadow-2xl relative overflow-hidden text-white">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full translate-x-8 -translate-y-8"></div>
              
              <div className="flex items-center space-x-3 mb-4 border-b border-white/10 pb-3">
                <div className="p-2.5 bg-indigo-500/20 text-indigo-300 rounded-xl">
                  <Users className="w-5 h-5" />
                </div>
                <h2 className="text-white font-bold text-lg md:text-xl uppercase tracking-wider">{t.aboutTitle}</h2>
              </div>
              
              <p className="text-slate-300 leading-relaxed text-sm md:text-base">
                {t.aboutText}
              </p>
            </div>

            {/* EDUCATION CARD */}
            <div id="education" className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 md:p-8 rounded-[32px] shadow-2xl relative overflow-hidden text-white">
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full translate-x-12 -translate-y-12"></div>
              
              <div className="flex items-center space-x-3 mb-4 border-b border-white/10 pb-3">
                <div className="p-2.5 bg-teal-500/20 text-teal-300 rounded-xl">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h2 className="text-white font-bold text-lg md:text-xl uppercase tracking-wider">{t.educationTitle}</h2>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-bold text-white text-base md:text-lg">
                    {t.educationUni}
                  </h3>
                  <p className="text-slate-400 text-xs md:text-sm font-semibold">
                    {t.educationYears}
                  </p>
                  <p className="text-teal-400 text-sm font-bold mt-1">
                    {t.educationSpecialty}
                  </p>
                </div>
                
                {/* SVG Architecture style representation of KNU building */}
                <div className="w-24 h-20 bg-slate-950/40 border border-white/10 rounded-xl p-2 flex flex-col justify-end items-center relative shrink-0">
                  <div className="absolute top-2 w-16 h-8 border-t-2 border-slate-700 border-x-2 flex justify-between px-1">
                    <span className="w-1 h-full bg-slate-800"></span>
                    <span className="w-1 h-full bg-slate-800"></span>
                    <span className="w-1 h-full bg-slate-800"></span>
                  </div>
                  <div className="w-20 h-6 bg-slate-800/80 rounded-t border-t border-slate-700 text-[6px] text-slate-300 font-bold text-center pt-0.5 font-serif">
                    {t.educationKnu}
                  </div>
                </div>
              </div>
            </div>

            {/* WORK EXPERIENCE TIMELINE */}
            <div id="work" className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 md:p-8 rounded-[32px] shadow-2xl text-white">
              <div className="flex items-center space-x-3 mb-6 border-b border-white/10 pb-3">
                <div className="p-2.5 bg-indigo-500/20 text-indigo-300 rounded-xl">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h2 className="text-white font-bold text-lg md:text-xl uppercase tracking-wider">{t.workTitle}</h2>
              </div>

              {/* Vertical Timeline */}
              <div className="space-y-4">
                {t.workExperienceList.map((work, idx) => {
                  const isExpanded = expandedWorkIdx === idx;
                  return (
                    <div key={idx} className="border-l-2 border-indigo-500/20 pl-6 ml-2 relative space-y-1 group">
                      {/* Circle dot indicators */}
                      <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-teal-400 border-2 border-slate-950 group-hover:scale-125 transition-transform"></div>
                      
                      <div className="flex items-center justify-between cursor-pointer" onClick={() => toggleWorkplace(idx)}>
                        <div>
                          <p className="text-xs font-bold text-teal-400 uppercase tracking-wide">{work.year}</p>
                          <h4 className="font-bold text-white text-sm md:text-base group-hover:text-teal-300 transition-colors">{work.school}</h4>
                          <p className="text-slate-400 text-xs">{work.role} • <span className="italic">{work.location}</span></p>
                        </div>
                        <button className="text-slate-400 hover:text-white cursor-pointer">
                          {isExpanded ? <ChevronDown className="w-4 h-4 rotate-180 transition-transform" /> : <ChevronDown className="w-4 h-4 transition-transform" />}
                        </button>
                      </div>

                      {/* Expandable Workplace details */}
                      {isExpanded && (
                        <div className="text-xs md:text-sm text-slate-300 pt-3 pb-1 pl-1 space-y-1.5 animate-fadeIn bg-white/5 border border-white/5 rounded-2xl p-4 mt-2">
                          {work.details.map((detail, dIdx) => (
                            <p key={dIdx} className="flex items-start gap-1">
                              <span className="text-teal-400 font-bold shrink-0">•</span> {detail}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* PROFESSIONAL GOAL */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 md:p-8 rounded-[32px] shadow-2xl relative overflow-hidden text-white">
              <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/5 rounded-full translate-x-8 -translate-y-8"></div>
              
              <div className="flex items-center space-x-3 mb-4 border-b border-white/10 pb-3">
                <div className="p-2.5 bg-teal-500/20 text-teal-300 rounded-xl">
                  <Target className="w-5 h-5" />
                </div>
                <h2 className="text-white font-bold text-lg md:text-xl uppercase tracking-wider">{t.goalTitle}</h2>
              </div>
              
              <p className="text-slate-300 leading-relaxed text-sm md:text-base font-medium">
                {t.goalText}
              </p>
            </div>

          </div>

          {/* RIGHT COLUMN: SKILLS, SOCIAL NETWORKS, BOOKING BOX */}
          <div className="lg:col-span-5 space-y-8">
            {/* SOCIAL NETWORKS CARD */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 md:p-8 rounded-[32px] shadow-2xl text-white">
              <div className="flex items-center space-x-3 mb-4 border-b border-white/10 pb-3">
                <div className="p-2.5 bg-teal-500/20 text-teal-300 rounded-xl">
                  <Share2 className="w-5 h-5" />
                </div>
                <h2 className="text-white font-bold text-lg md:text-xl uppercase tracking-wider">{t.socialTitle}</h2>
              </div>

              <div className="grid grid-cols-1 gap-3 text-xs md:text-sm font-semibold">
                
                {/* WhatsApp */}
                <a
                  href="https://wa.me/qr/LN45RVSNW2K7O1"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 rounded-xl border border-emerald-500/20 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center font-bold">W</span>
                    {t.socialWhatsapp}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </a>

                {/* Telegram */}
                <a
                  href="https://t.me/KK_Matematika"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 rounded-xl border border-sky-500/20 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Send className="w-5 h-5 text-sky-500 shrink-0" />
                    {t.socialTelegram}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=d3bd730"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 rounded-xl border border-rose-500/20 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Instagram className="w-5 h-5 text-rose-500 shrink-0" />
                    {t.socialInstagram}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </a>

              </div>
            </div>

            {/* DYNAMIC BOOKING SYSTEM MODULE */}
            <BookingSystem language={language} />

          </div>

        </section>

        {/* ACHIEVEMENTS / REVIEWS PANEL */}
        <section className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] p-6 md:p-10 relative overflow-hidden shadow-2xl text-white">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl"></div>
          
          <div className="space-y-8 relative z-10">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className="text-teal-400 text-xs font-bold uppercase tracking-widest block">{t.achievementsTitle}</span>
              <h2 className="font-serif font-bold text-2xl md:text-3xl tracking-tight">{t.achievementsSubtitle}</h2>
              <p className="text-slate-400 text-xs md:text-sm">
                {t.achievementsDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.achievementsList.map((ach, idx) => (
                <div key={idx} className="bg-white/5 border border-white/5 hover:border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-colors space-y-3">
                  <div className="w-10 h-10 bg-indigo-500/20 text-indigo-300 rounded-xl flex items-center justify-center font-bold">
                    {idx + 1}
                  </div>
                  <h3 className="font-bold text-white text-base">{ach.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{ach.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MATHEMATICAL DIGITAL CORNER */}
        <section id="digital-corner" className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-widest inline-block">
              {t.digitalTitleBadge}
            </span>
            <h2 className="text-white font-serif font-bold text-2xl md:text-4xl tracking-tight">
              {t.digitalTitle}
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              {t.digitalDesc}
            </p>
          </div>

          {/* Interactive tabs */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-2 rounded-2xl max-w-xl mx-auto flex gap-1 shadow-2xl">
            <button
              onClick={() => setActiveTab("assistant")}
              className={`flex-1 py-3 text-xs md:text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeTab === "assistant"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                  : "text-slate-400 hover:text-white hover:bg-white/5 cursor-pointer"
              }`}
            >
              <MessageSquare className="w-4 h-4" /> {t.tabAssistant}
            </button>
            <button
              onClick={() => setActiveTab("quiz")}
              className={`flex-1 py-3 text-xs md:text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeTab === "quiz"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                  : "text-slate-400 hover:text-white hover:bg-white/5 cursor-pointer"
              }`}
            >
              <BookOpenCheck className="w-4 h-4" /> {t.tabQuiz}
            </button>
            <button
              onClick={() => setActiveTab("pythagoras")}
              className={`flex-1 py-3 text-xs md:text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeTab === "pythagoras"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                  : "text-slate-400 hover:text-white hover:bg-white/5 cursor-pointer"
              }`}
            >
              <Calculator className="w-4 h-4" /> {t.tabPythagoras}
            </button>
          </div>

          {/* Dynamic Window Container */}
          <div className="max-w-4xl mx-auto">
            {activeTab === "assistant" && <MathAssistant language={language} />}
            {activeTab === "quiz" && <MathQuiz language={language} />}
            {activeTab === "pythagoras" && <PythagoreanTheorem language={language} />}
          </div>
        </section>

      </main>

      {/* FOOTER SIGNATURE & MOTTO */}
      <footer className="w-full bg-slate-950 text-white py-12 mt-auto border-t border-white/10 overflow-hidden relative">
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-400/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center text-center space-y-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-teal-400 text-white font-serif text-xl font-bold rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              {t.footerLogo}
            </div>
            <p className="font-serif font-black tracking-widest text-base">{t.footerName}</p>
          </div>

          {/* Handwriting motto quote highlighted on the footer */}
          <div className="py-4 border-y border-white/10 w-full max-w-lg">
            <p className="font-serif italic text-teal-400 text-xl sm:text-2xl font-bold tracking-wide">
              {t.footerMotto}
            </p>
            <p className="text-slate-500 text-[11px] uppercase tracking-widest mt-2 font-bold">
              {t.footerSubmotto}
            </p>
          </div>

          <div className="space-y-1 text-slate-500 text-xs font-medium">
            <p>{t.footerCopyright}</p>
            <p>{t.footerSubtitle}</p>
          </div>
        </div>
      </footer>

      {copiedNotification && (
        <div className="fixed bottom-6 right-6 z-50 bg-teal-500/90 backdrop-blur-md text-white border border-teal-400/40 font-bold text-xs md:text-sm px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-white" />
          <span>{t.shareToast}</span>
        </div>
      )}
    </div>
  );
}
