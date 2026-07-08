/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Calculator, ArrowRight, Settings, Info } from "lucide-react";
import { Language, TRANSLATIONS } from "../translations";

export default function PythagoreanTheorem({ language }: { language: Language }) {
  const t = TRANSLATIONS[language];
  const [a, setA] = useState(6);
  const [b, setB] = useState(8);

  const unit = language === "en" ? "cm" : "см";
  const unitSq = language === "en" ? "cm²" : "см²";

  // Calculate hypotenuse
  const cSquared = a * a + b * b;
  const c = Math.sqrt(cSquared);

  // SVG scaling factor
  const scale = 15;
  const offsetX = 50;
  const offsetY = 200;

  // Triangle coordinates
  // Right angle is at (offsetX, offsetY)
  // Vertex A is at (offsetX, offsetY - a * scale)
  // Vertex B is at (offsetX + b * scale, offsetY)
  const ax = offsetX;
  const ay = offsetY - a * scale;
  const bx = offsetX + b * scale;
  const by = offsetY;
  const cx = offsetX;
  const cy = offsetY;

  return (
    <div id="pythagorean-theorem" className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] shadow-2xl overflow-hidden transition-all text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-950/80 via-slate-900/80 to-teal-950/80 p-5 border-b border-white/10 text-white flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-indigo-600 text-white rounded-xl">
            <Calculator className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <h3 className="font-bold text-sm md:text-lg tracking-tight">{t.pythTitle}</h3>
            <p className="text-teal-400 text-[11px] md:text-xs">
              {t.pythSubtitle}
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 bg-slate-950/30 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Controls and calculations */}
        <div className="space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4 text-indigo-300">
              <h4 className="font-bold text-indigo-200 text-sm flex items-center gap-1">
                <Info className="w-4 h-4 text-indigo-400" /> {t.pythFormulaHeader}
              </h4>
              <p className="font-serif italic text-white text-lg font-bold mt-1.5 text-center bg-slate-900 py-2 rounded border border-white/10 shadow-md">
                a² + b² = c²
              </p>
              <p className="text-slate-300 text-xs mt-2 leading-relaxed">
                {t.pythFormulaDesc}
              </p>
            </div>

            {/* Sliders */}
            <div className="space-y-4 pt-2">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-400">
                  <span className="text-rose-400">{t.pythSliderA}</span>
                  <span className="text-rose-300 font-bold">{a} {unit}</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="12"
                  value={a}
                  onChange={(e) => setA(parseInt(e.target.value))}
                  className="w-full accent-rose-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-400">
                  <span className="text-emerald-400">{t.pythSliderB}</span>
                  <span className="text-emerald-300 font-bold">{b} {unit}</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="12"
                  value={b}
                  onChange={(e) => setB(parseInt(e.target.value))}
                  className="w-full accent-emerald-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Dynamic math explanation */}
          <div className="bg-slate-900/60 border border-white/10 rounded-xl p-4 shadow-sm space-y-3">
            <h5 className="font-bold text-white text-sm">{t.pythCalcHeader}</h5>
            <div className="space-y-2 font-mono text-xs md:text-sm text-slate-300">
              <div className="flex items-center gap-1">
                <span className="text-rose-400">a²</span> + <span className="text-emerald-400">b²</span> = <span className="text-teal-400">c²</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-rose-400">{a}²</span> + <span className="text-emerald-400">{b}²</span> = <span className="text-teal-400">c²</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-rose-400">{a * a}</span> + <span className="text-emerald-400">{b * b}</span> = <span className="text-teal-400">{cSquared}</span>
              </div>
              <div className="flex items-center gap-1 pt-1 border-t border-white/10">
                <span className="text-teal-400">c</span> = √{cSquared} = <span className="text-teal-300 font-bold text-sm">{c.toFixed(2)} {unit}</span>
              </div>
            </div>
            <div className="text-[11px] text-amber-300 font-semibold bg-amber-500/10 rounded p-2.5 border border-amber-500/20 mt-1">
              💡 {a === 3 && b === 4 ? t.pythTipEgypt : t.pythTipOther}
            </div>
          </div>
        </div>

        {/* Visual Drawing Stage */}
        <div className="bg-slate-900/60 border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center min-h-[300px] shadow-2xs relative">
          <div className="absolute top-2 right-2 text-[10px] text-slate-500 font-mono">
            {t.pythVisualLabel}
          </div>

          <svg width="270" height="260" className="overflow-visible">
            {/* Draw grid in background of SVG */}
            <defs>
              <pattern id="svg-grid" width="15" height="15" patternUnits="userSpaceOnUse">
                <path d="M 15 0 L 0 0 0 15" fill="none" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#svg-grid)" />

            {/* Squares on Side A */}
            <rect
              x={cx - a * scale}
              y={ay}
              width={a * scale}
              height={a * scale}
              fill="rgba(244, 63, 94, 0.05)"
              stroke="rgba(244, 63, 94, 0.3)"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />

            {/* Squares on Side B */}
            <rect
              x={cx}
              y={cy}
              width={b * scale}
              height={b * scale}
              fill="rgba(16, 185, 129, 0.05)"
              stroke="rgba(16, 185, 129, 0.3)"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />

            {/* Right Angle Indicator (small square at right angle vertex) */}
            <rect
              x={cx}
              y={cy - 10}
              width="10"
              height="10"
              fill="rgba(14, 165, 233, 0.1)"
              stroke="rgba(14, 165, 233, 0.3)"
              strokeWidth="1"
            />

            {/* Main Right Triangle */}
            <polygon
              points={`${ax},${ay} ${bx},${by} ${cx},${cy}`}
              fill="rgba(14, 165, 233, 0.05)"
              stroke="#38bdf8"
              strokeWidth="3"
            />

            {/* Hypotenuse text */}
            <text
              x={(ax + bx) / 2 + 10}
              y={(ay + by) / 2 - 10}
              fill="#38bdf8"
              fontSize="12"
              fontWeight="bold"
              fontFamily="monospace"
              className="font-mono text-center"
            >
              c = {c.toFixed(1)}
            </text>

            {/* Side A text */}
            <text
              x={cx - 22}
              y={(ay + cy) / 2 + 4}
              fill="#fb7185"
              fontSize="12"
              fontWeight="bold"
              fontFamily="monospace"
            >
              a = {a}
            </text>

            {/* Side B text */}
            <text
              x={(cx + bx) / 2 - 10}
              y={cy + 18}
              fill="#34d399"
              fontSize="12"
              fontWeight="bold"
              fontFamily="monospace"
            >
              b = {b}
            </text>

            {/* Vertex dots */}
            <circle cx={ax} cy={ay} r="4" fill="#38bdf8" />
            <circle cx={bx} cy={by} r="4" fill="#38bdf8" />
            <circle cx={cx} cy={cy} r="4" fill="#38bdf8" />
          </svg>

          {/* Sizing description */}
          <div className="flex gap-4 text-xs font-mono mt-4 pt-2 border-t border-white/10 w-full justify-center">
            <span className="text-rose-400">{t.pythAreaA} {a * a} {unitSq}</span>
            <span className="text-emerald-400">{t.pythAreaB} {b * b} {unitSq}</span>
            <span className="text-teal-400">c²: {cSquared} {unitSq}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
