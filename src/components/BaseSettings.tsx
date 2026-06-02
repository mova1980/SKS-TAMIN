/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Coins, TrendingUp, Globe, Building2, Truck, Wrench, Settings, Plus,
  Trash2, Edit3, Save, Cpu, Radio, Check, CheckCircle, AlertTriangle,
  Database, Sliders, X, Activity, DollarSign, Calendar, Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Supplier, Equipment } from '../types';
import { initialSuppliers, initialEquipments } from '../data';

// --- Interfaces for Base Settings ---
export interface CurrencySetting {
  id: string;
  code: string;
  name: string;
  rateIrr: number; // Exchange rate to Persian Rial
  country: string;
  status: 'فعال' | 'غیرفعال';
}

export interface DriverSetting {
  id: string;
  name: string;
  phone: string;
  truckPlate: string;
  carrier: string;
  gpsDeviceId: string;
  status: 'فعال' | 'آماده‌به‌خدمت' | 'مرخصی';
}

export interface SystemConfig {
  corporateName: string;
  fiscalYear: string;
  plcHubIp: string;
  databaseEndpoint: string;
  syncIntervalSeconds: number;
  aiWeighting: number; // percentage confidence penalty
  enforceGpsAlerts: boolean;
  defaultCurrencyCode: string;
}

export function BaseSettings() {
  const [activeSubTab, setActiveSubTab] = useState<'currencies' | 'suppliers' | 'drivers' | 'sensors' | 'general'>('currencies');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // --- 1. Currencies State ---
  const [currencies, setCurrencies] = useState<CurrencySetting[]>(() => {
    const stored = localStorage.getItem('sks-currencies');
    if (stored) return JSON.parse(stored);
    return [
      { id: 'cur-1', code: 'USD', name: 'دلار آمریکا', rateIrr: 620000, country: 'ایالات متحده (دوال)', status: 'فعال' },
      { id: 'cur-2', code: 'EUR', name: 'یورو اتحادیه اروپا', rateIrr: 672000, country: 'منطقه یورو (صنعتی)', status: 'فعال' },
      { id: 'cur-3', code: 'AED', name: 'درهم امارات متحده عربی', rateIrr: 169000, country: 'امارات متحده عربی', status: 'فعال' },
      { id: 'cur-4', code: 'CNY', name: 'یوان چین شین‌سنگ', rateIrr: 85500, country: 'جمهوری خلق چین', status: 'فعال' },
      { id: 'cur-5', code: 'INR', name: 'روپیه هند کاپارا', rateIrr: 7450, country: 'هندوستان (تجارت فرومنگنز)', status: 'فعال' }
    ];
  });

  // Currency Form State
  const [newCurrency, setNewCurrency] = useState<Partial<CurrencySetting>>({
    code: '', name: '', rateIrr: 0, country: '', status: 'فعال'
  });
  const [editCurrencyId, setEditCurrencyId] = useState<string | null>(null);

  // FX conversion calculator state
  const [calcAmount, setCalcAmount] = useState<number>(1000);
  const [calcSource, setCalcSource] = useState<string>('USD');

  // --- 2. Suppliers State (linked with SupplierManager) ---
  const [suppliers, setSuppliers] = useState<Supplier[]>(() => {
    const stored = localStorage.getItem('sks-suppliers');
    return stored ? JSON.parse(stored) : initialSuppliers;
  });

  const [newSupplier, setNewSupplier] = useState<Partial<Supplier>>({
    name: '', type: 'داخلی', mainMaterial: '', managerName: '', refPhone: '', riskStatus: 'کم ریسک', overallScore: 85
  });
  const [editSupplierId, setEditSupplierId] = useState<string | null>(null);

  // --- 3. Drivers State (linked with LogisticsTracker) ---
  const [drivers, setDrivers] = useState<DriverSetting[]>(() => {
    const stored = localStorage.getItem('sks-drivers');
    if (stored) return JSON.parse(stored);
    return [
      { id: 'drv-1', name: 'جواد رنجبر', phone: '۰۹۱۷۵۵۵۰۱۴۷', truckPlate: '۳۲ ع ۸۹۴ ایران ۸۴', carrier: 'لجستیک ترابری خلیج فارس', gpsDeviceId: 'GPS-SKS-9302', status: 'فعال' },
      { id: 'drv-2', name: 'محسن کمالی', phone: '۰۹۱۱۲۲۲۳۳۴۴', truckPlate: '۱۱ ب ۵۶۲ ایران ۲۲', carrier: 'امپراتوری حمل کاوه سیر قشم', gpsDeviceId: 'GPS-SKS-9315', status: 'فعال' },
      { id: 'drv-3', name: 'حسن عباسی', phone: '۰۹۳۵۱۲۳۴۵۶۷', truckPlate: '۷۴ د ۹۸۷ ایران ۷۲', carrier: 'ترابری جنوب غربی اروند', gpsDeviceId: 'GPS-SKS-9319', status: 'در حال دریافت تقویم...' } as unknown as DriverSetting,
      { id: 'drv-4', name: 'غلام مهدوی', phone: '۰۹۱۷۸۷۶۵۴۳۲', truckPlate: '۸۳ ج ۸۱۲ ایران ۸۴', carrier: 'لجستیک ترابری خلیج فارس', gpsDeviceId: 'GPS-SKS-9325', status: 'فعال' },
      { id: 'drv-5', name: 'کریم مرادی', phone: '۰۹۱۲۵۴۳۷۸۹۰', truckPlate: '۱۷ ل ۵۲۴ ایران ۸۴', carrier: 'ناوگان سنگین بندرعباس', gpsDeviceId: 'GPS-SKS-8400', status: 'آماده‌به‌خدمت' }
    ];
  });

  const [newDriver, setNewDriver] = useState<Partial<DriverSetting>>({
    name: '', phone: '', truckPlate: '', carrier: '', gpsDeviceId: '', status: 'فعال'
  });
  const [editDriverId, setEditDriverId] = useState<string | null>(null);

  // --- 4. Equipments & Sensors State (linked with PredictiveMaintenance) ---
  const [equipments, setEquipments] = useState<Equipment[]>(() => {
    const stored = localStorage.getItem('sks-equipments');
    return stored ? JSON.parse(stored) : initialEquipments;
  });

  const [editEquipmentId, setEditEquipmentId] = useState<string | null>(null);
  const [tempVibThreshold, setTempVibThreshold] = useState<number>(5.0);
  const [tempTempThreshold, setTempTempThreshold] = useState<number>(1600);
  const [tempAmpThreshold, setTempAmpThreshold] = useState<number>(50000);

  // --- 5. General ERP Config State ---
  const [systemConfig, setSystemConfig] = useState<SystemConfig>(() => {
    const stored = localStorage.getItem('sks-system-config');
    if (stored) return JSON.parse(stored);
    return {
      corporateName: 'فولاد کاوه جنوب کیش',
      fiscalYear: '۱۴۰۵ (سال جهش تولید با مشارکت ملی)',
      plcHubIp: '192.168.42.100:502',
      databaseEndpoint: 'oracle-cluster.kaveh.local:1521/prod',
      syncIntervalSeconds: 30,
      aiWeighting: 95,
      enforceGpsAlerts: true,
      defaultCurrencyCode: 'IRR'
    };
  });

  // Save each major list to localStorage when changed
  useEffect(() => {
    localStorage.setItem('sks-currencies', JSON.stringify(currencies));
  }, [currencies]);

  useEffect(() => {
    localStorage.setItem('sks-suppliers', JSON.stringify(suppliers));
  }, [suppliers]);

  useEffect(() => {
    localStorage.setItem('sks-drivers', JSON.stringify(drivers));
  }, [drivers]);

  useEffect(() => {
    localStorage.setItem('sks-equipments', JSON.stringify(equipments));
  }, [equipments]);

  useEffect(() => {
    localStorage.setItem('sks-system-config', JSON.stringify(systemConfig));
  }, [systemConfig]);

  // Quick toast notification trigger
  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // -----------------------------------------------------------------
  // Form Submission Handlers
  // -----------------------------------------------------------------

  // 1. Currencies
  const handleSaveCurrency = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCurrency.code || !newCurrency.name || !newCurrency.rateIrr) {
      showToast('❌ لطفا تمامی فیلدهای الزامی ارز را تکمیل فرمایید.');
      return;
    }

    if (editCurrencyId) {
      setCurrencies(prev => prev.map(c => c.id === editCurrencyId ? { ...c, ...newCurrency } as CurrencySetting : c));
      setEditCurrencyId(null);
      showToast(`✅ ارز ${newCurrency.code} با موفقیت ویرایش شد.`);
    } else {
      const added: CurrencySetting = {
        id: `cur-${Date.now()}`,
        code: newCurrency.code.toUpperCase(),
        name: newCurrency.name,
        rateIrr: Number(newCurrency.rateIrr),
        country: newCurrency.country || 'بین‌المللی',
        status: newCurrency.status as 'فعال' | 'غیرفعال' || 'فعال'
      };
      setCurrencies(prev => [...prev, added]);
      showToast(`✅ ارز جدید ${added.code} با نرخ برابری پایه تعریف گردید.`);
    }

    // Reset Form
    setNewCurrency({ code: '', name: '', rateIrr: 0, country: '', status: 'فعال' });
  };

  const handleEditCurrency = (curr: CurrencySetting) => {
    setEditCurrencyId(curr.id);
    setNewCurrency(curr);
  };

  const handleDeleteCurrency = (id: string, code: string) => {
    setCurrencies(prev => prev.filter(c => c.id !== id));
    showToast(`🗑️ ارز ${code} از سیستم پایه حذف گردید.`);
  };

  // 2. Suppliers
  const handleSaveSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSupplier.name || !newSupplier.mainMaterial) {
      showToast('❌ اطلاعات نام و ماده اصلی تامین‌کننده الزامی است.');
      return;
    }

    if (editSupplierId) {
      setSuppliers(prev => prev.map(s => s.id === editSupplierId ? { ...s, ...newSupplier } as Supplier : s));
      setEditSupplierId(null);
      showToast(`✅ پرو فایل تامین‌کننده ${newSupplier.name} با موافقت ویرایش مجدد شد.`);
    } else {
      const added: Supplier = {
        id: `sup-${Date.now()}`,
        name: newSupplier.name,
        type: newSupplier.type || 'داخلی',
        mainMaterial: newSupplier.mainMaterial,
        certifications: ['تاییدیه صلاحیت اولیه سیستم ERP'],
        otifRate: 85,
        qualityRate: 85,
        priceRate: 85,
        responseRate: 85,
        complianceRate: 90,
        overallScore: Number(newSupplier.overallScore) || 85,
        riskStatus: newSupplier.riskStatus as 'کم ریسک' || 'کم ریسک',
        riskReasons: [],
        collaborationsCount: 1,
        managerName: newSupplier.managerName || 'نامشخص',
        refPhone: newSupplier.refPhone || '۰۲۱-۰۰۰۰۰۰۰'
      };
      setSuppliers(prev => [...prev, added]);
      showToast(`✅ تامین‌کننده ${added.name} در فهرست پایه اتوماسیون ثبت شد.`);
    }

    setNewSupplier({ name: '', type: 'داخلی', mainMaterial: '', managerName: '', refPhone: '', riskStatus: 'کم ریسک', overallScore: 85 });
  };

  // 3. Drivers
  const handleSaveDriver = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDriver.name || !newDriver.truckPlate || !newDriver.phone) {
      showToast('❌ فیلدهای نام راننده، شماره تماس و پلاک کامیون الزامی است.');
      return;
    }

    if (editDriverId) {
      setDrivers(prev => prev.map(d => d.id === editDriverId ? { ...d, ...newDriver } as DriverSetting : d));
      setEditDriverId(null);
      showToast(`✅ اطلاعات راننده گرامی ${newDriver.name} ویرایش گردید.`);
    } else {
      const added: DriverSetting = {
        id: `drv-${Date.now()}`,
        name: newDriver.name,
        phone: newDriver.phone,
        truckPlate: newDriver.truckPlate,
        carrier: newDriver.carrier || 'شرکت حمل تابعه کاوه',
        gpsDeviceId: newDriver.gpsDeviceId || `GPS-SKS-${Math.floor(1000 + Math.random() * 9000)}`,
        status: newDriver.status as 'فعال' || 'فعال'
      };
      setDrivers(prev => [...prev, added]);
      showToast(`✅ پرونده راننده جدید ${added.name} با دستگاه ردیاب اختصاصی فعال شد.`);
    }

    setNewDriver({ name: '', phone: '', truckPlate: '', carrier: '', gpsDeviceId: '', status: 'فعال' });
  };

  // 4. Equipment PLC Master Thresholds
  const handleSaveHardwareThresholds = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editEquipmentId) return;

    setEquipments(prev => prev.map(eq => {
      if (eq.id === editEquipmentId) {
        return {
          ...eq,
          vibrationMmS: tempVibThreshold, // This acts as the customized simulated baseline
          temperatureC: tempTempThreshold,
          currentAmperage: tempAmpThreshold,
          // Custom tag on equipment
          status: tempVibThreshold > 6 ? 'هشدار ریسک بالا' : 'آماه به کار'
        } as Equipment;
      }
      return eq;
    }));

    setEditEquipmentId(null);
    showToast('⚙️ آستانه ها و ضرایب سنجش فیزیکی تجهیزات با موفقیت در لایه PLC بازنویسی شد.');
  };

  const startEditingEquipmentSensors = (eq: Equipment) => {
    setEditEquipmentId(eq.id);
    setTempVibThreshold(eq.vibrationMmS);
    setTempTempThreshold(eq.temperatureC);
    setTempAmpThreshold(eq.currentAmperage || 1500);
  };

  // 5. Config Form Save
  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('💾 پیکربندی های اساسی و یکپارچه‌ساز ابری با موفقیت ذخیره شد.');
  };

  return (
    <div className="space-y-6">
      {/* Settings Top Header Information */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-1/4 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
        <div className="space-y-1.5 z-10">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-amber-500/10 rounded-lg text-amber-500">
              <Sliders className="w-5 h-5 animate-pulse" />
            </span>
            <h1 className="text-xl font-bold text-white">سامانه مدیریت اطلاعات پایه و تنظیمات ساختاری</h1>
          </div>
          <p className="text-slate-400 text-xs text-right">
            پرتال جامع تعریف تعاریف ساختمانی، نرخ‌های مالی ارز، تامین‌کنندگان، اطلاعات ردیاب لجستیکی و کالیبراسیون سنسورهای ابزار دقیق کارخانه
          </p>
        </div>

        <div className="flex flex-row md:flex-col items-end gap-1.5 bg-slate-900/60 p-3 border border-slate-800 rounded-xl font-mono text-left z-10 w-full md:w-auto">
          <div className="text-[10px] text-slate-500 leading-none block uppercase">ERP Environment</div>
          <div className="text-xs text-amber-500 font-bold leading-normal block">ABAN CLOUD v4.2</div>
          <div className="text-[9px] text-emerald-400 leading-none">● Core Database Sync OK</div>
        </div>
      </div>

      {/* Ticking Toast Announcement Notification Overlay */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 bg-slate-950 border-2 border-amber-500/40 text-slate-100 px-6 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 z-50 text-xs font-black"
          >
            <Activity className="w-4 h-4 text-amber-500 animate-spin" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Struct Tabs Layout Navigation Bar */}
      <div className="flex flex-wrap gap-2 border-b border-bento-border pb-3">
        <button
          onClick={() => setActiveSubTab('currencies')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
            activeSubTab === 'currencies' ? 'bg-amber-500 text-slate-950 font-bold shadow-md' : 'bg-slate-900/40 hover:bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <Coins className="w-4 h-4" />
          <span>ارزها و نرخ‌های برابری</span>
        </button>

        <button
          onClick={() => setActiveSubTab('suppliers')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
            activeSubTab === 'suppliers' ? 'bg-amber-500 text-slate-950 font-bold shadow-md' : 'bg-slate-900/40 hover:bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>ثبت کاتالوگ تامین‌کنندگان (SCM)</span>
        </button>

        <button
          onClick={() => setActiveSubTab('drivers')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
            activeSubTab === 'drivers' ? 'bg-amber-500 text-slate-950 font-bold shadow-md' : 'bg-slate-900/40 hover:bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <Truck className="w-4 h-4" />
          <span>ناوگان حمل و تعریف راننده‌ها</span>
        </button>

        <button
          onClick={() => setActiveSubTab('sensors')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
            activeSubTab === 'sensors' ? 'bg-amber-500 text-slate-950 font-bold shadow-md' : 'bg-slate-900/40 hover:bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>کالیبراسیون و سنسورهای ابزار دقیق</span>
        </button>

        <button
          onClick={() => setActiveSubTab('general')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
            activeSubTab === 'general' ? 'bg-amber-500 text-slate-950 font-bold shadow-md' : 'bg-slate-900/40 hover:bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>ساختار حاکمیتی ERP</span>
        </button>
      </div>

      {/* Tabs Multi Component Switching Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Tab 1: Currency & Exchange rate management */}
        {activeSubTab === 'currencies' && (
          <>
            {/* Form Creator Left - Left Col */}
            <div className="bg-bento-card border border-bento-border p-5 rounded-2xl space-y-4">
              <div className="border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Plus className="w-4 h-4 text-amber-500" />
                  <span>{editCurrencyId ? 'ویرایش ارز پایه انتخابی' : 'ثبت پولی ارز جدید'}</span>
                </h3>
                <span className="text-[10px] text-slate-500">مشخصات ارزی جهت قیمت‌گذاری مواد و خروجی‌های گمرکی</span>
              </div>

              <form onSubmit={handleSaveCurrency} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 block font-black">کد شناسه ارز (مثلاً USD)</label>
                  <input
                    type="text"
                    required
                    maxLength={5}
                    placeholder="CNY"
                    value={newCurrency.code || ''}
                    onChange={e => setNewCurrency(prev => ({ ...prev, code: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-white focus:border-amber-500 outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 block font-black">نام رسمی ارز (فارسی)</label>
                  <input
                    type="text"
                    required
                    placeholder="یوان چین"
                    value={newCurrency.name || ''}
                    onChange={e => setNewCurrency(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-500 outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 block font-black">نرخ برابری معادل‌ساز به ریال ایران (IRR)</label>
                  <input
                    type="number"
                    required
                    placeholder="85500"
                    value={newCurrency.rateIrr || ''}
                    onChange={e => setNewCurrency(prev => ({ ...prev, rateIrr: Number(e.target.value) }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-white focus:border-amber-500 outline-none"
                  />
                  <span className="text-[9px] text-slate-500 block">برش ثبت رسمی بر اساس سامانه رسمی سنا</span>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 block font-black">منطقه جغرافیایی / کشور</label>
                  <input
                    type="text"
                    placeholder="جمهوری خلق چین"
                    value={newCurrency.country || ''}
                    onChange={e => setNewCurrency(prev => ({ ...prev, country: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-500 outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 block font-black">وضعیت استفاده در پروژه‌ها</label>
                  <select
                    value={newCurrency.status || 'فعال'}
                    onChange={e => setNewCurrency(prev => ({ ...prev, status: e.target.value as 'فعال' | 'غیرفعال' }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-500 outline-none"
                  >
                    <option value="فعال">فعال (پذیرش در قراردادها)</option>
                    <option value="غیرفعال">غیرفعال (آرشیو شده)</option>
                  </select>
                </div>

                <div className="pt-2 flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-amber-500 text-slate-950 rounded-xl text-xs font-black flex items-center justify-center gap-1 cursor-pointer hover:bg-white transition-all"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{editCurrencyId ? 'بروزرسانی تغییرات' : 'ثبت ارز جدید'}</span>
                  </button>
                  {editCurrencyId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditCurrencyId(null);
                        setNewCurrency({ code: '', name: '', rateIrr: 0, country: '', status: 'فعال' });
                      }}
                      className="px-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold"
                    >
                      لغو
                    </button>
                  )}
                </div>
              </form>

              {/* Dynamic conversion playground inside basic info - VERY High fidelity concept */}
              <div className="bg-[#1E293B]/60 p-4 border border-slate-800 border-dashed rounded-xl space-y-3.5 pt-4">
                <span className="text-[10px] text-amber-500 font-bold flex items-center gap-1.5 uppercase">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>بازیگر قیمت ارز زنده (Playground)</span>
                </span>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={calcAmount}
                      onChange={e => setCalcAmount(Number(e.target.value))}
                      className="w-2/3 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-xs font-mono text-white text-left"
                    />
                    <select
                      value={calcSource}
                      onChange={e => setCalcSource(e.target.value)}
                      className="w-1/3 bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-xs font-mono text-white"
                    >
                      {currencies.map(c => (
                        <option key={c.id} value={c.code}>{c.code}</option>
                      ))}
                    </select>
                  </div>
                  {/* Calculation evaluation Output line */}
                  <div className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center">
                    <span className="text-[10px] text-slate-500">معادل مالی ریالی:</span>
                    <span className="text-xs font-mono text-emerald-400 font-bold">
                      {new Intl.NumberFormat('fa-IR').format(
                        calcAmount * (currencies.find(c => c.code === calcSource)?.rateIrr || 0)
                      )} <span className="text-[9px] text-slate-400">ریال</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* List Currencies Right - 2 Cols */}
            <div className="lg:col-span-2 bg-bento-card border border-bento-border p-5 rounded-2xl space-y-4">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <div className="space-y-0.5">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Globe className="w-4 h-4 text-emerald-400" />
                    <span>جدول نرخ‌ها و برابری‌های فعلی سیستم</span>
                  </h3>
                  <span className="text-[10px] text-slate-500">بخش متمم ارزهای خارجی مجاز در معاملات تامین و صادرات شمش</span>
                </div>
                <span className="text-[10px] bg-slate-900 border border-slate-800 px-2 py-1 rounded-lg text-slate-400 font-mono">
                  {currencies.length} تعریف ثبتی
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="text-slate-400 border-b border-slate-800 pb-2">
                      <th className="pb-2 font-bold text-center">شناسه</th>
                      <th className="pb-2 font-bold">نام معادل ارز</th>
                      <th className="pb-2 font-bold">منطقه/کشور</th>
                      <th className="pb-2 font-bold text-left">نرخ برابری (ریال)</th>
                      <th className="pb-2 font-bold text-center">وضعیت</th>
                      <th className="pb-2 font-bold text-center">اقدامات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900">
                    {currencies.map(c => (
                      <tr key={c.id} className="hover:bg-slate-900/40 group">
                        <td className="py-3 text-center">
                          <span className="bg-[#1E293B] px-2 py-0.5 rounded font-mono text-[10px] text-slate-300">
                            {c.code}
                          </span>
                        </td>
                        <td className="py-3 font-bold text-slate-100">{c.name}</td>
                        <td className="py-3 text-slate-400">{c.country}</td>
                        <td className="py-3 text-left font-mono text-emerald-400 font-semibold text-xs">
                          {new Intl.NumberFormat('fa-IR').format(c.rateIrr)}
                        </td>
                        <td className="py-3 text-center">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                            c.status === 'فعال' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-500'
                          }`}>
                            {c.status}
                          </span>
                        </td>
                        <td className="py-3 text-center">
                          <div className="flex items-center justify-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => handleEditCurrency(c)}
                              className="p-1 bg-slate-800/80 hover:bg-amber-500/20 hover:text-amber-500 rounded text-slate-400 cursor-pointer transition-colors"
                              title="ویرایش"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            {c.code !== 'USD' && c.code !== 'EUR' && (
                              <button
                                onClick={() => handleDeleteCurrency(c.id, c.code)}
                                className="p-1 bg-slate-800/80 hover:bg-red-500/20 hover:text-red-500 rounded text-slate-400 cursor-pointer transition-colors"
                                title="حذف"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Tab 2: Strategic Suppliers Catalog (SCM) */}
        {activeSubTab === 'suppliers' && (
          <>
            <div className="bg-bento-card border border-bento-border p-5 rounded-2xl space-y-4">
              <div className="border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Plus className="w-4 h-4 text-amber-500" />
                  <span>ثبت و ویرایش تامین‌کننده</span>
                </h3>
                <span className="text-[10px] text-slate-500">معرفی پیمانکاران استراتژیک معدنی و فروآلیاژ کارخانه</span>
              </div>

              <form onSubmit={handleSaveSupplier} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 block font-black">نام رسمی تامین‌کننده</label>
                  <input
                    type="text"
                    required
                    placeholder="معدنی چادرملو یزد"
                    value={newSupplier.name || ''}
                    onChange={e => setNewSupplier(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] text-slate-400 block font-black">نوع فعالیت</label>
                    <select
                      value={newSupplier.type || 'داخلی'}
                      onChange={e => setNewSupplier(prev => ({ ...prev, type: e.target.value as 'داخلی' | 'خارجی' }))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-500 outline-none"
                    >
                      <option value="داخلی">داخلی</option>
                      <option value="خارجی">واراداتی (خارجی)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] text-slate-400 block font-black">ماده اولیه اصلی</label>
                    <input
                      type="text"
                      required
                      placeholder="گندله / فرومنگنز"
                      value={newSupplier.mainMaterial || ''}
                      onChange={e => setNewSupplier(prev => ({ ...prev, mainMaterial: e.target.value }))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-500 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] text-slate-400 block font-black">مدیر بازرگانی</label>
                    <input
                      type="text"
                      placeholder="مهندس محمودی"
                      value={newSupplier.managerName || ''}
                      onChange={e => setNewSupplier(prev => ({ ...prev, managerName: e.target.value }))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-500 outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] text-slate-400 block font-black">شماره تماس ثابت</label>
                    <input
                      type="text"
                      placeholder="۰۲۱-۸۸۸۸۴۴۴۴"
                      value={newSupplier.refPhone || ''}
                      onChange={e => setNewSupplier(prev => ({ ...prev, refPhone: e.target.value }))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-500 outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] text-slate-400 block font-black">امتیاز کیفی پیش‌فرض</label>
                    <input
                      type="number"
                      placeholder="85"
                      min={0}
                      max={100}
                      value={newSupplier.overallScore || 85}
                      onChange={e => setNewSupplier(prev => ({ ...prev, overallScore: Number(e.target.value) }))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-white focus:border-amber-500 outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] text-slate-400 block font-black">درجه ریسک ارزیابی</label>
                    <select
                      value={newSupplier.riskStatus || 'کم ریسک'}
                      onChange={e => setNewSupplier(prev => ({ ...prev, riskStatus: e.target.value as any }))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-500 outline-none"
                    >
                      <option value="کم ریسک">کم ریسک</option>
                      <option value="ریسک متوسط">ریسک متوسط (نیازمند ردیابی)</option>
                      <option value="بحرانی">بحرانی (لیست سیاه)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-2 bg-amber-500 text-slate-950 rounded-xl text-xs font-black flex items-center justify-center gap-1 cursor-pointer hover:bg-white transition-all"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>ثبت تامین‌کننده در آرشیو اصلی</span>
                  </button>
                </div>
              </form>
            </div>

            {/* List Suppliers Right */}
            <div className="lg:col-span-2 bg-bento-card border border-bento-border p-5 rounded-2xl space-y-4">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <div className="space-y-0.5">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-amber-500" />
                    <span>فهرست تامین‌کنندگان فعال در سیستم ERP</span>
                  </h3>
                  <span className="text-[10px] text-slate-500">لیست پیمانکارانی که مواد اساسی ذوب را تحویل پرتال میدهند</span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="text-slate-400 border-b border-slate-800 pb-2">
                      <th className="pb-2 font-bold">نام شرکت</th>
                      <th className="pb-2 font-bold">نوع</th>
                      <th className="pb-2 font-bold">ماده اصلی</th>
                      <th className="pb-2 font-bold text-center">امتیاز (از ۱۰۰)</th>
                      <th className="pb-2 font-bold text-center">وضعیت ریسک</th>
                      <th className="pb-2 font-bold text-center">مدیر</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900">
                    {suppliers.map(s => (
                      <tr key={s.id} className="hover:bg-slate-900/40">
                        <td className="py-3 font-bold text-slate-200">{s.name}</td>
                        <td className="py-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] ${
                            s.type === 'داخلی' ? 'bg-[#1E293B] text-slate-300' : 'bg-purple-900/20 text-purple-400'
                          }`}>
                            {s.type}
                          </span>
                        </td>
                        <td className="py-3 text-slate-400">{s.mainMaterial}</td>
                        <td className="py-3 text-center font-mono font-bold text-amber-500">{s.overallScore || s.otifRate}</td>
                        <td className="py-3 text-center">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                            s.riskStatus === 'کم ریسک' ? 'bg-emerald-500/10 text-emerald-400' :
                            s.riskStatus === 'ریسک متوسط' ? 'bg-amber-500/10 text-amber-400' : 'bg-red-500/10 text-red-400'
                          }`}>
                            {s.riskStatus}
                          </span>
                        </td>
                        <td className="py-3 text-left font-mono text-slate-400">{s.managerName}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Tab 3: Driver & Vehicle Fleet List */}
        {activeSubTab === 'drivers' && (
          <>
            <div className="bg-bento-card border border-bento-border p-5 rounded-2xl space-y-4">
              <div className="border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Plus className="w-4 h-4 text-amber-500" />
                  <span>ثبت و امضای فیزیکی راننده</span>
                </h3>
                <span className="text-[10px] text-slate-500">پذیرش تریلی و جفت‌پایه های سنگین جاده ای</span>
              </div>

              <form onSubmit={handleSaveDriver} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 block font-black">نام کامل راننده کامیون</label>
                  <input
                    type="text"
                    required
                    placeholder="جواد رنجبر زاده"
                    value={newDriver.name || ''}
                    onChange={e => setNewDriver(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-500 outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 block font-black">شماره همراه سیمکارت فعال (دائمی)</label>
                  <input
                    type="text"
                    required
                    placeholder="۰۹۱۷۵۵۵۰۱۴۷"
                    value={newDriver.phone || ''}
                    onChange={e => setNewDriver(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-500 outline-none font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 block font-black">پلاک شهربانی تریلی حمل</label>
                  <input
                    type="text"
                    required
                    placeholder="۳۲ ع ۸۹۴ ایران ۸۴"
                    value={newDriver.truckPlate || ''}
                    onChange={e => setNewDriver(prev => ({ ...prev, truckPlate: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-500 outline-none font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 block font-black">شرکت ترابری تابعه / مربی</label>
                  <input
                    type="text"
                    placeholder="لجستیک ترابری خلیج فارس بندر عباس"
                    value={newDriver.carrier || ''}
                    onChange={e => setNewDriver(prev => ({ ...prev, carrier: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-500 outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 block font-black">کد سخت‌افزار ردیاب متصل</label>
                  <input
                    type="text"
                    placeholder="GPS-SKS-9302"
                    value={newDriver.gpsDeviceId || ''}
                    onChange={e => setNewDriver(prev => ({ ...prev, gpsDeviceId: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-500 outline-none font-mono"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-2 bg-amber-500 text-slate-950 rounded-xl text-xs font-black flex items-center justify-center gap-1 cursor-pointer hover:bg-white transition-all"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>تحویل و صدور مجوز ناوبری</span>
                  </button>
                </div>
              </form>
            </div>

            {/* List Drivers Right */}
            <div className="lg:col-span-2 bg-bento-card border border-bento-border p-5 rounded-2xl space-y-4">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <div className="space-y-0.5">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Truck className="w-4 h-4 text-emerald-400" />
                    <span>فهرست رانندگان امین کاوه و دستگاه‌های ناوبری GPS</span>
                  </h3>
                  <span className="text-[10px] text-slate-500">مشخصات ترابری جاده ای و پایش آنلاین بارهای گندله ورودی</span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="text-slate-400 border-b border-slate-800 pb-2">
                      <th className="pb-2 font-bold">نام راننده</th>
                      <th className="pb-2 font-bold">همراه راننده</th>
                      <th className="pb-2 font-bold">پلاک خودرو</th>
                      <th className="pb-2 font-bold">کد قطعه GPS</th>
                      <th className="pb-2 font-bold">شرکت همکار</th>
                      <th className="pb-2 font-bold text-center">وضعیت راننده</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900">
                    {drivers.map(d => (
                      <tr key={d.id} className="hover:bg-slate-900/40">
                        <td className="py-3 font-bold text-slate-200">{d.name}</td>
                        <td className="py-3 font-mono">{d.phone}</td>
                        <td className="py-3 font-mono font-bold text-slate-100">{d.truckPlate}</td>
                        <td className="py-3 font-mono text-cyan-400">{d.gpsDeviceId}</td>
                        <td className="py-3 text-slate-400">{d.carrier}</td>
                        <td className="py-3 text-center">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                            d.status === 'فعال' ? 'bg-emerald-500/10 text-emerald-400' :
                            d.status === 'آماده‌به‌خدمت' ? 'bg-blue-500/10 text-blue-400' : 'bg-slate-800 text-slate-500'
                          }`}>
                            {d.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Tab 4: PLC AI Sensor Calibration & Equipment thresholds */}
        {activeSubTab === 'sensors' && (
          <>
            {/* Left: Interactive calibration form panel */}
            <div className="bg-bento-card border border-bento-border p-5 rounded-2xl space-y-4">
              <div className="border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Activity className="w-4 h-4 text-amber-500" />
                  <span>آستانه خطر و کالیبراتور حسگرها</span>
                </h3>
                <span className="text-[10px] text-slate-500">تنظیم مستقیم متغیرهای ایمنی و همبستگی پتانسیومتر فیزیکی</span>
              </div>

              {editEquipmentId ? (
                <form onSubmit={handleSaveHardwareThresholds} className="space-y-4">
                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                    <span className="text-[9px] text-slate-500 uppercase font-mono block">Selected Machine ID</span>
                    <span className="text-xs font-bold text-white">
                      {equipments.find(e => e.id === editEquipmentId)?.name}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="text-slate-400 font-black">حداکثر لرزش مجاز (Vibration - mm/s)</span>
                      <span className="font-mono text-amber-500 font-bold">{tempVibThreshold} mm/s</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="15.0"
                      step="0.1"
                      value={tempVibThreshold}
                      onChange={e => setTempVibThreshold(Number(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                    <span className="text-[9px] text-slate-500 block">میانگین نرمال بازوی کوره قوس: کم تر از ۵.۰ میلی‌متر بر ثانیه</span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="text-slate-400 font-black">سقف دمای کاری ترموکوپل کوره (°C)</span>
                      <span className="font-mono text-amber-500 font-bold">{tempTempThreshold} °C</span>
                    </div>
                    <input
                      type="range"
                      min="100"
                      max="2000"
                      step="10"
                      value={tempTempThreshold}
                      onChange={e => setTempTempThreshold(Number(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="text-slate-400 font-black">سر حد جریان مصرفی آمپراژ (Amperage)</span>
                      <span className="font-mono text-amber-500 font-bold">
                        {new Intl.NumberFormat('fa-IR').format(tempAmpThreshold)} A
                      </span>
                    </div>
                    <input
                      type="number"
                      required
                      placeholder="55000"
                      value={tempAmpThreshold}
                      onChange={e => setTempAmpThreshold(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-white focus:border-amber-500 outline-none"
                    />
                  </div>

                  <div className="pt-2 flex gap-2">
                    <button
                      type="submit"
                      className="flex-1 py-2 bg-amber-500 text-slate-950 rounded-xl text-xs font-black flex items-center justify-center gap-1 cursor-pointer hover:bg-white"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>ثبت تغییرات کالیبراسیون</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditEquipmentId(null)}
                      className="px-3 bg-slate-800 text-white hover:bg-slate-700 rounded-xl text-xs font-bold"
                    >
                      لغو
                    </button>
                  </div>
                </form>
              ) : (
                <div className="p-8 text-center bg-slate-950/40 border border-dashed border-slate-800 rounded-xl space-y-2">
                  <Radio className="w-8 h-8 text-slate-600 mx-auto animate-pulse" />
                  <p className="text-xs text-slate-400">یک سخت‌افزار از جدول مقابل را جهت بازنگری کالیبره انتخاب نمایید.</p>
                </div>
              )}

              {/* PLC Hub Connection status metadata section */}
              <div className="bg-[#1E293B]/40 p-3.5 border border-slate-800 rounded-xl space-y-2">
                <span className="text-[10px] text-slate-400 block font-bold">مشخصات هاب سنسور شبکه کوره</span>
                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/80 p-2 rounded border border-slate-800/80 font-mono">
                    <span className="text-slate-500 block text-[9px]">Server IP</span>
                    <span className="text-white block font-semibold">{systemConfig.plcHubIp}</span>
                  </div>
                  <div className="bg-slate-900/80 p-2 rounded border border-slate-800/80 font-mono">
                    <span className="text-slate-500 block text-[9px]">Modbus TCP Port</span>
                    <span className="text-amber-400 block font-bold">502 (Industrial)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: List of major Equipments */}
            <div className="lg:col-span-2 bg-bento-card border border-bento-border p-5 rounded-2xl space-y-4">
              <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
                <div className="space-y-0.5">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-cyan-400" />
                    <span>آستانه‌های هوش مصنوعی کوره و ماشین ریخته‌گری</span>
                  </h3>
                  <span className="text-[10px] text-slate-500">پایش لرزش و سنسورهای دمای خنک‌سازی کارخانجات ذوب فولاد</span>
                </div>
              </div>

              <div className="space-y-3.5">
                {equipments.map(eq => (
                  <div
                    key={eq.id}
                    className="p-4 bg-slate-900 hover:bg-[#1E293B]/40 border border-slate-800 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-colors"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${
                          eq.status === 'هشدار ریسک بالا' ? 'bg-amber-400 animate-ping' :
                          eq.status === 'خراب' ? 'bg-red-500' : 'bg-emerald-400'
                        }`} />
                        <h4 className="text-xs font-black text-white">{eq.name}</h4>
                        <span className="text-[9px] bg-slate-950 border border-slate-850 px-1.5 py-0.2 rounded font-mono text-slate-500">
                          {eq.code}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 block">{eq.section}</span>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="bg-slate-950/80 px-2.5 py-1 rounded border border-slate-800">
                        <span className="text-[9px] text-slate-500 block">لرزش جاری (Vib)</span>
                        <span className="text-xs font-mono text-white font-bold">{eq.vibrationMmS} <span className="text-[9px] text-slate-400">mm/s</span></span>
                      </div>
                      <div className="bg-slate-950/80 px-2.5 py-1 rounded border border-slate-800">
                        <span className="text-[9px] text-slate-500 block">دمای کوره (Temp)</span>
                        <span className="text-xs font-mono text-white font-bold">{eq.temperatureC} <span className="text-[9px] text-slate-400">°C</span></span>
                      </div>
                      <div className="bg-slate-950/80 px-2.5 py-1 rounded border border-slate-800">
                        <span className="text-[9px] text-slate-500 block">امتیاز سلامت</span>
                        <span className="text-xs font-mono text-white font-bold text-cyan-400">{eq.healthScore || 85}%</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => startEditingEquipmentSensors(eq)}
                      className="px-3.5 py-1.5 bg-slate-800 hover:bg-amber-500 hover:text-slate-950 rounded-xl text-[11px] font-black cursor-pointer transition-all flex items-center gap-1 shrink-0"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>کالیبره سنسور</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Tab 5: General ERP Framework Configurations */}
        {activeSubTab === 'general' && (
          <div className="lg:col-span-3 bg-bento-card border border-bento-border p-6 rounded-2xl space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-amber-500" />
                <span>تنظیمات یکپارچه و فکتورهای مدیریتی ERP ابان</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                کالیبراسیون کلیه لایه‌ها، سرور پایگاه داده اوراکل کلاستر و تنظیمات سال جاری مالی با نظارت ناظر ارشد فولاد
              </p>
            </div>

            <form onSubmit={handleSaveConfig} className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs text-slate-300 block font-bold">نام رسمی مجتمع حقوقی</label>
                  <input
                    type="text"
                    value={systemConfig.corporateName}
                    onChange={e => setSystemConfig(prev => ({ ...prev, corporateName: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-amber-500 outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-slate-300 block font-bold">سال مالی فعال سیستم</label>
                  <input
                    type="text"
                    value={systemConfig.fiscalYear}
                    onChange={e => setSystemConfig(prev => ({ ...prev, fiscalYear: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-amber-500 outline-none font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-slate-300 block font-bold">آدرس وب‌سرویس پایگاه داده اصلی (Oracle Hub)</label>
                  <input
                    type="text"
                    value={systemConfig.databaseEndpoint}
                    onChange={e => setSystemConfig(prev => ({ ...prev, databaseEndpoint: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-amber-500 outline-none font-mono text-left"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs text-slate-300 block font-bold">بازه همگام‌ساز سنسورها (ثانیه)</label>
                  <input
                    type="number"
                    value={systemConfig.syncIntervalSeconds}
                    onChange={e => setSystemConfig(prev => ({ ...prev, syncIntervalSeconds: Number(e.target.value) }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-amber-500 outline-none font-mono"
                  />
                  <span className="text-[10px] text-slate-500 block">نرخ فواصل دریافت پکت‌های Modbus TCP</span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs text-slate-300">
                    <span className="font-bold">وزن‌دهی و سختگیری هوش مصنوعی در تخریب کوره (AI Strictness)</span>
                    <span className="font-mono text-amber-500 font-black">{systemConfig.aiWeighting}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={systemConfig.aiWeighting}
                    onChange={e => setSystemConfig(prev => ({ ...prev, aiWeighting: Number(e.target.value) }))}
                    className="w-full accent-amber-500"
                  />
                  <span className="text-[10px] text-slate-500 block">سطح اطمینان برای ثبت خودکار هشدار اورهال پیش‌بین</span>
                </div>

                <div className="bg-slate-900/60 p-4 border border-slate-800 rounded-xl flex items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-white block">پایش انحرافات GPS کامیون‌ها</span>
                    <span className="text-[10px] text-slate-500">ارسال اخطار خودکار در صورت خروج تریلی از کریدور ترانزیتی</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={systemConfig.enforceGpsAlerts}
                    onChange={e => setSystemConfig(prev => ({ ...prev, enforceGpsAlerts: e.target.checked }))}
                    className="w-4 h-4 rounded text-amber-500 focus:ring-amber-500 bg-slate-950 border-slate-800"
                  />
                </div>
              </div>

              <div className="md:col-span-2 pt-2 border-t border-slate-800 flex justify-between items-center">
                <span className="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                  <Database className="w-4 h-4" />
                  <span>Oracle Client Connection Status: 100% SECURE SSL</span>
                </span>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-amber-500 text-slate-950 hover:bg-white rounded-xl text-xs font-black shadow-lg transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>دخیره و اعمال مجدد ترازنامه تنظیمات</span>
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}

// Helper mock to map Google Drive files for logo
function getDirectDriveUrl(url: string | undefined): string {
  if (!url) return '';
  const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)\//);
  if (match && match[1]) {
    return `https://lh3.googleusercontent.com/d/${match[1]}`;
  }
  return url;
}
