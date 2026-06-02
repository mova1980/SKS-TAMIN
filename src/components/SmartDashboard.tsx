/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Layers, Truck, Box, Wrench, Bell, Activity, AlertTriangle, ShieldCheck, Zap
} from 'lucide-react';
import { motion } from 'motion/react';

interface SmartDashboardProps {
  onNavigate?: (moduleName: string) => void;
}

export function SmartDashboard({ onNavigate }: SmartDashboardProps) {
  const [criticalPowerFactor, setCriticalPowerFactor] = useState(100); // percentage EAF power availability
  const [gasQuotaFactor, setGasQuotaFactor] = useState(100); // Gas pipeline pressure percentage
  const [scenarioActive, setScenarioActive] = useState<string | null>(null);

  // Dynamic values depending on parameters
  const getSteelProductionVolume = () => {
    const baseSlabTons = 45000;
    const powerReductionLoss = (100 - criticalPowerFactor) * 350;
    const gasReductionLoss = (100 - gasQuotaFactor) * 220;
    return Math.max(10000, baseSlabTons - powerReductionLoss - gasReductionLoss);
  };

  const getSKSMonthlyRevenue = () => {
    const sTons = getSteelProductionVolume();
    const basePricePerTon = 580; // $580
    return Number((sTons * basePricePerTon).toFixed(0));
  };

  const triggerPowerSheddingShed = () => {
    setScenarioActive('ناترازی برق تابستانه (اوایل تیر)');
    setCriticalPowerFactor(60);
    setGasQuotaFactor(100);
  };

  const triggerGasOutageShed = () => {
    setScenarioActive('محدودیت گاز زمستانه خطوط احیاء مستقیم');
    setCriticalPowerFactor(100);
    setGasQuotaFactor(50);
  };

  const resetAllScenarios = () => {
    setScenarioActive(null);
    setCriticalPowerFactor(100);
    setGasQuotaFactor(100);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6"
    >
      {/* Dynamic Key Performance Indicators grid row - Linked to SCM, TMS, MRP, PdM reports */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1 - Links to SCM */}
        <motion.div 
          onClick={() => onNavigate?.('scm')}
          whileHover={{ y: -4, scale: 1.01, borderColor: "rgba(245, 158, 11, 0.4)" }}
          whileTap={{ scale: 0.98 }}
          className="bg-bento-card border border-bento-border p-4.5 rounded-xl flex items-center justify-between gap-3 transition-all cursor-pointer shadow-lg group relative"
        >
          <div className="space-y-1">
            <span className="text-[10px] text-bento-muted block uppercase font-bold tracking-wider group-hover:text-amber-500 transition-colors">عملکرد کل زنجیره (SCM Rate) ➜</span>
            <span className="text-xl font-black text-white font-mono">۹۲.۴٪</span>
            <span className="text-[9px] text-emerald-400 font-bold block">▲ ۱.۲٪ مثبت در خرداد</span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-bento-accent/10 flex items-center justify-center text-bento-accent">
            <Layers className="w-5 h-5" />
          </div>
        </motion.div>

        {/* KPI 2 - Links to TMS */}
        <motion.div 
          onClick={() => onNavigate?.('tms')}
          whileHover={{ y: -4, scale: 1.01, borderColor: "rgba(245, 158, 11, 0.4)" }}
          whileTap={{ scale: 0.98 }}
          className="bg-bento-card border border-bento-border p-4.5 rounded-xl flex items-center justify-between gap-3 transition-all cursor-pointer shadow-lg group relative"
        >
          <div className="space-y-1">
            <span className="text-[10px] text-bento-muted block uppercase font-bold tracking-wider group-hover:text-amber-500 transition-colors">لجستیک و ردیابی جاده‌ای ➜</span>
            <span className="text-xl font-black text-white font-mono">۴ محموله فعال</span>
            <span className="text-[9px] text-emerald-400 font-semibold block">سنسور GPS متصل به دیسپچ</span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-bento-accent/10 flex items-center justify-center text-bento-accent">
            <Truck className="w-5 h-5" />
          </div>
        </motion.div>

        {/* KPI 3 - Links to MRP */}
        <motion.div 
          onClick={() => onNavigate?.('mrp')}
          whileHover={{ y: -4, scale: 1.01, borderColor: "rgba(245, 158, 11, 0.4)" }}
          whileTap={{ scale: 0.98 }}
          className="bg-bento-card border border-bento-border p-4.5 rounded-xl flex items-center justify-between gap-3 transition-all cursor-pointer shadow-lg group relative"
        >
          <div className="space-y-1">
            <span className="text-[10px] text-bento-muted block uppercase font-bold tracking-wider group-hover:text-amber-500 transition-colors">برنامه‌ریزی تولید و انبار ➜</span>
            <span className="text-xl font-black text-white font-mono">۳۲,۵۰۰ تن</span>
            <span className="text-[9px] text-amber-400 font-bold block">⚠️ رو به اتمام (نقطه ROP)</span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-bento-accent/10 flex items-center justify-center text-bento-accent">
            <Box className="w-5 h-5" />
          </div>
        </motion.div>

        {/* KPI 4 - Links to PdM */}
        <motion.div 
          onClick={() => onNavigate?.('pdm')}
          whileHover={{ y: -4, scale: 1.01, borderColor: "rgba(245, 158, 11, 0.4)" }}
          whileTap={{ scale: 0.98 }}
          className="bg-bento-card border border-bento-border p-4.5 rounded-xl flex items-center justify-between gap-3 transition-all cursor-pointer shadow-lg group relative"
        >
          <div className="space-y-1">
            <span className="text-[10px] text-bento-muted block uppercase font-bold tracking-wider group-hover:text-amber-500 transition-colors">نگهداری و تعمیرات پیشبین ➜</span>
            <span className="text-xl font-black text-white font-mono">۸۸.۴٪</span>
            <span className="text-[9px] text-emerald-400 font-bold block">۱۲۳ ساعت عملیات ممتد کوره</span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-bento-accent/10 flex items-center justify-center text-bento-accent">
            <Wrench className="w-5 h-5" />
          </div>
        </motion.div>
      </div>

      {/* Main Analysis Bento-Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Column 1 & 2: Production forecasts & scenario engine */}
        <div className="lg:col-span-2 space-y-6">

          {/* Interactive Crisis Scenario Simulator */}
          <div className="bg-bento-card border border-bento-border rounded-xl p-5 space-y-4">
            <div className="flex justify-between items-center border-b border-bento-border pb-3">
              <div>
                <h3 className="text-xs font-bold text-white uppercase">شبیه‌ساز اثر ناترازی فصلی حامل‌های انرژی (SKS Scenario Engine)</h3>
                <p className="text-[10px] text-bento-muted mt-1">تطبیق خطوط ذوب کوره بر اساس تخصیص گاز وزارت خانه و سهمیه بار بروش سهم به مجمع</p>
              </div>
              <span className="text-[10px] bg-bento-bg px-2.5 py-1 text-bento-accent font-mono border border-bento-border rounded-lg font-bold">
                تحلیل گر ارشد اطلاعات ذوب
              </span>
            </div>

            {/* Simulated interactive controller sliders and triggers */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-bento-bg p-4 rounded-xl border border-bento-border space-y-4">
                <span className="text-[10px] font-bold text-slate-300 block">سناریوهای بحرانی مرسوم:</span>
                <div className="space-y-2 text-xs">
                  <button
                    onClick={triggerPowerSheddingShed}
                    className={`w-full py-2 px-3 text-right rounded font-bold border block cursor-pointer transition-all ${
                      scenarioActive && scenarioActive.includes('برق') ? 'bg-amber-600/20 border-amber-500 text-amber-300' : 'bg-bento-card border-bento-border text-bento-muted hover:text-white'
                    }`}
                  >
                     ناترازی برق کوره EAF (۶۰٪)
                  </button>
                  <button
                    onClick={triggerGasOutageShed}
                    className={`w-full py-2 px-3 text-right rounded font-bold border block cursor-pointer transition-all ${
                      scenarioActive && scenarioActive.includes('گاز') ? 'bg-sky-600/20 border-sky-500 text-sky-300' : 'bg-bento-card border-bento-border text-bento-muted hover:text-white'
                    }`}
                  >
                     توقف گاز احیاء مستقیم (۵۰٪)
                  </button>
                  <button
                    onClick={resetAllScenarios}
                    className="w-full py-2 px-3 text-center bg-[#1e293b]/50 hover:bg-[#1e293b] text-slate-300 rounded font-bold border border-bento-border block cursor-pointer"
                  >
                     تنظیم مجدد به وضعیت ایده آل
                  </button>
                </div>
              </div>

              {/* Sliders for direct input manipulation */}
              <div className="md:col-span-2 bg-bento-bg p-4 rounded-xl border border-bento-border space-y-4">
                <span className="text-[10px] text-bento-muted block font-semibold">تعدیل دستی متغیرهای انرژی (روند زنده):</span>

                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] text-bento-muted">
                    <span>آمپر برق کوره قوس الکتریکی فاز ۲ (EAF Load Limit)</span>
                    <span className="text-bento-accent font-black font-mono">{criticalPowerFactor}٪</span>
                  </div>
                  <input
                    type="range"
                    min="40"
                    max="100"
                    value={criticalPowerFactor}
                    onChange={(e) => setCriticalPowerFactor(Number(e.target.value))}
                    className="w-full h-1 bg-[#1e293b] rounded appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] text-bento-muted">
                    <span>فشار مکانی فید گاز متان بندرعباس (Methane Pipeline)</span>
                    <span className="text-sky-400 font-black font-mono">{gasQuotaFactor}٪</span>
                  </div>
                  <input
                    type="range"
                    min="30"
                    max="100"
                    value={gasQuotaFactor}
                    onChange={(e) => setGasQuotaFactor(Number(e.target.value))}
                    className="w-full h-1 bg-[#1e293b] rounded appearance-none cursor-pointer accent-sky-500"
                  />
                </div>
              </div>
            </div>

            {/* Impact display output block */}
            <div className="p-4 bg-bento-bg rounded-xl border border-bento-border grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-[10px] text-bento-muted block">ریخته‌گری تخمینی تختال خروجی (یک ماه):</span>
                <span className="text-lg font-black text-slate-100 font-mono">
                  {getSteelProductionVolume().toLocaleString()} <b className="text-xs font-sans text-bento-muted">تن</b>
                </span>
                <span className="text-[9px] text-bento-muted block pt-0.5 border-t border-bento-border mt-1">
                   پتانسیل هدررفت یا افت ریخته‌گری: {(45000 - getSteelProductionVolume()).toLocaleString()} تن
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-bento-muted block">برآورد کل درآمد ناخالص حاصل از فروش تختال مجمع:</span>
                <span className="text-lg font-black text-bento-accent font-mono">
                  ${getSKSMonthlyRevenue().toLocaleString()} <b className="text-xs font-sans text-bento-muted">USD</b>
                </span>
                <span className="text-[9px] text-bento-muted block pt-0.5 border-t border-bento-border mt-1">
                   ضرر ناخالص مجمع در سناریوی جاری: ${(45000 * 580 - getSKSMonthlyRevenue()).toLocaleString()} دلار آمریکا
                </span>
              </div>
            </div>
          </div>

          {/* Plant Live EAF-01 and EAF-02 metrics */}
          <div className="bg-bento-card border border-bento-border rounded-xl p-5 space-y-4">
            <h3 className="text-xs font-bold text-white flex items-center gap-1">
              <Activity className="w-4 h-4 text-bento-accent" />
              <span>پروفایل و راندمان دمای لحظه‌ای کوره ذوب (Melt Cycle Telemetry)</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="bg-bento-bg p-4 rounded-xl border border-bento-border space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-250 font-bold font-sans">کوره شماره ۱ تخلیه دپو (EAF-01)</span>
                  <span className="text-emerald-400 font-bold">● پایدار (سیال)</span>
                </div>
                <div className="text-2xl font-black text-orange-500">۱,۶۲۴ °C</div>
                <span className="text-[9px] text-bento-muted font-sans block pt-1.5 border-t border-bento-border">
                  فشار هیدرو دمپر: ۳.۲ بار | لرزش کلاف چرخ‌فلک دورانی: ۲.۲ میلی‌متر بر ثانیه
                </span>
              </div>
              <div className="bg-bento-bg p-4 rounded-xl border border-bento-border space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-250 font-bold font-sans">کوره شماره ۲ شمش‌ریزی (EAF-02)</span>
                  <span className="text-amber-450 font-bold animate-pulse">▲ داغ (هشدار سنسور)</span>
                </div>
                <div className="text-2xl font-black text-rose-500 animate-pulse">۱,۶۶۵ °C</div>
                <span className="text-[9px] text-bento-muted font-sans block pt-1.5 border-t border-bento-border">
                  فشار هیدرو دمپر: ۵.۴ بار (بحرانی) | لرزش کلاف چرخ‌فلک دورانی: ۶.۷ میلی‌متر بر ثانیه
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Column 3: Live interactive factory notification system feed */}
        <div className="bg-bento-card border border-bento-border rounded-xl p-5 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="pb-3 border-b border-bento-border flex items-center justify-between">
              <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                <Bell className="w-4 h-4 text-bento-accent animate-bounce" />
                <span>رویدادنگار زنده کارخانه کاوه</span>
              </h3>
              <span className="text-[9px] bg-bento-bg text-bento-muted border border-bento-border px-2 py-0.5 rounded-full font-mono">
                Live Dispatch
              </span>
            </div>

            {/* Simulated scroll list of latest events */}
            <div className="space-y-3.5 max-h-[460px] overflow-y-auto pr-1">
              {/* Event 1 */}
              <div className="p-3 bg-bento-bg border-r-4 border-emerald-500 rounded-l space-y-1 text-xs">
                <span className="text-[9px] text-bento-muted block font-mono">ساعت ۱۴:۰۴ - اکنون</span>
                <p className="text-slate-200 font-semibold text-[11px] leading-tight">تطبیق نوبت داک با موفقیت ثبت شد:</p>
                <p className="text-bento-muted text-[10px]">کامیون پلاک ۳۲ ع ۸۹۴ مجوز ورود به حوضچه شسته را دریافت کرد.</p>
              </div>

              {/* Event 2 */}
              <div className="p-3 bg-bento-bg border-r-4 border-rose-500 rounded-l space-y-1 text-xs">
                <span className="text-[9px] text-bento-muted block font-mono">ساعت ۱۳:۵۲ - ۲۰ دقیقه قبل</span>
                <p className="text-rose-450 font-semibold text-[11px] leading-tight">⚠️ هشدار سنسور لرزش کلاف EAF-02:</p>
                <p className="text-bento-muted text-[10px]">لرزش بازوی هیدرولیکی از حد مجاز ۵.۰ فراتر رفته و به ۶.۷ میلی‌متر بر ثانیه رسید.</p>
              </div>

              {/* Event 3 */}
              <div className="p-3 bg-bento-bg border-r-4 border-indigo-500 rounded-l space-y-1 text-xs">
                <span className="text-[9px] text-bento-muted block font-mono">ساعت ۱۲:۱۰ - ۲ ساعت قبل</span>
                <p className="text-slate-200 font-semibold text-[11px] leading-tight font-sans">صدور بارنامه الکترونیک جدید e-CMR:</p>
                <p className="text-bento-muted text-[10px]">محموله گندله سنگ آهن متعلق به "صبا فولاد هرمزگان" پلمپ گمرکی گردید.</p>
              </div>

              {/* Event 4 */}
              <div className="p-3 bg-bento-bg border-r-4 border-amber-500 rounded-l space-y-1 text-xs">
                <span className="text-[9px] text-bento-muted block font-mono">ساعت ۱۱:۰۲ - ۳ ساعت قبل</span>
                <p className="text-amber-450 font-semibold text-[11px] leading-tight font-sans">درخواست سفارش مجدد ROP کالا:</p>
                <p className="text-bento-muted text-[10px]">آهن اسفنجی فشرده (CBI) به علت رشد مصرف کوره شماره ۱ زیر خط حد ROP تن رسید.</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-bento-border text-center">
            <span className="text-[10px] text-bento-muted font-sans block pt-2">پشتیبانی پورتال فنی ذوب و ریخته گری کاوه جنوب</span>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
