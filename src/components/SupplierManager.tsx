/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Supplier, SCMContract } from '../types';
import { initialSuppliers, initialSCMContracts, initialMaterialPrices } from '../data';
import {
  FileText, Star, ShieldAlert, Award, TrendingUp, Sparkles, Plus, CheckCircle, HelpCircle,
  Clock, DollarSign, RefreshCw, Layers, Sliders, ChevronLeft, MapPin, Mail, Phone, ExternalLink
} from 'lucide-react';

export function SupplierManager() {
  const [suppliers, setSuppliers] = useState<Supplier[]>(() => {
    const stored = localStorage.getItem('sks-suppliers');
    return stored ? JSON.parse(stored) : initialSuppliers;
  });
  const [contracts, setContracts] = useState<SCMContract[]>(() => {
    const stored = localStorage.getItem('sks-contracts');
    return stored ? JSON.parse(stored) : initialSCMContracts;
  });
  const [selectedSupplierId, setSelectedSupplierId] = useState<string>(() => {
    const sId = localStorage.getItem('sks-selected-supplier-id');
    const storedSups = localStorage.getItem('sks-suppliers');
    const supsList = storedSups ? JSON.parse(storedSups) : initialSuppliers;
    return sId && sId !== 'undefined' ? sId : (supsList[0]?.id || initialSuppliers[0].id);
  });

  React.useEffect(() => {
    localStorage.setItem('sks-suppliers', JSON.stringify(suppliers));
  }, [suppliers]);

  React.useEffect(() => {
    localStorage.setItem('sks-contracts', JSON.stringify(contracts));
  }, [contracts]);

  React.useEffect(() => {
    if (selectedSupplierId) {
      localStorage.setItem('sks-selected-supplier-id', selectedSupplierId);
    }
  }, [selectedSupplierId]);

  // Form states for a new supplier
  const [name, setName] = useState('');
  const [type, setType] = useState<'داخلی' | 'خارجی'>('داخلی');
  const [mainMaterial, setMainMaterial] = useState('');
  const [otifRate, setOtifRate] = useState(85);
  const [qualityRate, setQualityRate] = useState(85);
  const [priceRate, setPriceRate] = useState(85);
  const [responseRate, setResponseRate] = useState(85);
  const [complianceRate, setComplianceRate] = useState(90);
  const [manager, setManager] = useState('');
  const [refPhone, setRefPhone] = useState('');

  // SCM new contract form states
  const [showContractModal, setShowContractModal] = useState(false);
  const [conNumber, setConNumber] = useState('KSC-SCM-05-905');
  const [conSupId, setConSupId] = useState(initialSuppliers[0].id);
  const [conTitle, setConTitle] = useState('');
  const [conQty, setConQty] = useState(25000);
  const [conPrice, setConPrice] = useState(15000000);

  const activeSupplier = suppliers.find(s => s.id === selectedSupplierId) || suppliers[0];

  const calculateScore = (s: Partial<Supplier>) => {
    const otif = s.otifRate || 80;
    const qual = s.qualityRate || 80;
    const pri = s.priceRate || 80;
    const resp = s.responseRate || 80;
    const comp = s.complianceRate || 80;
    // Weighted core formula: SCM auto assessment
    return Number(((otif * 0.3) + (qual * 0.25) + (pri * 0.2) + (resp * 0.1) + (comp * 0.15)).toFixed(1));
  };

  const handleAddSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !mainMaterial) return;

    const partial: Partial<Supplier> = {
      otifRate,
      qualityRate,
      priceRate,
      responseRate,
      complianceRate
    };

    const score = calculateScore(partial);
    const riskStatus = score < 70 ? 'بحرانی' : score < 85 ? 'ریسک متوسط' : 'کم ریسک';
    const riskReasons = score < 70 ? ['امتیاز ارزیابی کیفی پایین‌تر از استانداردهای ذوب کاوه', 'عدم هماهنگی کامل زمان تحویل جاده‌ای'] : [];

    const newSup: Supplier = {
      id: `sup-${Date.now()}`,
      name,
      type,
      mainMaterial,
      certifications: ['ISO 9001', 'ISO 28000'],
      otifRate,
      qualityRate,
      priceRate,
      responseRate,
      complianceRate,
      overallScore: score,
      riskStatus,
      riskReasons,
      collaborationsCount: 1,
      managerName: manager || 'واحد بازرگانی',
      refPhone: refPhone || '۰۲۱-۸۸۸۸۰۰۰۰'
    };

    setSuppliers([...suppliers, newSup]);
    setSelectedSupplierId(newSup.id);
    setName('');
    setMainMaterial('');
    setManager('');
    setRefPhone('');
  };

  const handleAddContract = (e: React.FormEvent) => {
    e.preventDefault();
    const sup = suppliers.find(s => s.id === conSupId) || suppliers[0];
    const newCon: SCMContract = {
      id: `con-${Date.now()}`,
      contractNumber: conNumber,
      supplierId: conSupId,
      supplierName: sup.name,
      title: conTitle,
      materialType: sup.mainMaterial,
      quantityTons: conQty,
      pricePerTonIrr: conPrice,
      startDate: '۱۴۰۵/۰۳/۱۲',
      endDate: '۱۴۰۵/۱۲/۲9',
      status: 'فعال',
      guaranteeAmountIrr: conQty * conPrice * 0.1, // ۱۰ درصد حسن انجام تعهدات
      paymentTerms: 'پرداخت نقد و ال‌سی ۳۰ روزه'
    };
    setContracts([...contracts, newCon]);
    setShowContractModal(false);
    setConTitle('');
  };

  return (
    <div className="space-y-6">
      {/* Module Title */}
      <div className="p-5 bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-orange-500 animate-pulse" />
            <span>مدیریت هوشمند تامین‌کنندگان کالا (SMART PROCUREMENT - SCM)</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            سیستم ارزیابی عملکرد لحظه‌ای تامین، تحلیل ریسک انحصار زنجیره و بازوی تصمیم‌یار بورس کالا
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowContractModal(true)}
            className="px-3.5 py-1.5 bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>ثبت قرارداد تامین جدید</span>
          </button>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Column 1: Suppliers List & Registration Form */}
        <div className="space-y-6">
          {/* Suppliers List */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <div className="p-4 bg-slate-800/20 border-b border-slate-800 flex justify-between items-center">
              <span className="text-xs font-bold text-white">پروفایل هوشمند تامین‌کنندگان</span>
              <span className="text-[10px] bg-slate-950 text-slate-400 border border-slate-800 px-2 py-0.5 rounded-full font-mono">
                {suppliers.length} مورد فعال
              </span>
            </div>
            <div className="divide-y divide-slate-800 max-h-[350px] overflow-y-auto">
              {suppliers.map((item) => {
                const isSelected = item.id === selectedSupplierId;
                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedSupplierId(item.id)}
                    className={`p-3.5 cursor-pointer transition-all flex justify-between items-center gap-2 ${
                      isSelected ? 'bg-orange-600/10 border-r-4 border-orange-500' : 'hover:bg-slate-800/30'
                    }`}
                  >
                    <div>
                      <span className="text-xs font-bold text-white block">{item.name}</span>
                      <span className="text-[10px] text-slate-400 block mt-1">
                        تامین: <span className="text-slate-300 font-semibold">{item.mainMaterial}</span> ({item.type})
                      </span>
                    </div>
                    <div className="text-left flex flex-col items-end gap-1.5">
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${
                        item.riskStatus === 'کم ریسک' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                        item.riskStatus === 'ریسک متوسط' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                        'bg-red-500/10 text-red-400 border border-red-500/20 animate-pulse'
                      }`}>
                        {item.riskStatus}
                      </span>
                      <div className="flex items-center gap-0.5 font-mono text-[10px] text-orange-400 font-bold">
                        <span>{item.overallScore}</span>
                        <Star className="w-3 h-3 fill-orange-400 stroke-none" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* New Supplier Register Form */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4.5 space-y-4">
            <h3 className="text-xs font-bold text-white flex items-center gap-1.5 border-b border-slate-800 pb-3">
              <Plus className="w-4 h-4 text-orange-500" />
              <span>پیش‌ثبت‌نام تامین‌کننده جدید</span>
            </h3>

            <form onSubmit={handleAddSupplier} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 block font-medium">نام شرکت / معدن</label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: سنگ آهن بافق"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-2.5 py-2 bg-slate-950 text-xs text-white border border-slate-800 rounded-md focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 block font-medium">ماده تامین اصلی</label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: گندله سنگ آهن"
                    value={mainMaterial}
                    onChange={(e) => setMainMaterial(e.target.value)}
                    className="w-full px-2.5 py-2 bg-slate-950 text-xs text-white border border-slate-800 rounded-md focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 block font-medium">موقعیت جغرافیایی</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as 'داخلی' | 'خارجی')}
                    className="w-full px-2 py-2 bg-slate-950 text-xs border border-slate-800 rounded-md text-slate-300"
                  >
                    <option value="داخلی">داخلی (بورس کلا/معدنی)</option>
                    <option value="خارجی">وارداتی (خارجی)</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 block font-medium">مدیر فروش تامین‌کننده</label>
                  <input
                    type="text"
                    placeholder="آقای کرمی"
                    value={manager}
                    onChange={(e) => setManager(e.target.value)}
                    className="w-full px-2.5 py-2 bg-slate-950 text-xs text-white border border-slate-800 rounded-md focus:outline-none"
                  />
                </div>
              </div>

              {/* Sliders for Scorecard Initial simulation values */}
              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-2.5">
                <span className="text-[10px] font-bold text-slate-400 block">ارزیابی عملکرد اولیه (تست کیفیت و قیمت):</span>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[9px] text-slate-400">
                    <span>تحویل به موقع (OTIF)</span>
                    <span className="text-orange-400 font-bold">{otifRate}٪</span>
                  </div>
                  <input type="range" min="40" max="100" value={otifRate} onChange={(e) => setOtifRate(Number(e.target.value))} className="w-full accent-orange-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer" />
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[9px] text-slate-400">
                    <span>کنترل کیفیت بار</span>
                    <span className="text-sky-400 font-bold">{qualityRate}٪</span>
                  </div>
                  <input type="range" min="40" max="100" value={qualityRate} onChange={(e) => setQualityRate(Number(e.target.value))} className="w-full accent-sky-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">شماره تماس دفتر بازرگانی</label>
                <input
                  type="text"
                  placeholder="۰۲۱-۸۸۸۸۰۰۰۰"
                  value={refPhone}
                  onChange={(e) => setRefPhone(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-xs text-white border border-slate-800 rounded-md focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs rounded-md transition-colors"
                id="reg-supplier-btn"
              >
                ثبت پرونده و ذخیره در کلوپ شرکاء
              </button>
            </form>
          </div>
        </div>

        {/* Column 2: Detailed Smart Scorecard & Risk Alert Panel */}
        <div className="lg:col-span-2 space-y-6">

          {/* Big Details Scorecard Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-5">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-800 pb-4 gap-4">
              <div>
                <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold ${activeSupplier.type === 'داخلی' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'bg-fuchsia-500/10 text-fuchsia-400 border border-fuchsia-200/20'}`}>
                   تامین‌کننده {activeSupplier.type}
                </span>
                <h3 className="text-base font-black text-white mt-1.5">{activeSupplier.name}</h3>
                <span className="text-[11px] text-slate-400 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                   تلفن هماهنگی: {activeSupplier.refPhone} | رابط فروش: {activeSupplier.managerName}
                </span>
              </div>
              <div className="bg-slate-950 px-4 py-3 border border-slate-800 rounded-xl text-center flex items-center gap-3">
                <div className="text-right">
                  <span className="text-[9px] text-slate-500 block leading-tight">پروفایل خودکار</span>
                  <span className="text-xs font-black text-white">Auto-Scorecard</span>
                </div>
                <div className="text-2xl font-black text-orange-500 font-mono">
                  {calculateScore(activeSupplier)}
                </div>
              </div>
            </div>

            {/* Performance Indicators Grid (Auto-Scorecard) */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-white flex items-center gap-1">
                <Award className="w-4 h-4 text-orange-500" />
                <span>محاسبه خودکار شاخصهای انطباق با ایزو ۲۸۰۰۰ و کیفیت محصول</span>
              </h4>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <div className="bg-slate-950 p-3 border border-slate-800/80 rounded-lg text-center space-y-1">
                  <span className="text-[10px] text-slate-500 block">تحویل به موقع (OTIF)</span>
                  <span className="text-sm font-bold text-emerald-400 font-mono">{activeSupplier.otifRate}٪</span>
                  <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-emerald-400 h-full" style={{ width: `${activeSupplier.otifRate}%` }} />
                  </div>
                </div>
                <div className="bg-slate-950 p-3 border border-slate-800/80 rounded-lg text-center space-y-1">
                  <span className="text-[10px] text-slate-500 block">کیفیت متالورژیکی</span>
                  <span className="text-sm font-bold text-sky-400 font-mono">{activeSupplier.qualityRate}٪</span>
                  <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-sky-400 h-full" style={{ width: `${activeSupplier.qualityRate}%` }} />
                  </div>
                </div>
                <div className="bg-slate-950 p-3 border border-slate-800/80 rounded-lg text-center space-y-1">
                  <span className="text-[10px] text-slate-500 block">تناسب قیمت پیشنهادی</span>
                  <span className="text-sm font-bold text-orange-400 font-mono">{activeSupplier.priceRate}٪</span>
                  <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-orange-400 h-full" style={{ width: `${activeSupplier.priceRate}%` }} />
                  </div>
                </div>
                <div className="bg-slate-950 p-3 border border-slate-800/80 rounded-lg text-center space-y-1">
                  <span className="text-[10px] text-slate-500 block">زمان پاسخگویی دفتری</span>
                  <span className="text-sm font-bold text-purple-400 font-mono">{activeSupplier.responseRate}٪</span>
                  <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-purple-400 h-full" style={{ width: `${activeSupplier.responseRate}%` }} />
                  </div>
                </div>
                <div className="bg-slate-950 p-3 border border-slate-800/80 rounded-lg text-center space-y-1">
                  <span className="text-[10px] text-slate-500 block">انطباق ISO 28000</span>
                  <span className="text-sm font-bold text-rose-400 font-mono">{activeSupplier.complianceRate}٪</span>
                  <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-rose-400 h-full" style={{ width: `${activeSupplier.complianceRate}%` }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Risk Alert Sector */}
            <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
              <span className="text-xs font-bold text-red-400 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-500 animate-bounce" />
                <span>شناسایی خودکار ریسکهای زنجیره تامین (Risk Alert Monitor)</span>
              </span>

              {activeSupplier.riskStatus === 'کم ریسک' ? (
                <div className="p-3 bg-emerald-500/5 border border-emerald-500/20 text-emerald-400 text-xs rounded-lg flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>شاخص سلامت تامین پایدار است. ریسک توقف یا دیرکرد متالورژیکی به فاز ذوب کوره گزارش نشده است.</span>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="p-3 bg-rose-500/5 border border-rose-500/25 text-rose-400 text-xs rounded-lg space-y-1.5">
                    <span className="font-bold text-rose-300 block">⚠️ هشدارهای ثبت شده و جاری سیستم:</span>
                    <ul className="list-disc pr-4 space-y-1">
                      {activeSupplier.riskReasons.map((reason, i) => (
                        <li key={i}>{reason}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Simulate Notifications Delivery */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      onClick={() => alert(`پیامک اضطراری به مدیر زنجیره تامین و کارشناس ذوب ابلاغ شد:\n[فولاد کاوه] ریسک بحرانی در تامین کالا توسط شرکت "${activeSupplier.name}" شناسایی شد.`)}
                      className="text-[10px] px-2.5 py-1.5 bg-rose-600/10 hover:bg-rose-600/25 border border-rose-500/30 text-rose-300 rounded transitions-colors cursor-pointer"
                    >
                       ارسال پیامک هشدار متمرکز
                    </button>
                    <button
                      onClick={() => alert(`ایمیل فوری صادر گردید به آدرس: ${activeSupplier.refPhone ? 'procurement@southkaveh.ir' : ''}`)}
                      className="text-[10px] px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/60 rounded transitions-colors cursor-pointer"
                    >
                      ایمیل اخطار فنی به سوپروایزر
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Price Advisor Simulation UI (Prophet/LSTM Trend Engine) */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-bold text-white flex items-center gap-1">
                  <TrendingUp className="w-4 h-4 text-orange-500" />
                  <span>دستیار پیشنهاد قیمت مواد اولیه (Price Advisor - Prophet/LSTM Mode)</span>
                </h4>
                <span className="text-[10px] text-slate-500">بروزرسانی روزانه فید قیمت گندله و قراضه</span>
              </div>

              {/* Price Advisor Box Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-4">
                  <span className="text-[10px] text-slate-400 block font-semibold">نمودار روند نوسان نرخ داخلی مواد معدنی (سی کاندید - ریال/کیلوگرم)</span>
                  {/* Small Beautiful Custom SVG representing the time-series chart */}
                  <div className="h-28 w-full relative flex items-end justify-between px-3 border-b border-l border-slate-800 pb-2">
                    <div className="absolute left-1 top-2 text-[8px] text-slate-600">۲۰۰k</div>
                    <div className="absolute left-1 top-10 text-[8px] text-slate-600">۱۵۰k</div>
                    <div className="absolute left-1 top-20 text-[8px] text-slate-600">۱۰۰k</div>

                    {/* Columns representing trend */}
                    <div className="flex flex-col items-center gap-1 w-12 text-center pointer-events-none">
                      <div className="text-[8px] text-slate-400 font-mono">142,000</div>
                      <div className="w-4 bg-slate-800/80 rounded-t h-12" />
                      <span className="text-[8px] text-slate-500">اسفند</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 w-12 text-center pointer-events-none">
                      <div className="text-[8px] text-slate-400 font-mono">145,000</div>
                      <div className="w-4 bg-slate-800/80 rounded-t h-14" />
                      <span className="text-[8px] text-slate-500">فروردین</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 w-12 text-center pointer-events-none">
                      <div className="text-[8px] text-slate-400 font-mono">151,000</div>
                      <div className="w-4 bg-slate-800/80 rounded-t h-16" />
                      <span className="text-[8px] text-slate-500">اردیبهشت</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 w-12 text-center pointer-events-none">
                      <div className="text-[8px] text-orange-400 font-mono font-bold">156,000</div>
                      <div className="w-4 bg-orange-600/40 border-t-2 border-orange-500 rounded-t h-20 animate-pulse" />
                      <span className="text-[8px] text-orange-300">خرداد(جاری)</span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-[10px] text-orange-400 font-bold flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>پیشبینی LSTM بورس کالا</span>
                    </span>
                    <p className="text-[10px] text-slate-300 leading-relaxed">
                       قیمت شلاکه و آهن اسفنجی در بازار هرمزگان تا ۲۰ روز آینده روند **صعودی ملایم** حدود ۳ درصد خواهد داشت.
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-800/60">
                    <span className="text-[9px] text-slate-500 block">سیگنال خرید پیشنهادی دستیار:</span>
                    <span className="text-xs font-black text-emerald-400">🔥 بخر (اکیداً تا پایان ماه جاری)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contracts details sub-module */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-white flex items-center gap-1">
                <FileText className="w-4 h-4 text-orange-500" />
                <span>قراردادهای معتبر بازرگانی با {activeSupplier.name}</span>
              </h4>

              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="bg-slate-950 text-slate-400 text-[10px] uppercase border-b border-slate-800">
                      <th className="p-2.5">شماره قرارداد</th>
                      <th className="p-2.5">عنوان تعهد</th>
                      <th className="p-2.5">حجم (تن)</th>
                      <th className="p-2.5">ارزش کل (ریال)</th>
                      <th className="p-2.5">مهلت انقضاء</th>
                      <th className="p-2.5">وضعیت</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {contracts.filter(c => c.supplierId === activeSupplier.id).map((c) => (
                      <tr key={c.id} className="hover:bg-slate-800/10 text-[11px]">
                        <td className="p-2.5 font-mono text-slate-300">{c.contractNumber}</td>
                        <td className="p-2.5 font-semibold text-slate-100">{c.title}</td>
                        <td className="p-2.5 font-mono text-slate-300">{c.quantityTons.toLocaleString()}</td>
                        <td className="p-2.5 font-mono text-slate-400">{(c.quantityTons * c.pricePerTonIrr).toLocaleString()} ریال</td>
                        <td className="p-2.5 text-slate-400">{c.endDate}</td>
                        <td className="p-2.5">
                          <span className={`px-1.5 py-0.5 rounded text-[9px] ${
                            c.status === 'فعال' ? 'bg-emerald-500/10 text-emerald-400' :
                            c.status === 'در حال انقضا' ? 'bg-amber-500/10 text-amber-400' : 'bg-red-500/10 text-red-500'
                          }`}>
                            {c.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {contracts.filter(c => c.supplierId === activeSupplier.id).length === 0 && (
                      <tr>
                        <td colSpan={6} className="p-4 text-center text-slate-500 text-[10px]">هیچ قرارداد موثر یا فعالی با این تامین‌کننده یافت نشد.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Contract Registration Modal */}
      {showContractModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-4">
            <h3 className="text-sm font-black text-white pb-2 border-b border-slate-800">ثبت رسمی قرارداد خرید و زنجیره تامین کالا</h3>

            <form onSubmit={handleAddContract} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 block font-semibold">شماره قرارداد بین المللی/داخلی</label>
                  <input
                    type="text"
                    required
                    value={conNumber}
                    onChange={(e) => setConNumber(e.target.value)}
                    className="w-full px-2.5 py-2 bg-slate-950 text-white border border-slate-800 rounded focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 block font-semibold">انتخاب تامین‌کننده مصوب</label>
                  <select
                    value={conSupId}
                    onChange={(e) => setConSupId(e.target.value)}
                    className="w-full px-2 py-2 bg-slate-950 border border-slate-800 rounded font-semibold text-slate-300 focus:outline-none"
                  >
                    {suppliers.map(s => (
                      <option key={s.id} value={s.id}>{s.name} ({s.mainMaterial})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-semibold">شرح یا پیوست قرارداد</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: تامین ۵۰ هزار تن سنگ گندله ۶۸ درصد با عیار ثابت"
                  value={conTitle}
                  onChange={(e) => setConTitle(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-white border border-slate-800 rounded focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 block font-semibold">تناژ کل درخواستی (تن)</label>
                  <input
                    type="number"
                    required
                    value={conQty}
                    onChange={(e) => setConQty(Number(e.target.value))}
                    className="w-full px-2.5 py-2 bg-slate-950 text-white border border-slate-800 rounded focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 block font-semibold">قیمت تسویه بورس (ریال برای هر تن)</label>
                  <input
                    type="number"
                    required
                    value={conPrice}
                    onChange={(e) => setConPrice(Number(e.target.value))}
                    className="w-full px-2.5 py-2 bg-slate-950 text-white border border-slate-800 rounded focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-3 border-t border-slate-850">
                <button
                  type="button"
                  onClick={() => setShowContractModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded"
                >
                  انصراف دفتری
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded"
                >
                  ثبت قرارداد و ابلاغ مالی
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
