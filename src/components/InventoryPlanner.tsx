/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ProductionOrder, InventoryItem } from '../types';
import { initialProductionOrders, initialInventoryItems } from '../data';
import {
  Sparkles, Layers, Sliders, ShieldCheck, Box, RefreshCw, AlertTriangle, Plus, FileText,
  BarChart2, Coins, Settings, ArrowLeftRight, QrCode, ClipboardCheck
} from 'lucide-react';

export function InventoryPlanner() {
  const [productionOrders, setProductionOrders] = useState<ProductionOrder[]>(initialProductionOrders);
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventoryItems);
  const [activeTab, setActiveTab] = useState<'mrp' | 'rop' | 'wms' | 'demand'>('mrp');

  // MRP New simulation order inputs
  const [productType, setProductType] = useState<'تختال (Slab)' | 'شمش فولادی (Billet)' | 'میلگرد صنعتی'>('تختال (Slab)');
  const [tonsRequired, setTonsRequired] = useState(10000);
  const [customer, setCustomer] = useState('');
  const [priority, setPriority] = useState<'عادی' | 'بالا' | 'فوق بحرانی'>('عادی');

  // WMS Scanner Simulation State
  const [scannedCode, setScannedCode] = useState('');
  const [scanQty, setScanQty] = useState(100);
  const [scanAction, setScanAction] = useState<'in' | 'out'>('in');

  // Dynamic ROP Configuration Variables
  const [serviceLevelZ, setServiceLevelZ] = useState(1.65); // 95% service level
  const [usageStdev, setUsageStdev] = useState(45); // Standard deviation of daily usage

  // Macro Factors for Demand Forecast
  const [usdRateIrr, setUsdRateIrr] = useState(620000); // IRR per USD
  const [globalSteelIdx, setGlobalSteelIdx] = useState(640); // USD per ton

  // Calculation function for Dynamic ROP
  // Formula: ROP = (AverageDailyUsage * LeadTime) + (Z * StdDev * sqrt(LeadTime))
  const calculateDynamicROP = (avgUsage: number, leadTime: number) => {
    const leadTimeSqrt = Math.sqrt(leadTime);
    const safetyStock = Number((serviceLevelZ * usageStdev * leadTimeSqrt).toFixed(0));
    const demandDuringLead = avgUsage * leadTime;
    return Number((demandDuringLead + safetyStock).toFixed(0));
  };

  const handleCreateMRPOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer) return;

    // Iron & Scrap proportions: typically 1 ton of steel requires ~1.2 tons of Sponge Iron and 0.15 tons of Scrap
    const reqSponge = tonsRequired * 1.2;
    const reqScrap = tonsRequired * 0.15;

    const newOrder: ProductionOrder = {
      id: `ord-${Date.now()}`,
      orderCode: `KSC-MRP-2026-0${productionOrders.length + 61}`,
      productType,
      quantityTons: tonsRequired,
      customerName: customer,
      priority,
      status: 'برنامه‌ریزی شده',
      targetDate: '۱۴۰۵/۰۴/۳۰',
      requiredSpongeIronTons: reqSponge,
      requiredScrapTons: reqScrap
    };

    setProductionOrders([newOrder, ...productionOrders]);
    setCustomer('');
  };

  const handleWMSBarcodeScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scannedCode) return;

    // Find inventory item by code
    const itemIdx = inventory.findIndex(item => item.code === scannedCode);
    if (itemIdx === -1) {
      alert('کد کالا در دیتابیس انبار کاوه یافت نشد!');
      return;
    }

    const item = inventory[itemIdx];
    let newQty = item.quantityTons;

    if (scanAction === 'in') {
      newQty += scanQty;
    } else {
      if (newQty < scanQty) {
        alert('موجودی انبار کافی نیست!');
        return;
      }
      newQty -= scanQty;
    }

    const updated = [...inventory];
    updated[itemIdx] = {
      ...item,
      quantityTons: newQty,
      lastCycleCountDate: '۱۴۰۵/۰۳/۱۲ - اکنون'
    };

    setInventory(updated);
    alert(`تراکنش ثبت شد:\n${item.name}\nعملیات: ${scanAction === 'in' ? 'ورود به انبار' : 'خروج از انبار'}\nبه مقدار: ${scanQty} تن`);
    setScannedCode('');
  };

  return (
    <div className="space-y-6">
      {/* Sub tabs navigation block */}
      <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl flex flex-wrap gap-2">
        <button
          onClick={() => setActiveTab('mrp')}
          className={`text-xs px-4 py-2 rounded-lg font-bold transition-all cursor-pointer ${
            activeTab === 'mrp' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          برنامه‌ریزی هوشمند تولید (MRP Engine)
        </button>
        <button
          onClick={() => setActiveTab('rop')}
          className={`text-xs px-4 py-2 rounded-lg font-bold transition-all cursor-pointer ${
            activeTab === 'rop' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          محاسبه پویای نقطه سفارش (Dynamic ROP)
        </button>
        <button
          onClick={() => setActiveTab('wms')}
          className={`text-xs px-4 py-2 rounded-lg font-bold transition-all cursor-pointer ${
            activeTab === 'wms' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          مدیریت انبار پیشرفته (WMS RFID/Barcodes)
        </button>
        <button
          onClick={() => setActiveTab('demand')}
          className={`text-xs px-4 py-2 rounded-lg font-bold transition-all cursor-pointer ${
            activeTab === 'demand' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          پیش‌بینی فصلی تقاضا و فروش
        </button>
      </div>

      {/* Sections views */}

      {/* SECTION 1: AI-based MRP scheduler */}
      {activeTab === 'mrp' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Release and run MRP production plan */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase border-b border-slate-800 pb-3 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-orange-500" />
              <span>پیش‌نویس دستور تولید بهینه (MRP Compiler)</span>
            </h3>

            <form onSubmit={handleCreateMRPOrder} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">نوع محصول نهایی ریخته‌گری</label>
                <select
                  value={productType}
                  onChange={(e: any) => setProductType(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-slate-200 border border-slate-800 rounded-lg focus:outline-none"
                >
                  <option value="تختال (Slab)">تختال (Slab) صادراتی گرید A</option>
                  <option value="شمش فولادی (Billet)">شمش آلیاژی مگاپرس سایز ۱۵۰</option>
                  <option value="میلگرد صنعتی">میلگرد فولاد مقاوم ساختمانی آلیاژی</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">حجم درخواستی سفارش (تن)</label>
                <input
                  type="number"
                  required
                  value={tonsRequired}
                  onChange={(e) => setTonsRequired(Number(e.target.value))}
                  className="w-full px-2.5 py-2 bg-slate-950 text-white border border-slate-800 rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">مشتری استراتژیک تخصیص‌یافته</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: نورد لوله یزد یا صادرات کانتینری"
                  value={customer}
                  onChange={(e) => setCustomer(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-white border border-slate-800 rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">اولویت دستور ذوب</label>
                <select
                  value={priority}
                  onChange={(e: any) => setPriority(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-slate-200 border border-slate-800 rounded-lg"
                >
                  <option value="عادی">عادی (روند روتین کوره)</option>
                  <option value="بالا">بالا (تعهد زمانی جدی)</option>
                  <option value="فوق بحرانی">فوق بحرانی (ریخته‌گری فوری صادراتی)</option>
                </select>
              </div>

              {/* Machinery & PM logs warnings */}
              <div className="p-3 bg-red-950/20 border-r-4 border-red-500 rounded text-[10px] text-red-400 space-y-1">
                <span className="font-bold block">🚨 هشدار محدودیت کوره ذوب EAF-01:</span>
                <p>سیستم دیسپچ اعلام می‌کند کوره شماره ۱ دارای ناترازی لرزش است. ریتم ذوب بار با ۷۵٪ توان فیزیکی اعمال شود.</p>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-lg transition-colors"
                id="mrp-release-btn"
              >
                صدور و انتشار دستور تولید بهینه
              </button>
            </form>
          </div>

          {/* Table representing compiled MRP operations */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-4 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-white">برنامه‌ریزی احتیاجات مواد (MRP Operation Table)</span>
              <span className="text-[10px] text-slate-400 font-mono">محاسبه درگاه آهن اسفنجی و قراضه</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="bg-slate-950 text-slate-400 text-[10px] uppercase border-b border-slate-800">
                    <th className="p-2.5">کد دستور</th>
                    <th className="p-2.5">نوع محصول اصلی</th>
                    <th className="p-2.5">تناژ هدف (تن)</th>
                    <th className="p-2.5">نیاز آهن اسفنجی (تن)</th>
                    <th className="p-2.5">نیاز قراضه ذوبی (تن)</th>
                    <th className="p-2.5">مشتری</th>
                    <th className="p-2.5">وضعیت کارخانه</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {productionOrders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-slate-800/10 text-[11px]">
                      <td className="p-2.5 font-mono text-slate-300 font-bold">{ord.orderCode}</td>
                      <td className="p-2.5 font-bold text-slate-100">{ord.productType}</td>
                      <td className="p-2.5 font-mono text-slate-300">{ord.quantityTons.toLocaleString()}</td>
                      <td className="p-2.5 font-mono text-orange-400 font-bold">{ord.requiredSpongeIronTons.toLocaleString()}</td>
                      <td className="p-2.5 font-mono text-sky-400 font-bold">{ord.requiredScrapTons.toLocaleString()}</td>
                      <td className="p-2.5 text-slate-400">{ord.customerName}</td>
                      <td className="p-2.5">
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                          ord.status === 'در حال تولید' ? 'bg-amber-500/10 text-amber-400 font-sans' :
                          ord.status === 'برنامه‌ریزی شده' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-slate-800 text-slate-400'
                        }`}>
                          {ord.status}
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

      {/* SECTION 2: Dynamic ROP (Reorder point simulator) */}
      {activeTab === 'rop' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-3 gap-3">
            <div>
              <h3 className="text-xs font-bold text-white uppercase">تعیین پویای نقطه سفارش مجدد کالا (Dynamic ROP Calculator)</h3>
              <p className="text-[10px] text-slate-400 mt-1">تطبیق بلادرنگ ایمنی موجودی انبارها بر اساس دیرکرد لجستیک و انحراف معیار مصرف روزانه</p>
            </div>

            {/* Config Box variables for global math calculations */}
            <div className="flex flex-wrap items-center gap-3 bg-slate-950 p-2 border border-slate-800 rounded-md">
              <div className="text-right">
                <span className="text-[9px] text-slate-500 block">سطح اطمینان سرویس (Z-core)</span>
                <select
                  value={serviceLevelZ}
                  onChange={(e) => setServiceLevelZ(Number(e.target.value))}
                  className="bg-transparent text-xs text-orange-400 border-none outline-none font-bold focus:ring-0"
                >
                  <option value="1.65" className="bg-slate-950 text-slate-300">۹۵٪ سرویس (Z=1.65)</option>
                  <option value="1.96" className="bg-slate-950 text-slate-300">۹۹٪ سرویس (Z=1.96)</option>
                  <option value="2.33" className="bg-slate-950 text-slate-300">۹۹.۹٪ سرویس (Z=2.33)</option>
                </select>
              </div>
              <div className="text-right border-r border-slate-800 pr-3">
                <span className="text-[9px] text-slate-500 block">انحراف میانگین مصرف روزانه</span>
                <input
                  type="number"
                  className="bg-transparent text-xs text-sky-450 border-none outline-none font-bold w-12 text-center"
                  value={usageStdev}
                  onChange={(e) => setUsageStdev(Math.max(1, Number(e.target.value)))}
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="bg-slate-950 text-slate-400 text-[10px] border-b border-slate-800">
                  <th className="p-3">کد کالا</th>
                  <th className="p-3">عنوان کالا</th>
                  <th className="p-3">موجودی فعلی (تن)</th>
                  <th className="p-3">میانگین مصرف روزانه (تن)</th>
                  <th className="p-3">زمان تحویل (روز) (Lead Time)</th>
                  <th className="p-3">نقطه سفارش پویا (ROP)</th>
                  <th className="p-3">موجودی اطمینان فیزیکی</th>
                  <th className="p-3">وضعیت هشدار سفارش</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {inventory.map((item) => {
                  const computedROP = calculateDynamicROP(item.averageDailyUsage, item.leadTimeDays);
                  const isUnderROP = item.quantityTons < computedROP;
                  const safetyStockQty = computedROP - (item.averageDailyUsage * item.leadTimeDays);

                  return (
                    <tr key={item.id} className="hover:bg-slate-800/10 text-[11px]">
                      <td className="p-3 font-mono text-slate-400 font-bold">{item.code}</td>
                      <td className="p-3 font-semibold text-slate-100">{item.name}</td>
                      <td className="p-3 font-mono font-bold text-slate-200">{item.quantityTons.toLocaleString()}</td>
                      <td className="p-3 font-mono text-slate-300">{item.averageDailyUsage.toLocaleString()} / روز</td>
                      <td className="p-3 font-mono text-slate-300">{item.leadTimeDays} روز</td>
                      <td className="p-3 font-mono text-orange-400 font-bold">{computedROP.toLocaleString()} تن</td>
                      <td className="p-3 font-mono text-slate-400">{safetyStockQty.toLocaleString()} تن</td>
                      <td className="p-3">
                        {isUnderROP ? (
                          <div className="flex items-center gap-1 bg-red-500/10 text-red-400 border border-red-500/20 px-1.5 py-0.5 rounded text-[9px] font-bold w-fit animate-pulse">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            <span>سفارش فوری! (زیر سطح ROP)</span>
                          </div>
                        ) : (
                          <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-bold">
                            موجودی ایمن
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION 3: WMS Barcoding & shelf details */}
      {activeTab === 'wms' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Barcode / QR simulate transaction form */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase border-b border-slate-800 pb-3 flex items-center gap-1.5">
              <QrCode className="w-4 h-4 text-orange-500" />
              <span>شبیه‌ساز بارکدخوان و عملیات انبار (WMS Sandbox)</span>
            </h3>

            <p className="text-[10px] text-slate-400 leading-relaxed">
              با اسکن دستی کدهای انبار فولاد کاوه جنوب، ورود محموله ریلی قراضه یا خروج برای شارژ کوره را ثبت کنید.
            </p>

            <form onSubmit={handleWMSBarcodeScan} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">اسکن کالا با بارکد / دیتاترکینگ</label>
                <select
                  value={scannedCode}
                  onChange={(e) => setScannedCode(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-white border border-slate-800 rounded-lg focus:outline-none"
                  required
                >
                  <option value="">-- انتخاب کالای فیزیکی در انبار --</option>
                  {inventory.map(item => (
                    <option key={item.id} value={item.code}>{item.name} ({item.code})</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">نوع تراکنش انبارداری</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setScanAction('in')}
                    className={`py-2 rounded font-bold transition-all text-[11px] ${
                      scanAction === 'in' ? 'bg-emerald-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-850'
                    }`}
                  >
                     ورود کالا (FIFO)
                  </button>
                  <button
                    type="button"
                    onClick={() => setScanAction('out')}
                    className={`py-2 rounded font-bold transition-all text-[11px] ${
                      scanAction === 'out' ? 'bg-orange-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-850'
                    }`}
                  >
                     خروج کالا (برای کوره ذوب)
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">مقدار تناژ تراکنش (تن)</label>
                <input
                  type="number"
                  required
                  value={scanQty}
                  onChange={(e) => setScanQty(Number(e.target.value))}
                  className="w-full px-2.5 py-2 bg-slate-950 text-white border border-slate-800 rounded-lg focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-slate-800 hover:bg-slate-705 border border-slate-705 text-orange-400 hover:text-white font-bold rounded-lg transition-all flex items-center justify-center gap-1.5"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>ثبت تراکنش و شبیه‌سازی خواندمون</span>
              </button>
            </form>
          </div>

          {/* Physical bins and shelf storage locations list */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase border-b border-slate-800 pb-2 flex justify-between items-center">
              <span>مدیریت جانمایی اقلام و انبارگردانی دوره‌ای (FIFO/FEFO Log)</span>
              <span className="text-[10px] text-slate-400">اتصال به وب‌سامانه ERP انبار بندرعباس</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {inventory.map(item => (
                <div key={item.id} className="bg-slate-950 p-4 border border-slate-850 rounded-xl space-y-3">
                  <div className="flex justify-between items-start gap-1">
                    <div>
                      <span className="text-xs font-black text-white hover:text-orange-400 leading-tight block">{item.name}</span>
                      <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">{item.code}</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 bg-slate-900 text-slate-300 rounded font-bold">
                      {item.category}
                    </span>
                  </div>

                  <div className="text-[10px] text-slate-400 pt-2 border-t border-slate-850 space-y-1 leading-relaxed">
                    <div>محل دقیق انبار: <span className="text-slate-200 font-bold">{item.location}</span></div>
                    <div>آخرین انبارگردانی: <span className="font-mono text-slate-200 font-medium">{item.lastCycleCountDate}</span></div>
                    <div className="flex justify-between text-[9px] text-slate-500 pt-1.5">
                      <span>حداقل ایمنی کارخانه: {item.safetyStock} تن</span>
                      <span>سهم مصرف جاری: {item.averageDailyUsage} تن/روز</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 4: Sales Demand Forecast graphs */}
      {activeTab === 'demand' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-5">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-3 gap-2">
            <div>
              <h3 className="text-xs font-bold text-white">مدل هوشمند پیش‌بینی تقاضا (Prophet/LSTM Demand Forecast)</h3>
              <p className="text-[10px] text-slate-400 mt-1">پیش‌بینی فروش فصلی تختال صادراتی بر مبنای متغیرهای کلان اقتصادی و قیمت جهانی صنعت فولاد</p>
            </div>

            {/* Microeconomic Sliders representing high intelligence */}
            <div className="flex flex-wrap gap-2 text-xs bg-slate-950 p-2.5 border border-slate-850 rounded-lg">
              <div className="text-right">
                <span className="text-[8px] text-slate-500 block leading-tight">قیمت دلار نیما گمرکی دلار/ریال</span>
                <span className="text-[10px] text-orange-400 font-mono font-bold">{usdRateIrr.toLocaleString()} ریال</span>
                <input
                  type="range"
                  min="500000"
                  max="800000"
                  step="5000"
                  value={usdRateIrr}
                  onChange={(e) => setUsdRateIrr(Number(e.target.value))}
                  className="w-24 accent-orange-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer mt-1 block"
                />
              </div>
              <div className="text-right border-l border-slate-855 pr-3 pl-1">
                <span className="text-[8px] text-slate-500 block leading-tight">شاخص قیمت بیلت جهانی شین هوا</span>
                <span className="text-[10px] text-sky-400 font-mono font-bold">{globalSteelIdx} USD / تن</span>
                <input
                  type="range"
                  min="400"
                  max="800"
                  value={globalSteelIdx}
                  onChange={(e) => setGlobalSteelIdx(Number(e.target.value))}
                  className="w-24 accent-sky-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer mt-1 block"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4">
              <span className="text-[10px] text-slate-400 block font-semibold">نمودار پیش‌بینی فروش شمش شش‌ماهه اول ۱۴۰۵ (تولیدی کاوه - هزار تن)</span>

              {/* Custom responsive beautiful SVG bar chart representing predictions */}
              <div className="h-40 w-full relative flex items-end justify-between px-3 border-b border-l border-slate-800 pb-2">
                <div className="absolute left-1 top-2 text-[8px] text-slate-600">۵۰k تن</div>
                <div className="absolute left-1 top-16 text-[8px] text-slate-600">۳۰k تن</div>
                <div className="absolute left-1 top-28 text-[8px] text-slate-600">۱۰k تن</div>

                <div className="flex flex-col items-center gap-1.5 w-14 text-center">
                  <span className="text-[8px] text-slate-400 font-mono">۲۲k (واقعی)</span>
                  <div className="w-6 bg-slate-800/80 rounded-t h-16" />
                  <span className="text-[8px] text-slate-500 font-bold">فروردین</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 w-14 text-center">
                  <span className="text-[8px] text-slate-400 font-mono">۲۸k (واقعی)</span>
                  <div className="w-6 bg-slate-800/80 rounded-t h-20" />
                  <span className="text-[8px] text-slate-500 font-bold">اردیبهشت</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 w-14 text-center">
                  <span className="text-[8px] text-slate-400 font-mono font-bold">۳۴k (پژوهش)</span>
                  <div className="w-6 bg-orange-600/35 border-t-2 border-orange-500 rounded-t h-24" />
                  <span className="text-[8px] text-orange-400 font-black">خرداد(آینده)</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 w-14 text-center">
                  <span className="text-[8px] text-slate-400 font-mono">۳۹k (LSTM)</span>
                  <div className="w-6 bg-orange-600/35 border-t-2 border-orange-500 rounded-t h-28" />
                  <span className="text-[8px] text-slate-500 font-bold">تیر</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 w-14 text-center">
                  <span className="text-[8px] text-slate-400 font-mono">۴۵k (LSTM)</span>
                  <div className="w-6 bg-orange-600/35 border-t-2 border-orange-500 rounded-t h-32" />
                  <span className="text-[8px] text-slate-500 font-bold">مرداد</span>
                </div>
              </div>
            </div>

            {/* Automated analytical advisor text box */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-xs font-bold text-orange-400 flex items-center gap-1.5">
                  <Coins className="w-4 h-4" />
                  <span>تطبیق فصلی بورس کالا</span>
                </span>
                <p className="text-[10px] text-slate-300 leading-relaxed text-right font-sans">
                  بر اساس ضرایب اعمال شده (نرخ ارز {usdRateIrr.toLocaleString()} ریال و بیلت {globalSteelIdx} دلاری)، تقاضای صنایع خودرویی و لوله‌سازی اهواز کوا تا ماه آینده رشد **سعودی ۱۲٪** خواهد داشت. تعجیل در تامین هرچه بیشتر آهن اسفنجی اکیداً سودآور است.
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800 text-[10px] text-slate-400">
                <span>تخمین درآمد صادراتی کاوه:</span>
                <span className="block text-xs font-black text-emerald-400 mt-0.5">{(tonsRequired * globalSteelIdx * 0.95).toLocaleString()} دلار ناخالص</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
