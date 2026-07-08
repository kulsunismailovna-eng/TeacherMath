/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, MessageSquare, RefreshCw, Calculator, BookOpen } from "lucide-react";
import { ChatMessage } from "../types";
import { Language, TRANSLATIONS } from "../translations";

export default function MathAssistant({ language }: { language: Language }) {
  const t = TRANSLATIONS[language];
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // If chat is empty or contains only the unedited welcome message, sync it on language change
    if (messages.length === 0 || (messages.length === 1 && messages[0].role === "assistant")) {
      setMessages([
        {
          id: "1",
          role: "assistant",
          text: t.assistantWelcome,
          timestamp: new Date()
        }
      ]);
    }
  }, [language]);

  const sampleQuestions = t.assistantSuggestions;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    try {
      const chatHistory = messages.map(m => ({
        role: m.role,
        text: m.text
      }));

      const response = await fetch("/api/math-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: chatHistory,
          language: language
        })
      });

      const data = await response.json();

      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          text: data.text || t.assistantErrorNetwork,
          timestamp: new Date()
        }
      ]);
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          text: t.assistantErrorNetwork,
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        id: "1",
        role: "assistant",
        text: t.assistantResetTitle,
        timestamp: new Date()
      }
    ]);
  };

  return (
    <div id="math-assistant" className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] shadow-2xl overflow-hidden flex flex-col h-[550px] transition-all text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-950/80 via-slate-900/80 to-teal-950/80 p-4 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-teal-400 p-0.5 flex items-center justify-center text-white font-bold text-lg shadow-md font-serif">
              {t.footerLogo}
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-slate-950 rounded-full animate-ping"></div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-slate-950 rounded-full"></div>
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm md:text-base tracking-tight flex items-center gap-1.5">
              {t.assistantTitle} <span className="text-[10px] bg-teal-400/20 text-teal-300 border border-teal-500/20 px-1.5 py-0.5 rounded font-mono font-normal">AI</span>
            </h3>
            <p className="text-slate-300 text-[11px] flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-teal-400 animate-pulse" /> {t.assistantSubtitle}
            </p>
          </div>
        </div>
        <button
          onClick={handleReset}
          title={t.quizReset}
          className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-slate-950/40 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div className={`max-w-[85%] rounded-2xl p-3.5 md:p-4 text-sm md:text-base leading-relaxed ${
              msg.role === "user"
                ? "bg-gradient-to-br from-indigo-600 to-indigo-700 text-white rounded-tr-none shadow-md border border-indigo-500/30"
                : "bg-slate-900/80 text-white rounded-tl-none border border-white/10 shadow-sm"
            }`}>
              {msg.role === "assistant" && (
                <div className="flex items-center gap-1 mb-1.5 text-[10px] font-semibold tracking-wider text-teal-400 uppercase">
                  <Calculator className="w-3 h-3" /> {t.assistantResponseHeader}
                </div>
              )}
              <div className="whitespace-pre-line text-sm">{msg.text}</div>
              <div className={`text-[10px] mt-1.5 text-right ${
                msg.role === "user" ? "text-slate-300" : "text-slate-400"
              }`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-900 text-white rounded-2xl rounded-tl-none border border-white/10 p-4 shadow-sm max-w-[80%] flex items-center space-x-2">
              <div className="flex space-x-1">
                <div className="w-2.5 h-2.5 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                <div className="w-2.5 h-2.5 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                <div className="w-2.5 h-2.5 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
              </div>
              <span className="text-xs text-slate-400 font-medium">{t.assistantThinking}</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions */}
      {messages.length === 1 && (
        <div className="px-4 py-2.5 bg-slate-900/40 border-t border-white/10">
          <p className="text-[11px] font-semibold text-indigo-300 mb-1.5 flex items-center gap-1">
            <BookOpen className="w-3 h-3 text-teal-400" /> {t.assistantSuggestedTitle}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {sampleQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q)}
                className="text-xs bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 px-2.5 py-1.5 rounded-full border border-white/10 hover:border-teal-500/30 transition-all text-left shadow-md cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputText);
        }}
        className="p-3 bg-slate-900 border-t border-white/10 flex items-center gap-2"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={t.assistantInputPlaceholder}
          className="flex-1 px-4 py-2.5 bg-slate-950 border border-white/10 text-white rounded-xl focus:outline-none focus:border-teal-500 text-sm focus:bg-slate-900 transition-colors"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={!inputText.trim() || isLoading}
          className="p-2.5 bg-indigo-600 text-white rounded-xl shadow-md hover:bg-indigo-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shrink-0 cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
