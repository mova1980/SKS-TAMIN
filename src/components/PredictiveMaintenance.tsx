/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Equipment, MaintenanceLog } from '../types';
import { initialEquipments, initialMaintenanceLogs } from '../data';
import {
  Wrench, ShieldCheck, AlertCircle, RefreshCw, BarChart2, Plus, Users, Cpu, Activity,
  Settings, Zap, Thermometer, Radio, Flame, CheckCircle, Clock
} from 'lucide-react';

export function PredictiveMaintenance() {
  const [equipments, setEquipments] = useState<Equipment[]>(() => {
    const stored = localStorage.getItem('sks-equipments');
    return stored ? JSON.parse(stored) : initialEquipments;
  });
  const [maintLogs, setMaintLogs] = useState<MaintenanceLog[]>(() => {
    const stored = localStorage.getItem('sks-maintenance-logs');
    return stored ? JSON.parse(stored) : initialMaintenanceLogs;
  });

  React.useEffect(() => {
    localStorage.setItem('sks-equipments', JSON.stringify(equipments));
  }, [equipments]);

  React.useEffect(() => {
    localStorage.setItem('sks-maintenance-logs', JSON.stringify(maintLogs));
  }, [maintLogs]);

  const [activeTab, setActiveTab] = useState<'sens' | 'logs' | 'kpis'>('sens');

  // PLC Live simulator state
  const [plcSimulating, setPlcSimulating] = useState(false);

  // New Maintenance Log form inputs
  const [assetId, setAssetId] = useState(initialEquipments[0].id);
  const [failureType, setFailureType] = useState('');
  const [technician, setTechnician] = useState('');
  const [replacementParts, setReplacementParts] = useState('');
  const [rootCause, setRootCause] = useState('');

  const handleSimulatePLCSensors = () => {
    if (plcSimulating) {
      setPlcSimulating(false);
      return;
    }
    setPlcSimulating(true);

    const interval = setInterval(() => {
      setEquipments(prev =>
        prev.map(eq => {
          if (eq.status === 'در حال تعمیر پیشگیرانه') return eq;

          // Random slight fluctuations representing live PLC streams
          const vibChange = (Math.random() - 0.5) * 0.8;
          const tempChange = (Math.random() - 0.5) * 15;
          const ampChange = (Math.random() - 0.5) * 500;

          const nextVib = Number(Math.max(0.5, eq.vibrationMmS + vibChange).toFixed(2));
          const nextTemp = Number(Math.max(50, eq.temperatureC + tempChange).toFixed(0));
          const nextAmp = Number(Math.max(10, eq.currentAmperage + ampChange).toFixed(0));

          // Compute dynamic health status & score
          let health = eq.healthScore;
          let status = eq.status;

          if (nextVib > 6.5 || nextTemp > 1650) {
            health = Math.max(30, health - 2);
            status = 'هشدار ریسک بالا';
          } else {
            health = Math.min(100, health + 0.5);
            if (health > 80 && status === 'هشدار ریسک بالا') {
              status = 'آماه به کار';
            }
          }

          return {
            ...eq,
            vibrationMmS: nextVib,
            temperatureC: nextTemp,
            currentAmperage: nextAmp,
            healthScore: Number(health.toFixed(1)),
            status: status as any
          };
        })
      );
    }, 2000);

    // End after 30 seconds automatically
    setTimeout(() => {
      clearInterval(interval);
      setPlcSimulating(false);
    }, 30000);
  };

  const handleCreateMaintenanceLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!failureType || !technician) return;

    const matchedAsset = equipments.find(eq => eq.id === assetId)!;

    const newLog: MaintenanceLog = {
      id: `maint-${Date.now()}`,
      assetId,
      assetName: matchedAsset.name,
      failureType,
      startTime: `۱۴۰۵/۰۳/۱۲ - ${new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })}`,
      endTime: 'در حال اقدام',
      technician,
      replacementParts: replacementParts ? replacementParts.split('،') : [],
      rootCause: rootCause || 'تحت بررسی آزمایشگاه متالورژی ذوب کاوه',
      status: 'در حال اقدام'
    };

    setMaintLogs([newLog, ...maintLogs]);

    // Update equipment status to "Under Maintenance"
    setEquipments(equipments.map(eq => {
      if (eq.id === assetId) {
        return {
          ...eq,
          status: 'در حال تعمیر پیشگیرانه',
          healthScore: 75
        };
      }
      return eq;
    }));

    setFailureType('');
    setTechnician('');
    setReplacementParts('');
    setRootCause('');
  };

  const handleFinishOverhaul = (logId: string) => {
    const updatedLogs = maintLogs.map(log => {
      if (log.id === logId) {
        return {
          ...log,
          status: 'پایان یافته' as any,
          endTime: `۱۴۰۵/۰۳/۱۲ - ${new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })}`
        };
      }
      return log;
    });

    const targetLog = maintLogs.find(log => log.id === logId)!;

    // Reset equipment status to normal with full health
    setEquipments(equipments.map(eq => {
      if (eq.id === targetLog.assetId) {
        return {
          ...eq,
          status: 'آماه به کار',
          healthScore: 100,
          vibrationMmS: 1.5,
          failurePredictionDays: 60
        };
      }
      return eq;
    }));

    setMaintLogs(updatedLogs);
    alert('تجهیز مجدداً کالیبره گردید و با موفقیت به مدار تولید بازگشت.');
  };

  return (
    <div className="space-y-6">
      {/* Tab controls */}
      <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl flex flex-wrap gap-2 justify-between items-center">
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setActiveTab('sens')}
            className={`text-xs px-4 py-2 rounded-lg font-bold transition-all cursor-pointer ${
              activeTab === 'sens' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
             تری سنجه و مانیتورینگ آنلاین سنسورها
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`text-xs px-4 py-2 rounded-lg font-bold transition-all cursor-pointer ${
              activeTab === 'logs' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
             ثبت خرابی‌ها و دستورات اورهال (Maintenance Log)
          </button>
          <button
            onClick={() => setActiveTab('kpis')}
            className={`text-xs px-4 py-2 rounded-lg font-bold transition-all cursor-pointer ${
              activeTab === 'kpis' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
             تحلیل روندهای MTBF و MTTR
          </button>
        </div>

        {/* Live PLC simulation trigger */}
        {activeTab === 'sens' && (
          <button
            onClick={handleSimulatePLCSensors}
            className={`px-3 py-1.5 border rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              plcSimulating ? 'bg-rose-900/30 border-rose-500 text-rose-300 animate-pulse' : 'bg-slate-950 border-slate-700 text-slate-300 hover:text-white'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            <span>{plcSimulating ? 'شبیه‌سازی جریان PLC (روشن)' : 'شروع شبیه‌سازی سیگنال سنسور کوره'}</span>
          </button>
        )}
      </div>

      {/* Main Sections */}

      {/* SECTION 1: Equipments & PLC telemetry */}
      {activeTab === 'sens' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {equipments.map(eq => {
              const isAlert = eq.status === 'هشدار ریسک بالا' || eq.status === 'خراب';
              return (
                <div key={eq.id} className={`bg-slate-900 border p-4 rounded-xl flex flex-col justify-between gap-4 transition-all ${
                  isAlert ? 'border-amber-500 bg-amber-500/[0.02]' : 'border-slate-800'
                }`}>
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-1">
                      <div>
                        <span className="text-[10px] text-slate-500 block font-mono">{eq.code}</span>
                        <h4 className="text-xs font-black text-white leading-tight block hover:text-orange-400">{eq.name}</h4>
                      </div>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded ${
                        eq.status === 'آماه به کار' ? 'bg-emerald-500/10 text-emerald-400' :
                        eq.status === 'در حال تعمیر پیشگیرانه' ? 'bg-sky-500/10 text-sky-400' : 'bg-red-500/10 text-red-400 border border-red-500/15 animate-pulse'
                      }`}>
                        {eq.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 text-[10px] text-slate-400 pt-1.5 border-t border-slate-800/60">
                      <Cpu className="w-3.5 h-3.5 text-slate-550" />
                      <span>امتیاز سلامت: <b className="text-slate-200">{eq.healthScore}٪</b></span>
                    </div>

                    {/* Sensor stats logs */}
                    <div className="bg-slate-950 p-2 border border-slate-850 rounded-lg grid grid-cols-3 gap-1.5 text-center text-[10px]">
                      <div>
                        <span className="text-slate-500 block text-[8px]">لرزش (mm/S)</span>
                        <span className={`font-mono font-bold ${eq.vibrationMmS > 5 ? 'text-amber-400' : 'text-slate-300'}`}>{eq.vibrationMmS}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[8px]">دمای کوره</span>
                        <span className="font-mono text-slate-300 font-bold">{eq.temperatureC}°</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[8px]">جریان (Amp)</span>
                        <span className="font-mono text-slate-350">{eq.currentAmperage}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-800/40 flex justify-between items-center text-[9px] text-slate-400">
                    <span>پیشبینی وقوع خطا:</span>
                    <span className={`font-bold ${eq.failurePredictionDays < 7 ? 'text-rose-400 animate-pulse' : 'text-slate-300'}`}>
                      {eq.failurePredictionDays === 0 ? 'رخداد خطا' : `${eq.failurePredictionDays} روز دیگر`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-4">
            <h4 className="text-xs font-bold text-white flex items-center gap-1.5 pb-2.5 border-b border-slate-800">
              <Zap className="w-4 h-4 text-orange-400" />
              <span>پیشبینی هوشمند خرابی و قطعات یدکی بحرانی (AI Overhaul Planner)</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
              <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-850 space-y-1.5">
                <span className="text-orange-400 font-bold block">کوره قوس الکتریکی شماره ۱ (EAF-01):</span>
                <p className="text-[11px] text-slate-300">
                  سیستم هوشمند به علت لرزش غیرطبیعی بازوی الکترود چپ (<span className="text-orange-300 font-bold font-mono">7.2mm/S</span>)، احتمال خرابی هفتی را تا ۴ روز متوالی آینده برآورد می‌کند. تعویض قطعات در اولین پنجره خالی MRP اکیداً توصیه می‌گردد.
                </p>
                <div className="pt-1 text-[10px] text-slate-400">
                  قطعات یدکی دپو شده انبار آماده انتقال: <span className="text-slate-200 font-semibold">پنل‌های خلاء مسی، بازوی هیدرولیکی چپ کوره</span>
                </div>
              </div>
              <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-850 space-y-1.5">
                <span className="text-sky-400 font-bold block">خط تصفیه غبار خروجی کوره ذوب (FTP-02):</span>
                <p className="text-[11px] text-slate-300">
                  خرابی و توقف استارتر ترانس به علت شکستگی شفت اصلی دمپر گزارش شده است. شبیه‌ساز مهندسی نشان می‌دهد خط فیلترهای کیسه‌ای در وضعیت کاملاً غیرفعال قرار دارند.
                </p>
                <div className="pt-1 text-[10px] text-slate-400">
                  وضعیت فعلی عملیات: <span className="text-rose-400 font-bold animate-pulse">تولید متوقف (درحال تعمیر اضطراری)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: Maintenance registry log */}
      {activeTab === 'logs' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* New Maintenance log registry forms */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-xs font-bold text-white pb-3 border-b border-slate-800 flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-orange-500" />
              <span>ثبت گزارش فنی خرابی و اورهال</span>
            </h3>

            <form onSubmit={handleCreateMaintenanceLog} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">انتخاب دستگاه / تجهیزات فولادسازی</label>
                <select
                  value={assetId}
                  onChange={(e) => setAssetId(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-slate-200 border border-slate-800 rounded-lg focus:outline-none"
                >
                  {equipments.map(eq => (
                    <option key={eq.id} value={eq.id}>{eq.name} ({eq.code})</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">نوع خرابی یا سرویس پیشگیرانه</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: نشتی آب کانال کابل یا فرسودگی بلبرینگ دمپر"
                  value={failureType}
                  onChange={(e) => setFailureType(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-white border border-slate-800 rounded-lg focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">تکنسین / سوپروایزر مکانیک مسئول</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: تکنسین ارشد سعیدی"
                  value={technician}
                  onChange={(e) => setTechnician(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-white border border-slate-800 rounded-lg focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">قطعات یدکی مورد نیاز جهت ثبت (با حرف «،» جدا کنید)</label>
                <input
                  type="text"
                  placeholder="مثال: روتور هیدرولیک، گریس پرز آلمانی"
                  value={replacementParts}
                  onChange={(e) => setReplacementParts(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-white border border-slate-800 rounded-lg focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">علت ریشه‌ای خرابی (جهت مسدودسازی رخداد مکرر)</label>
                <textarea
                  rows={2}
                  placeholder="نفوذ گرد چدن داخل سیلندر یا رسوب زیاد سختی آب خلیج فارس..."
                  value={rootCause}
                  onChange={(e) => setRootCause(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-white border border-slate-800 rounded-lg focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-lg transition-colors"
              >
                صدور برگه دستور کار تعمیرات
              </button>
            </form>
          </div>

          {/* Table representing maintenance operations database logs */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-4 space-y-4">
            <div className="border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-white">سردستور فعال تعمیرات پیشگیرانه و سوابق خرابی</span>
            </div>

            <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
              {maintLogs.map(log => (
                <div key={log.id} className="p-4 bg-slate-950 rounded-xl border border-slate-850 space-y-2.5">
                  <div className="flex justify-between items-start gap-1">
                    <div>
                      <span className="text-[9px] text-orange-400 font-bold block">{log.assetName}</span>
                      <h4 className="text-xs font-bold text-white mt-1">{log.failureType}</h4>
                    </div>
                    <span className={`text-[9px] px-2 py-0.5 rounded ${
                      log.status === 'پایان یافته' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400 border border-red-500/15 animate-pulse'
                    }`}>
                      {log.status}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-350 pr-4 italic leading-relaxed">ریشه فنی خرابی: {log.rootCause}</p>

                  <div className="grid grid-cols-2 gap-3 text-[10px] text-slate-400 border-t border-slate-850 pt-2.5 bg-slate-900/40 p-2 rounded-lg">
                    <div>آغاز توقف: <span className="text-slate-200 font-mono font-bold">{log.startTime}</span></div>
                    <div>تکنسین مأمور: <span className="text-slate-200 font-medium">{log.technician}</span></div>
                    {log.replacementParts.length > 0 && (
                      <div className="col-span-2 text-[9px] text-slate-500 border-t border-slate-800 pt-1.5">
                        قطعات تعویضی: <span className="text-slate-300">{log.replacementParts.join('، ')}</span>
                      </div>
                    )}
                  </div>

                  {log.status === 'در حال اقدام' && (
                    <button
                      onClick={() => handleFinishOverhaul(log.id)}
                      className="w-full py-1.5 bg-emerald-600/20 hover:bg-emerald-655 border border-emerald-500/30 text-emerald-300 hover:text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
                    >
                      ثبت اتمام تعمیر کالیبراسیون و بازگشت به خط تولید
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: Dynamic MTBF & MTTR Trend tracking */}
      {activeTab === 'kpis' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="border-b border-slate-800 pb-2">
            <h3 className="text-xs font-bold text-white uppercase">شاخص بورد قابلیت اطمینان (Reliability MTBF / MTTR Indicators)</h3>
            <p className="text-[10px] text-slate-400 mt-1">تطبیق کارایی و قابلیت اطمینان بر اساس فاکتور اورهال‌های فصلی کاوه</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {equipments.map(eq => (
              <div key={eq.id} className="bg-slate-950 p-4 rounded-xl border border-slate-850 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <span className="text-[9px] text-slate-500 font-mono block">{eq.code}</span>
                  <span className="text-xs font-black text-white hover:text-orange-400 block leading-tight">{eq.name}</span>

                  <div className="grid grid-cols-2 gap-2 text-center text-[10px] text-slate-400 pt-2 border-t border-slate-800/60">
                    <div className="bg-slate-900/50 p-1.5 rounded">
                      <span className="text-[8px] text-slate-500 block">شاخص MTBF</span>
                      <span className="text-slate-100 font-bold font-mono text-xs">{eq.mtbfHours} ساعت</span>
                    </div>
                    <div className="bg-slate-900/50 p-1.5 rounded">
                      <span className="text-[8px] text-slate-500 block">شاخص MTTR</span>
                      <span className="text-slate-100 font-bold font-mono text-xs">{eq.mttrHours} ساعت</span>
                    </div>
                  </div>
                </div>

                <div className="text-[10px] text-slate-450 border-t border-slate-850/60 pt-2">
                  <span>نرخ تعمیر‌پذیری (انحراف کارائی): </span>
                  <span className="text-orange-450 font-bold">بسیار عالی {(eq.mtbfHours / (eq.mtbfHours + eq.mttrHours) * 100).toFixed(1)}٪</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
