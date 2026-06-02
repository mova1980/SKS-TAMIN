/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Shipment, DockSlot, Carrier, SCMIncident } from '../types';
import { initialShipments, initialDockSlots, initialCarriers, initialIncidents } from '../data';
import {
  MapPin, Clock, Truck, ShieldAlert, FileText, Share2, Compass, Check, AlertTriangle, Phone,
  Plus, MessageSquare, Send, CheckCircle, Navigation, Radio, Clipboard, User, Calendar
} from 'lucide-react';

export function LogisticsTracker() {
  const [shipments, setShipments] = useState<Shipment[]>(() => {
    const stored = localStorage.getItem('sks-shipments');
    return stored ? JSON.parse(stored) : initialShipments;
  });
  const [docks, setDocks] = useState<DockSlot[]>(() => {
    const stored = localStorage.getItem('sks-docks');
    return stored ? JSON.parse(stored) : initialDockSlots;
  });
  const [carriers, setCarriers] = useState<Carrier[]>(() => {
    const stored = localStorage.getItem('sks-carriers');
    return stored ? JSON.parse(stored) : initialCarriers;
  });
  const [incidents, setIncidents] = useState<SCMIncident[]>(() => {
    const stored = localStorage.getItem('sks-incidents');
    return stored ? JSON.parse(stored) : initialIncidents;
  });

  React.useEffect(() => {
    localStorage.setItem('sks-shipments', JSON.stringify(shipments));
  }, [shipments]);

  React.useEffect(() => {
    localStorage.setItem('sks-docks', JSON.stringify(docks));
  }, [docks]);

  React.useEffect(() => {
    localStorage.setItem('sks-carriers', JSON.stringify(carriers));
  }, [carriers]);

  React.useEffect(() => {
    localStorage.setItem('sks-incidents', JSON.stringify(incidents));
  }, [incidents]);

  const [activeTab, setActiveTab] = useState<'tracking' | 'docks' | 'carriers' | 'incident' | 'emergency'>('tracking');
  const [viewMode, setViewMode] = useState<'real' | 'radar'>('real');

  // Shipment Detail Selection
  const [selectedShipmentId, setSelectedShipmentId] = useState<string>(() => {
    const storedShps = localStorage.getItem('sks-shipments');
    const shpsList = storedShps ? JSON.parse(storedShps) : initialShipments;
    return shpsList[0]?.id || initialShipments[0].id;
  });
  const activeShipment = shipments.find(s => s.id === selectedShipmentId) || shipments[0];

  // Simulation State: Moving vehicles live
  const [simRunning, setSimRunning] = useState(false);

  // New Dock Registration Form
  const [showDockForm, setShowDockForm] = useState(false);
  const [newGateNum, setNewGateNum] = useState('انبار تخليه روتین ۳');
  const [newPlate, setNewPlate] = useState('۵۶ ب ۴۴۲ ایران ۸۴');
  const [newDriver, setNewDriver] = useState('');
  const [newCargo, setNewCargo] = useState('آهن اسفنجی فشرده');
  const [newPriority, setNewPriority] = useState<'عادی' | 'صادراتی/فوری' | 'کالای حساس'>('عادی');

  // New Incident log form state
  const [showIncidentForm, setShowIncidentForm] = useState(false);
  const [incType, setIncType] = useState<'تاخیر در جاده' | 'خسارت بار' | 'انحراف از مسیر GPS' | 'حادثه ایمنی'>('تاخیر در جاده');
  const [incSeverity, setIncSeverity] = useState<'ملایم' | 'مهم' | 'بحرانی'>('ملایم');
  const [incLoc, setIncLoc] = useState('');
  const [incDesc, setIncDesc] = useState('');

  // Emergency simulation message state
  const [emergencyPhone, setEmergencyPhone] = useState(initialShipments[0].driverPhone);
  const [emergencyText, setEmergencyText] = useState('راننده گرامی، تریلر شما متوجه انحراف از مسیر GPS شده است. لطفا وضعیت را تایید نمایید.');

  const handleSimulateMovement = () => {
    if (simRunning) {
      setSimRunning(false);
      return;
    }
    setSimRunning(true);
    // Move coordinates slightly for high visual feedback
    const interval = setInterval(() => {
      setShipments(prev =>
        prev.map(sh => {
          if (sh.status === 'در مسیر' || sh.status === 'درحال جابه جایی') {
            // Drift coordinate slightly closer to destination Bandar Abbas (Lat 27.18)
            const latDiff = (27.18 - sh.lat) * 0.05;
            const lngDiff = (56.26 - sh.lng) * 0.05;
            return {
              ...sh,
              lat: Number((sh.lat + latDiff + (Math.random() - 0.5) * 0.02).toFixed(4)),
              lng: Number((sh.lng + lngDiff + (Math.random() - 0.5) * 0.02).toFixed(4)),
              speed: 60 + Math.floor(Math.random() * 25)
            };
          }
          return sh;
        })
      );
    }, 2500);

    // Turn off simulator after a while so it doesn't cause out of control resources
    setTimeout(() => {
      clearInterval(interval);
      setSimRunning(false);
    }, 30000);
  };

  const handleAddDockSlot = (e: React.FormEvent) => {
    e.preventDefault();
    const newSlot: DockSlot = {
      id: `doc-${Date.now()}`,
      gateNumber: newGateNum,
      scheduledTime: `۱۴۰۵/۰۳/۱۲ - ${new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })}`,
      priority: newPriority,
      truckLicense: newPlate,
      driverName: newDriver || 'نامشخص راننده',
      cargoType: newCargo,
      status: 'در انتظار',
      allocatedCarrier: 'لجستیک ترابری خلیج فارس بندر عباس'
    };
    setDocks([...docks, newSlot]);
    setShowDockForm(false);
    setNewDriver('');
  };

  const handleAddIncident = (e: React.FormEvent) => {
    e.preventDefault();
    if (!incLoc || !incDesc) return;
    const newInc: SCMIncident = {
      id: `inc-${Date.now()}`,
      consignmentCode: activeShipment ? activeShipment.consignmentCode : 'KSC-GPS-MOCK',
      type: incType,
      severity: incSeverity,
      timestamp: '۱۴۰۵/۰۳/۱۲ - اکنون',
      location: incLoc,
      description: incDesc,
      driverContacted: false,
      reporter: 'مهندس دیسپچ سیستم',
      status: 'باز'
    };
    setIncidents([newInc, ...incidents]);
    setShowIncidentForm(false);
    setIncLoc('');
    setIncDesc('');
  };

  const handleCloseIncident = (id: string, cause: string, resolve: string) => {
    setIncidents(prev =>
      prev.map(inc => {
        if (inc.id === id) {
          return {
            ...inc,
            status: 'بسته شده',
            rootCauseAnalysis: cause || 'عیب‌یابی استاندارد ناوگان انجام شد.',
            resolutionDetails: resolve || 'رفع انسداد نهایی انجام شد.'
          };
        }
        return inc;
      })
    );
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigation header */}
      <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl flex flex-wrap gap-2 justify-between items-center">
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setActiveTab('tracking')}
            className={`text-xs px-4 py-2 rounded-lg font-bold transition-all cursor-pointer ${
              activeTab === 'tracking' ? 'bg-orange-600 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-slate-800/55'
            }`}
          >
             ردیابی آنلاین مکانیزم GPS
          </button>
          <button
            onClick={() => setActiveTab('docks')}
            className={`text-xs px-4 py-2 rounded-lg font-bold transition-all cursor-pointer ${
              activeTab === 'docks' ? 'bg-orange-600 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-slate-800/55'
            }`}
          >
             نوبت‌دهی هوشمند داک کامیون
          </button>
          <button
            onClick={() => setActiveTab('carriers')}
            className={`text-xs px-4 py-2 rounded-lg font-bold transition-all cursor-pointer ${
              activeTab === 'carriers' ? 'bg-orange-600 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-slate-800/55'
            }`}
          >
             ارزیابی ارائه‌دهندگان حمل و نقل
          </button>
          <button
            onClick={() => setActiveTab('incident')}
            className={`text-xs px-4 py-2 rounded-lg font-bold transition-all cursor-pointer ${
              activeTab === 'incident' ? 'bg-orange-600 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-slate-800/55'
            }`}
          >
             سیاهه رویدادها (Incident Log)
          </button>
          <button
            onClick={() => setActiveTab('emergency')}
            className={`text-xs px-4 py-2 rounded-lg font-bold transition-all cursor-pointer ${
              activeTab === 'emergency' ? 'bg-orange-600 text-white shadow-lg font-sans' : 'text-slate-400 hover:text-white hover:bg-slate-800/55'
            }`}
          >
            🚨 پروتکل ارتباط اضطراری با رانندگان
          </button>
        </div>

        {/* Simulator controller button */}
        {activeTab === 'tracking' && (
          <button
            onClick={handleSimulateMovement}
            className={`px-3 py-1.5 border rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              simRunning ? 'bg-rose-900/30 border-rose-500 text-rose-300 animate-pulse' : 'bg-slate-950 border-slate-700 text-slate-300 hover:text-white'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            <span>{simRunning ? 'شبیه‌سازی ناوگان (روشن)' : 'شروع شبیه‌سازی حرکت بار'}</span>
          </button>
        )}
      </div>

      {/* Main Sections */}

      {/* TAB 1: Real-time Tracker & e-CMR Electronic Invoice */}
      {activeTab === 'tracking' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Shipments Checklist list */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider pb-2 border-b border-slate-800">محموله‌های در حال رانش</h3>
            <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
              {shipments.map(s => {
                const isSelected = s.id === selectedShipmentId;
                return (
                  <div
                    key={s.id}
                    onClick={() => setSelectedShipmentId(s.id)}
                    className={`p-3 border rounded-xl cursor-pointer transition-all ${
                      isSelected ? 'bg-orange-600/10 border-orange-500 shadow-md' : 'bg-slate-950 border-slate-850 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-xs font-bold text-white block">{s.materialName}</span>
                        <span className="text-[10px] text-slate-400 font-mono block mt-1">{s.consignmentCode}</span>
                      </div>
                      <span className={`text-[9px] px-2 py-0.5 rounded-full ${
                        s.status === 'در مسیر' || s.status === 'درحال جابه جایی' ? 'bg-emerald-500/10 text-emerald-400' :
                        s.status === 'در حال بارگیری' ? 'bg-sky-500/10 text-sky-400' : 'bg-rose-500/10 text-rose-400 animate-pulse'
                      }`}>
                        {s.status}
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-1.5 text-[10px] text-slate-400 border-t border-slate-800/80 pt-2.5">
                      <div>
                        <span className="text-slate-500 block">تناژ:</span>
                        <span className="text-slate-100 font-bold">{s.weightTons} تن</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">شرکت حمل:</span>
                        <span className="text-slate-100 truncate block">{s.carrierCo}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Graphical GPS Track Visualizer Map & Detail Card */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center bg-slate-900 px-4 py-2 border border-slate-800 rounded-t-xl">
              <span className="text-[10px] text-slate-300 font-bold">نقشه لجستیک و ردیابی جاده‌ای SKS</span>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => setViewMode('real')}
                  className={`px-2.5 py-1 text-[9px] font-bold rounded cursor-pointer transition-colors ${
                    viewMode === 'real' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  نمای زنده ماهواره‌ای واقعی
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('radar')}
                  className={`px-2.5 py-1 text-[9px] font-bold rounded cursor-pointer transition-colors ${
                    viewMode === 'radar' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  پلات هندسی راداری
                </button>
              </div>
            </div>

            {/* Mock Coordinates Dynamic GPS Map Screen */}
            <div className="bg-slate-950 border-x border-b border-slate-800 rounded-b-xl h-80 relative overflow-hidden map-gradient">
              {viewMode === 'real' ? (
                <div className="w-full h-full relative">
                  <iframe
                    title="Real Map of Iran SKS SCM"
                    src={`https://maps.google.com/maps?q=${activeShipment.lat},${activeShipment.lng}&t=h&z=6&ie=UTF8&iwloc=&output=embed`}
                    className="w-full h-full border-0 rounded-b-xl relative z-10"
                    allowFullScreen
                    loading="lazy"
                  ></iframe>
                  {/* Decorative corner borders to integrate look */}
                  <div className="absolute inset-0 border border-slate-800 pointer-events-none rounded-b-xl z-20" />
                </div>
              ) : (
                <div className="w-full h-full relative flex items-center justify-center p-4">
                  {/* Decorative Visual Radar lines */}
                  <div className="absolute inset-0 border border-slate-800 pointer-events-none rounded-b-xl" />
                  <div className="absolute pointer-events-none right-[20%] top-[40%] w-[35%] h-[45%] rounded-full border border-sky-500/10 animate-ping" />
                  <div className="absolute pointer-events-none left-[10%] bottom-[15%] w-[45%] h-[35%] rounded-full border border-orange-500/10" />

                  {/* Simulated Cities Locations */}
                  <div className="absolute right-[15%] top-[15%] text-center">
                    <span className="w-2.5 h-2.5 bg-sky-500 rounded-full inline-block" />
                    <span className="text-[10px] text-slate-400 block font-semibold">بندر شهید رجایی</span>
                  </div>
                  <div className="absolute right-[45%] bottom-[25%] text-center">
                    <span className="w-3.5 h-3.5 bg-orange-600 rounded-full inline-block animate-pulse border-2 border-white/40" />
                    <span className="text-xs text-white block font-black">مجتمع ذوب کاوه جنوب</span>
                  </div>
                  <div className="absolute left-[20%] top-[25%] text-center">
                    <span className="w-2.5 h-2.5 bg-indigo-400 rounded-full inline-block" />
                    <span className="text-[10px] text-slate-400 block font-semibold">گندله‌سازی گل‌گهر سیرجان</span>
                  </div>

                  {/* Floating Real-time Active cargo vehicle on route */}
                  <div
                    className="absolute transition-all duration-[2000ms] ease-out p-2.5 bg-slate-900 border border-orange-500/40 rounded-xl shadow-2xl flex items-center gap-2"
                    style={{
                      // Dynamically project active cargo between Sirjan (Left Top) and Kaveh (Right Bottom)
                      right: `${Math.min(90, Math.max(10, (57 - activeShipment.lng) * 45 + 50))}%`,
                      top: `${Math.min(90, Math.max(10, (30 - activeShipment.lat) * 20 + 40))}%`
                    }}
                  >
                    <div className="w-6 h-6 rounded-full bg-orange-600/20 flex items-center justify-center">
                      <Truck className="w-3.5 h-3.5 text-orange-400" />
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] text-white block font-bold">{activeShipment.driverName}</span>
                      <span className="text-[8px] text-slate-400 font-mono font-semibold">{activeShipment.speed} کیلومتر/ساعت</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Status Header Overlay */}
              <div className="absolute bottom-3 left-3 bg-slate-900/95 border border-slate-800 px-3 py-1.5 rounded-lg z-25">
                <span className="text-[9px] text-slate-500 block">موقعیت‌یابی زنده GPS</span>
                <span className="text-[10px] text-orange-400 font-mono font-bold leading-none">
                  {activeShipment.lat.toFixed(4)}, {activeShipment.lng.toFixed(4)}
                </span>
              </div>
            </div>

            {/* active Shipment Detail & e-CMR & Invoice Drawer */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-800 pb-3 gap-3">
                <div>
                  <span className="text-[10px] text-slate-500">کد محموله جهت بارگیری جاده‌ای:</span>
                  <h4 className="text-xs font-bold text-slate-100 font-mono">{activeShipment.consignmentCode}</h4>
                </div>
                <button
                  onClick={() => alert(`دانلود بارنامه الکترونیکی صادر گردید:\nسند e-CMR همراه با امضاء دیجیتالی فاز ۲ ذوب کاوه جنوب کیش به دستگاه شما متصل شد.`)}
                  className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-[10px] rounded border border-slate-700/80 hover:text-white flex items-center gap-1.5 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>صدور اسناد حمل الکترونیک (e-CMR & Invoice)</span>
                </button>
              </div>

              {/* Technical Cargo information */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                <div className="bg-slate-950 p-3 border border-slate-800/60 rounded-lg">
                  <span className="text-[10px] text-slate-500 block">نام راننده کانتینر:</span>
                  <span className="text-slate-100 font-bold block mt-1">{activeShipment.driverName}</span>
                  <span className="text-[9px] text-slate-400 font-mono mt-0.5 block">{activeShipment.driverPhone}</span>
                </div>
                <div className="bg-slate-950 p-3 border border-slate-800/60 rounded-lg">
                  <span className="text-[10px] text-slate-500 block">مبدا باراندازی:</span>
                  <span className="text-slate-100 font-bold block mt-1 truncate" title={activeShipment.origin}>{activeShipment.origin}</span>
                </div>
                <div className="bg-slate-950 p-3 border border-slate-800/60 rounded-lg">
                  <span className="text-[10px] text-slate-500 block">مقصد تخلیه بار:</span>
                  <span className="text-orange-400 font-bold block mt-1 truncate" title={activeShipment.destination}>{activeShipment.destination}</span>
                </div>
                <div className="bg-slate-950 p-3 border border-slate-800/60 rounded-lg">
                  <span className="text-[10px] text-slate-500 block">پلاک کامیون باری:</span>
                  <span className="text-slate-100 font-mono font-bold block mt-1">{activeShipment.truckPlate}</span>
                </div>
              </div>

              {/* Standard transport CMR layout inside drawer */}
              <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-lg space-y-2">
                <span className="text-[10px] font-bold text-slate-400 block">برگه جزئیات بارگیری (Packing List & EDI):</span>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                   محموله حامل بار <span className="text-orange-400 font-bold">{activeShipment.materialName}</span> به وزن <span className="text-slate-100 font-mono">{activeShipment.weightTons} {activeShipment.weightTons ? 'تن' : ''}</span>، بارگیری شده بر کفه تریلر متعلق به شرکت حمل و نقل همکار، مجهز به گواهی گمرک و امضای دیجیتالی امن است.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Dock Scheduling prioritizer */}
      {activeTab === 'docks' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Dock Registration Slots form input */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase border-b border-slate-800 pb-3 flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-orange-500" />
              <span>رزرو و نوبت‌دهی هوشمند داک کامیون</span>
            </h3>

            <form onSubmit={handleAddDockSlot} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">انتخاب داک / گیت تخلیه کلوخه</label>
                <select
                  value={newGateNum}
                  onChange={(e) => setNewGateNum(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-slate-200 border border-slate-800 rounded-lg focus:outline-none"
                >
                  <option value="داک شماره ۱ تخلیه پودر">داک شماره ۱ تخلیه پودر</option>
                  <option value="سرند و باک انبار نرم‌باره">سرند و باک انبار نرم‌باره</option>
                  <option value="داک شرقی انبار قراضه فاز ۲">داک شرقی انبار قراضه فاز ۲</option>
                  <option value="سیلو تخلیه نسوزها غرب">سیلو تخلیه نسوزها غرب</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">شماره پلاک کامیون</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: ۳۲ ع ۸۹۴ ایران ۸۴"
                  value={newPlate}
                  onChange={(e) => setNewPlate(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-white border border-slate-800 rounded-lg focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">نام راننده کامیون</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: عباس کریمی"
                  value={newDriver}
                  onChange={(e) => setNewDriver(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-white border border-slate-800 rounded-lg focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">نوع بار انتخابی</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: کنسانتره آهن گندله"
                  value={newCargo}
                  onChange={(e) => setNewCargo(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-white border border-slate-800 rounded-lg focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">الویت تخلیه بارانداز (کاهش صف انتظار)</label>
                <select
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value as any)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-slate-200 border border-slate-800 rounded-lg focus:outline-none"
                >
                  <option value="عادی">عادی (نوبت روتین)</option>
                  <option value="صادراتی/فوری">صادراتی/فوری (مجوز بارگیری ویژه)</option>
                  <option value="کالای حساس">کالای حساس گمرکی کانتینری</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-lg transition-colors"
              >
                ثبت و رزرواسیون ساعت داک
              </button>
            </form>
          </div>

          {/* Docks scheduling table */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-4 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-white">سامانه هوشمند تخصیص نوبت‌دهی (Dock Allocator)</span>
              <span className="text-[10px] text-slate-400">سیستم تطبیقی کاهش صف انتظار اسکله رجایی</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="bg-slate-950 text-slate-400 text-[10px] uppercase border-b border-slate-800">
                    <th className="p-3">داک گیت اختصاص یافته</th>
                    <th className="p-3">پلاک ناوگان</th>
                    <th className="p-3">راننده</th>
                    <th className="p-3">نوع بار</th>
                    <th className="p-3">نوبت اختصاصی</th>
                    <th className="p-3">اولویت</th>
                    <th className="p-3">وضعیت نوبت</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {docks.map((d) => (
                    <tr key={d.id} className="hover:bg-slate-800/10 text-[11px]">
                      <td className="p-3 font-semibold text-slate-100">{d.gateNumber}</td>
                      <td className="p-3 font-mono text-slate-300">{d.truckLicense}</td>
                      <td className="p-3">{d.driverName}</td>
                      <td className="p-3 text-slate-400">{d.cargoType}</td>
                      <td className="p-3 font-mono text-slate-300">{d.scheduledTime}</td>
                      <td className="p-3">
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                          d.priority === 'صادراتی/فوری' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                          d.priority === 'کالای حساس' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-slate-800 text-slate-400'
                        }`}>
                          {d.priority}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                          d.status === 'تخلیه فعال' ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-sans' :
                          d.status === 'کنار داک' ? 'bg-amber-500/10 text-amber-400' : 'bg-slate-800 text-slate-400'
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
        </div>
      )}

      {/* TAB 3: Carrier Fleets Database */}
      {activeTab === 'carriers' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <h3 className="text-xs font-bold text-white uppercase pb-2 border-b border-slate-800">مدیریت ناوگان و رتبه‌بندی شرکتهای ترابری</h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {carriers.map(c => (
              <div key={c.id} className="bg-slate-950 p-4 rounded-xl border border-slate-850 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-1">
                    <span className="text-xs font-black text-white hover:text-orange-400 leading-tight block">{c.name}</span>
                    <span className="text-[10px] text-orange-400 font-bold flex items-center shrink-0">
                      {c.otifRate}٪
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400 space-y-1 pt-1 border-t border-slate-800/60">
                    <div>تعداد کل کامیونها: <span className="text-slate-200 font-mono font-bold">{c.fleetSize}</span></div>
                    <div>کامیونهای حین عملیات: <span className="text-emerald-400 font-mono font-bold">{c.activeTrucks}</span></div>
                    <div>سلامت فنی شاسی: <span className="text-slate-300 font-bold">{c.healthStatus}</span></div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-800/40 text-[9px]">
                  <span className="text-slate-500">جایگاه قیمتی: عالی {c.costComparisonIdx}</span>
                  <span className={`px-2 py-0.5 rounded ${
                    c.healthStatus === 'عالی' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                  }`}>
                     مورد تایید فنی
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: SCM Closed-Loop Incident Log */}
      {activeTab === 'incident' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Create new incidents registry form */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-xs font-bold text-white pb-3 border-b border-slate-800 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-orange-500" />
              <span>ثبت گزارش رویداد امنیتی / ترابری</span>
            </h3>

            <form onSubmit={handleAddIncident} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">نوع رویداد امنیتی/عملیاتی</label>
                <select
                  value={incType}
                  onChange={(e) => setIncType(e.target.value as any)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-slate-200 border border-slate-800 rounded-lg focus:outline-none"
                >
                  <option value="تاخیر در جاده">تاخیر در جاده (خرابی شاسی)</option>
                  <option value="انحراف از مسیر GPS">انحراف از مسیر GPS</option>
                  <option value="خسارت بار">خسارت به محموله ذوبی</option>
                  <option value="حادثه ایمنی">حادثه رانندگی (تصادف جاده‌ای)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">سطح فوریت</label>
                <select
                  value={incSeverity}
                  onChange={(e) => setIncSeverity(e.target.value as any)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-slate-200 border border-slate-800 rounded-lg focus:outline-none"
                >
                  <option value="ملایم">ملایم (تخلف بدون تاخیر کوره)</option>
                  <option value="مهم">مهم (دیرکرد بارگیری ذوب)</option>
                  <option value="بحرانی">بحرانی (توقف خط کوره/سانحه جاده)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">موقعیت دقیق جغرافیا</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: کیلومتر ۳۰ آزادراه لار بندرعباس"
                  value={incLoc}
                  onChange={(e) => setIncLoc(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-white border border-slate-800 rounded-lg focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">شرح کامل رویداد</label>
                <textarea
                  required
                  rows={3}
                  placeholder="گزارش خطای لرزش باربند یا سانحه ترابری..."
                  value={incDesc}
                  onChange={(e) => setIncDesc(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-white border border-slate-800 rounded-lg focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-lg transition-colors"
              >
                ثبت در تراز امنیتی دیسپچ
              </button>
            </form>
          </div>

          {/* Active Incidents listing closed-loop tracker */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase border-b border-slate-800 pb-3 flex items-center justify-between">
              <span>داشبورد پیگیری و بستن رویدادها (Closed-Loop Logging Index)</span>
              <span className="text-[10px] text-slate-400 font-mono">آخرین رویدادهای باز و ایمن سازمانی</span>
            </h3>

            <div className="space-y-3.5 max-h-[460px] overflow-y-auto pr-1">
              {incidents.map(inc => (
                <div key={inc.id} className="p-4 bg-slate-950 rounded-xl border border-slate-850 space-y-3.5">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <span className={`text-[9px] px-2 py-0.5 rounded font-bold ${
                        inc.severity === 'بحرانی' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                        inc.severity === 'مهم' ? 'bg-amber-500/10 text-amber-400' : 'bg-slate-800 text-slate-300'
                      }`}>
                        فوریتی {inc.severity}
                      </span>
                      <h4 className="text-xs font-bold text-white mt-2 flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 text-orange-400 flex-shrink-0" />
                        <span>{inc.type}</span>
                      </h4>
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      inc.status === 'بسته شده' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400 animate-pulse'
                    }`}>
                      {inc.status}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-300 leading-relaxed pr-5">{inc.description}</p>

                  <div className="grid grid-cols-2 gap-3 text-[10px] text-slate-400 border-t border-slate-850 pt-2.5 bg-slate-900/40 p-2 rounded-lg">
                    <div>موقعیت: <span className="text-slate-200 font-semibold">{inc.location}</span></div>
                    <div>ثبت شده توسط: <span className="text-slate-200 font-medium">{inc.reporter}</span></div>
                  </div>

                  {/* Actions for admins to perform closed-loop analysis */}
                  {inc.status === 'باز' || inc.status === 'زیر بررسی' ? (
                    <div className="p-3 bg-slate-900 border border-slate-850 rounded-lg space-y-3">
                      <span className="text-[10px] text-slate-300 block font-bold">اقدام ریشه‌یابی فنی دیسپچ (رویه دوجانبه):</span>
                      <div className="flex flex-wrap gap-2 text-[10px]">
                        <button
                          onClick={() => {
                            const cause = prompt('علت ریشه‌ای وقوع دیرکرد سنگ سنگین یا انحراف:', 'فرسودگی بلبرینگ‌های کله کلاف');
                            const remedy = prompt('دستور یا راه‌حل نهایی جهت بستن پرونده:', 'مقاوم سازی و انتقال تانکر جدید');
                            if (cause && remedy) {
                              handleCloseIncident(inc.id, cause, remedy);
                            }
                          }}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded font-bold cursor-pointer"
                        >
                          رفع مشکل و بستن پرونده (Close Incident)
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-lg text-xs space-y-1.5">
                      <span className="text-emerald-400 font-bold block">ریشه‌یابی و راه حل ثبت شده:</span>
                      <p className="text-[11px] text-slate-400">{inc.rootCauseAnalysis}</p>
                      <p className="text-[11px] text-slate-300">اقدام: {inc.resolutionDetails}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: Emergency Broadcast panel */}
      {activeTab === 'emergency' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Radio className="w-5 h-5 text-rose-500 animate-pulse" />
            <h3 className="text-sm font-bold text-white">پنل ارتباطی ارتباطات اضطراری پیشرفته (Driver Emergency Protocol)</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Direct message dispatch box */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-4">
              <span className="text-xs font-bold text-slate-300 block">ارسال هشدار فوریتی به رانندگان مستقر در محورها</span>

              <div className="space-y-3 text-xs">
                <div className="space-y-1">
                  <label className="text-slate-400 block font-semibold">تماس سریع راننده:</label>
                  <select
                    className="w-full px-2.5 py-2 bg-slate-900 border border-slate-800 text-slate-200 rounded"
                    value={emergencyPhone}
                    onChange={(e) => setEmergencyPhone(e.target.value)}
                  >
                    {shipments.map(s => (
                      <option key={s.id} value={s.driverPhone}>{s.driverName} ({s.driverPhone}) - خودروی: {s.truckPlate}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400 block font-semibold text-rose-300">متن پیامک یا نوتیف اضطراری:</label>
                  <textarea
                    rows={4}
                    value={emergencyText}
                    onChange={(e) => setEmergencyText(e.target.value)}
                    className="w-full px-2.5 py-2 bg-slate-900 border border-slate-800 text-white rounded font-sans resize-none"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => alert(`پیامک اضطراری ارسال شد به شماره ${emergencyPhone}:\n\n"${emergencyText}"`)}
                    className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>ارسال پیام ترافیکی فوری</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => alert(`در حال شماره‌گیری تلفن اضطراری راننده ... تماس امن بندرعباس به شماره: ${emergencyPhone}`)}
                    className="py-2.5 px-4 bg-slate-800 hover:bg-slate-705 text-slate-300 border border-slate-700 rounded flex items-center justify-center cursor-pointer"
                    title="تماس مستقیم دیجیتالی"
                  >
                    <Phone className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Quick instructions protocol cards */}
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-850 space-y-4">
              <span className="text-xs font-bold text-slate-300 block">پروتکل مدیریت سوانح و ریزش بار (Kaveh Safety Directive 24)</span>

              <div className="space-y-3 text-[11px] text-slate-400 leading-relaxed">
                <div className="p-3 bg-red-950/20 border-r-4 border-red-500 rounded-l space-y-1">
                  <span className="font-bold text-red-400 block">فاز ۱: انحراف بدون دلیل GPS</span>
                  <p>ارسال پیام سیستم، دوجانبه سازی خط تماس راننده و بررسی پرونده تاخیر جاده از انبار دپوی قراضه.</p>
                </div>
                <div className="p-3 bg-amber-950/20 border-r-4 border-amber-500 rounded-l space-y-1">
                  <span className="font-bold text-amber-400 block">فاز ۲: خرابی شاسی یا بار در گردنه</span>
                  <p>اعزام کامیون ترانزیت کمکی، استعلام از داک بندر امام، به گوش رسانی دیسپچر، و ویرایش زمان در داک نوبت‌دهی.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
