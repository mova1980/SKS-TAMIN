/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Customer, OrderTracking } from '../types';
import { initialCustomers, initialOrderTrackings } from '../data';
import {
  Sparkles, Layers, Sliders, ShieldCheck, Box, RefreshCw, AlertTriangle, Plus, FileText,
  BarChart2, Coins, Settings, ArrowLeftRight, QrCode, ClipboardCheck, ArrowUpRight, DollarSign,
  UserCheck, PlaneTakeoff, Ship, CheckCircle2, ChevronRight, Download
} from 'lucide-react';

export function SalesCRM() {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [pipeline, setPipeline] = useState<OrderTracking[]>(initialOrderTrackings);
  const [activeTab, setActiveTab] = useState<'segments' | 'pipeline' | 'proforma'>('segments');

  // Selected customer for pro-forma
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>(initialCustomers[0].id);
  const activeCustomer = customers.find(c => c.id === selectedCustomerId) || customers[0];

  // Proforma inputs
  const [tons, setTons] = useState(5000);
  const [productType, setProductType] = useState('تختال صادراتی گرید A');
  const [deliveryTerms, setDeliveryTerms] = useState<'Ex-Works' | 'FOB'>('FOB');
  const [currency, setCurrency] = useState<'IRR' | 'USD' | 'AED'>('USD');

  // Rates
  const basePricePerTonUsd = 580; // USD per ton base
  const usdToIrrRate = 620000;
  const usdToAedRate = 3.67;

  // Compute dynamic credit grade label for UI
  const getCreditGrade = (score: number) => {
    if (score >= 800) return 'AAA';
    if (score >= 700) return 'AA';
    if (score >= 450) return 'A';
    return 'B';
  };

  // Compute dynamic discounts based on customer rating
  const getCreditClassificationDiscount = (score: number) => {
    if (score >= 800) return 0.05; // 5% discount
    if (score >= 700) return 0.03;  // 3% discount
    if (score >= 450) return 0.015; // 1.5% discount
    return 0.0;
  };

  const handleUpdatePipelineStatus = (orderId: string) => {
    const statuses: OrderTracking['status'][] = [
      'ثبت موقت', 'تایید مالی', 'در صف تولید', 'آماده بارگیری', 'در حال ارسال', 'تحویل شده'
    ];
    
    setPipeline(prev =>
      prev.map(ord => {
        if (ord.id === orderId) {
          const currentIdx = statuses.indexOf(ord.status);
          const nextIdx = (currentIdx + 1) % statuses.length;
          return {
            ...ord,
            status: statuses[nextIdx]
          };
        }
        return ord;
      })
    );
  };

  const getPipelineProgress = (status: OrderTracking['status']) => {
    switch (status) {
      case 'ثبت موقت': return 15;
      case 'تایید مالی': return 35;
      case 'در صف تولید': return 55;
      case 'آماده بارگیری': return 75;
      case 'در حال ارسال': return 90;
      case 'تحویل شده': return 100;
      default: return 10;
    }
  };

  // Billing Math calculations
  const compileProforma = () => {
    const creditDiscountRate = getCreditClassificationDiscount(activeCustomer.creditScore);
    const volumeDiscountRate = tons > 8000 ? 0.02 : 0.0; // 2% volume discount for large orders
    const totalDiscountRate = creditDiscountRate + volumeDiscountRate;

    const basePriceTotalUsd = tons * basePricePerTonUsd;
    const discountAmountUsd = basePriceTotalUsd * totalDiscountRate;

    const shippingPerTonUsd = deliveryTerms === 'FOB' ? 25 : 0; // $25 per ton for FOB Bandar Abbas
    const shippingTotalUsd = tons * shippingPerTonUsd;

    const vatRate = 0.09; // 9% tax (مالیات بر ارزش افزوده)
    const subtotalUsd = basePriceTotalUsd - discountAmountUsd + shippingTotalUsd;
    const vatAmountUsd = subtotalUsd * vatRate;
    const grandTotalUsd = subtotalUsd + vatAmountUsd;

    // Convert currency
    let displayBase, displayDiscount, displayShipping, displayVat, displayTotal;
    let symbol = '';

    if (currency === 'IRR') {
      displayBase = basePriceTotalUsd * usdToIrrRate;
      displayDiscount = discountAmountUsd * usdToIrrRate;
      displayShipping = shippingTotalUsd * usdToIrrRate;
      displayVat = vatAmountUsd * usdToIrrRate;
      displayTotal = grandTotalUsd * usdToIrrRate;
      symbol = 'ریال';
    } else if (currency === 'AED') {
      displayBase = basePriceTotalUsd * usdToAedRate;
      displayDiscount = discountAmountUsd * usdToAedRate;
      displayShipping = shippingTotalUsd * usdToAedRate;
      displayVat = vatAmountUsd * usdToAedRate;
      displayTotal = grandTotalUsd * usdToAedRate;
      symbol = 'AED';
    } else {
      displayBase = basePriceTotalUsd;
      displayDiscount = discountAmountUsd;
      displayShipping = shippingTotalUsd;
      displayVat = vatAmountUsd;
      displayTotal = grandTotalUsd;
      symbol = '$';
    }

    return {
      base: displayBase,
      discount: displayDiscount,
      shipping: displayShipping,
      vat: displayVat,
      total: displayTotal,
      symbol,
      discountPercentage: (totalDiscountRate * 100).toFixed(1),
      basePerTon: currency === 'IRR' ? (basePricePerTonUsd * usdToIrrRate) : currency === 'AED' ? (basePricePerTonUsd * usdToAedRate) : basePricePerTonUsd
    };
  };

  const proforma = compileProforma();

  return (
    <div className="space-y-6">
      {/* Sub navigation bar */}
      <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl flex flex-wrap gap-2">
        <button
          onClick={() => setActiveTab('segments')}
          className={`text-xs px-4 py-2 rounded-lg font-bold transition-all cursor-pointer ${
            activeTab === 'segments' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
           بخش‌بندی استراتژیک مشتریان و کاتریولوژی
        </button>
        <button
          onClick={() => setActiveTab('pipeline')}
          className={`text-xs px-4 py-2 rounded-lg font-bold transition-all cursor-pointer ${
            activeTab === 'pipeline' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
           پیگیری گام‌به‌گام چرخه سفارشات (Order Pipeline)
        </button>
        <button
          onClick={() => setActiveTab('proforma')}
          className={`text-xs px-4 py-2 rounded-lg font-bold transition-all cursor-pointer ${
            activeTab === 'proforma' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          📋 صدور پیش‌فاکتور هوشمند چندارزی (Billing Engine)
        </button>
      </div>

      {/* Main Blocks */}

      {/* TAB 1: Strategic customers classification */}
      {activeTab === 'segments' && (
        <div className="space-y-6">
          <div className="p-4.5 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
            <span className="text-xs font-bold text-orange-400 flex items-center gap-1.5">
              <UserCheck className="w-4 h-4" />
              <span>موتور تحلیل اعتبار و تخفیف وفاداری مشتری کلاینت (Kaveh Loyalty Core)</span>
            </span>
            <p className="text-[11px] text-slate-450 leading-relaxed text-right">
              سیستم به صورت خودکار با ارزیابی سابقه بانکی، رتبه اعتباری شاد (AAA تا C) و تناژ خرید انباشته مشتری، تخفیفات پویای ویژه کلوپ همکاران را برای صورت‌حساب صادراتی تخصیص می‌دهد.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {customers.map(cust => (
              <div key={cust.id} className="bg-slate-900 border border-slate-800 p-4.5 rounded-xl flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex justify-between items-start gap-1">
                    <div>
                      <span className="text-[10px] text-slate-500 font-mono block">کد اعتباری: {cust.id.toUpperCase()}</span>
                      <h4 className="text-xs font-black text-white leading-tight block hover:text-orange-450">{cust.name}</h4>
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-black font-mono ${
                      cust.creditScore >= 800 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                      cust.creditScore >= 700 ? 'bg-indigo-500/10 text-indigo-400' : 'bg-amber-500/10 text-amber-400'
                    }`}>
                      شاخص اعتباری: {getCreditGrade(cust.creditScore)} ({cust.creditScore})
                    </span>
                  </div>

                  <div className="text-[10px] text-slate-400 space-y-1 pt-2 border-t border-slate-850">
                    <div>دسته‌بندی تجاری RFM: <span className="text-slate-200 font-bold">{cust.rfmSegment}</span></div>
                    <div>سابقه همکاری مستمر: <span className="text-slate-200 font-semibold">{cust.collaborationYears} سال</span></div>
                    <div>آدرس دفتر بازرگانی خریدار: <span className="text-slate-300 block mt-1 truncate">{cust.address}</span></div>
                    <div className="flex justify-between text-[9px] text-slate-500 pt-1.5 border-t border-slate-800/60">
                      <span>بدهی جاری: {(cust.outstandingBalanceIrr / 10000000).toLocaleString()} میلیون ریال</span>
                      <span>سقف فروش اعتباری مصوب: {(cust.approvedCreditLimitIrr / 10000000).toLocaleString()} میلیون ریال</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center bg-slate-950 p-2.5 rounded-lg text-[10px] border border-slate-850">
                  <span className="text-slate-500">تخفیف پویای ارزیابی اعتبار:</span>
                  <span className="font-mono text-emerald-400 font-bold">{(getCreditClassificationDiscount(cust.creditScore) * 100).toFixed(1)}٪</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Dynamic Order Pipeline lifecycle */}
      {activeTab === 'pipeline' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-white">ردیاب مراحل قانونی ترخیص و مانیتورینگ باسکول خروجی کاوه</span>
            <span className="text-[10px] text-slate-400 font-mono">سفارشات عمده صادراتی تختال و بیلت کاوه</span>
          </div>

          <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
            {pipeline.map(ord => (
              <div key={ord.id} className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-3">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div>
                    <span className="text-[10px] text-orange-400 font-mono font-bold leading-none block">شماره سفارش: {ord.orderNumber}</span>
                    <h4 className="text-xs font-black text-white mt-1">{ord.customerName} - {ord.productType}</h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-slate-400 font-mono font-bold">تعداد: {ord.qtyTons.toLocaleString()} تن</span>
                    <button
                      onClick={() => handleUpdatePipelineStatus(ord.id)}
                      className="px-2.5 py-1.5 bg-orange-600/10 hover:bg-orange-600/25 border border-orange-500/20 text-orange-450 hover:text-white rounded text-[9px] font-bold cursor-pointer transition-all"
                    >
                       تغییر گام گردشکار
                    </button>
                  </div>
                </div>

                {/* Progress bar visualizer */}
                <div className="p-3 bg-slate-900 border border-slate-855 rounded-lg space-y-2 text-xs">
                  <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                    <span>گام جاری فرآیند: <b className="text-slate-200">{ord.status}</b></span>
                    <span className="text-orange-400 font-mono">{getPipelineProgress(ord.status)}٪ تکمیل شده</span>
                  </div>
                  <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-orange-500 h-full transition-all duration-555" style={{ width: `${getPipelineProgress(ord.status)}%` }} />
                  </div>
                </div>

                <div className="flex gap-4 text-[9px] text-slate-500 pr-1">
                  <span>تاریخ ثبت حواله: {ord.placedDate}</span>
                  <span>مجموع ارزش فاکتور: <span className="text-slate-300 font-semibold">{(ord.invoiceAmountIrr / 10000000).toLocaleString()} میلیون ریال</span></span>
                  {ord.shippingPlate && <span>پلاک کفی لجستیک: <span className="text-orange-400 font-mono font-bold">{ord.shippingPlate}</span></span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: Dynamic Billing multi-currency proforma */}
      {activeTab === 'proforma' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Proforma drafting input parameters */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase border-b border-slate-800 pb-3 flex items-center gap-1.5">
              <Settings className="w-4 h-4 text-orange-500" />
              <span>تنظیم هوشمند پارامترهای پیش‌فاکتور</span>
            </h3>

            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">انتخاب خریدار مصوب</label>
                <select
                  value={selectedCustomerId}
                  onChange={(e) => setSelectedCustomerId(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-slate-200 border border-slate-800 rounded-lg focus:outline-none"
                >
                  {customers.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({getCreditGrade(c.creditScore)})</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">نوع کلا و گرید فولادی</label>
                <select
                  value={productType}
                  onChange={(e) => setProductType(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-950 text-slate-200 border border-slate-800 rounded-lg focus:outline-none"
                >
                  <option value="تختال صادراتی گرید A">تختال صادراتی گرید A</option>
                  <option value="شمش بیلت کالیبره ۱۵۰">شمش بیلت کالیبره ۱۵۰</option>
                  <option value="میلگرد میلگرد صنعتی A4">میلگرد میلگرد صنعتی A4</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block font-medium">حجم معامله (تن متری)</label>
                <input
                  type="number"
                  required
                  value={tons}
                  onChange={(e) => setTons(Number(e.target.value))}
                  className="w-full px-2.5 py-2 bg-slate-950 text-white border border-slate-800 rounded-lg focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 block font-medium">شرایط تحویل بارگیری</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setDeliveryTerms('Ex-Works')}
                      className={`py-1 rounded text-[10px] font-bold ${
                        deliveryTerms === 'Ex-Works' ? 'bg-orange-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-850'
                      }`}
                    >
                      EXW کارخانه
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryTerms('FOB')}
                      className={`py-1 rounded text-[10px] font-bold ${
                        deliveryTerms === 'FOB' ? 'bg-orange-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-850'
                      }`}
                    >
                      FOB رجایی
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 block font-medium">ارز مبنای پیش‌فاکتور</label>
                  <select
                    value={currency}
                    onChange={(e: any) => setCurrency(e.target.value)}
                    className="w-full px-2 py-1.5 bg-slate-950 border border-slate-800 rounded text-slate-300 focus:outline-none"
                  >
                    <option value="USD">دلار آمریکا ($)</option>
                    <option value="IRR">ریال ایران (Irr)</option>
                    <option value="AED">درهم امارات (Aed)</option>
                  </select>
                </div>
              </div>

            </div>
          </div>

          {/* Gorgeous generated Pro-Forma Invoice sheet */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] text-orange-400 font-bold block">موتور فاکتور زنی هوشمند</span>
                <span className="text-xs font-black text-white">پیش‌فاکتور صادراتی فروش کالا</span>
              </div>
              <button
                onClick={() => alert(`ثبت پیش‌فاکتور نهایی موفقیت‌آمیز بود.\nارز: ${currency} به مبلغ کل ${proforma.total.toLocaleString()} صادر و در دیتابیس مجمع ثبت گردید.`)}
                className="px-3 py-1.5 bg-orange-600 hover:bg-orange-500 text-white font-bold text-[10px] rounded flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>صدور و ثبت نهایی پیش‌فاکتور</span>
              </button>
            </div>

            {/* Simulated Proforma Header */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 text-xs space-y-3 font-sans" dir="rtl">
              <div className="flex justify-between border-b border-slate-850 pb-2.5">
                <div>
                  <span className="text-white font-black block text-sm">شرکت فولاد کاوه جنوب کیش</span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">منطقه ویژه اقتصادی خلیج فارس، بندرعباس</span>
                </div>
                <div className="text-left" dir="ltr">
                  <span className="text-slate-400 block">سند: KSC-PI-2026-0542</span>
                  <span className="text-slate-505 mt-1 block">تاریخ صادر: ۱۴۰۵/۰۳/۱۲</span>
                </div>
              </div>

              {/* Customer and terms */}
              <div className="grid grid-cols-2 gap-4 text-[11px] bg-slate-900/40 p-3 rounded-lg border border-slate-850">
                <div>
                  <span className="text-slate-500 block">خریدار:</span>
                  <span className="text-slate-200 font-bold block mt-1">{activeCustomer.name}</span>
                  <span className="text-[10px] text-slate-400 mt-0.5 block">شاخص اعتبار: {getCreditGrade(activeCustomer.creditScore)} ({activeCustomer.creditScore})</span>
                </div>
                <div>
                  <span className="text-slate-500 block">شرایط بارگیری و پرداخت:</span>
                  <span className="text-slate-200 font-bold block mt-1">{deliveryTerms} {deliveryTerms === 'FOB' ? 'Bandar Abbas Port' : 'Ex-Works Steel Plant'}</span>
                  <span className="text-[10px] text-slate-400 mt-0.5 block">ارز معامله: {currency}</span>
                </div>
              </div>

              {/* Line items invoice table */}
              <div className="space-y-2 pt-2">
                <div className="grid grid-cols-4 font-bold text-slate-400 border-b border-slate-850 pb-1.5 text-[10px]">
                  <span>شرح تعهد</span>
                  <span className="text-center">تناژ</span>
                  <span className="text-center">نرخ واحد ({proforma.symbol})</span>
                  <span className="text-left">قیمت کل ({proforma.symbol})</span>
                </div>

                <div className="grid grid-cols-4 text-slate-200 border-b border-slate-850/40 py-1.5 text-[11px]">
                  <span className="font-semibold">{productType}</span>
                  <span className="text-center font-mono font-bold">{tons.toLocaleString()} تن</span>
                  <span className="text-center font-mono">{proforma.basePerTon.toLocaleString()}</span>
                  <span className="text-left font-mono font-bold">{proforma.base.toLocaleString()}</span>
                </div>
              </div>

              {/* Mathematical calculation results */}
              <div className="space-y-1.5 pt-2 border-t border-slate-850 text-[11px] text-slate-400">
                <div className="flex justify-between">
                  <span>تخفیف پویای مشتری ({proforma.discountPercentage}٪):</span>
                  <span className="font-mono text-emerald-400 font-bold">({proforma.discount.toLocaleString()}) {proforma.symbol}</span>
                </div>
                {deliveryTerms === 'FOB' && (
                  <div className="flex justify-between">
                    <span>هزینه حمل جاده‌ای و داک اسکله رجایی ($۲۵ تن):</span>
                    <span className="font-mono text-slate-200 font-semibold">{proforma.shipping.toLocaleString()} {proforma.symbol}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>مالیات بر ارزش افزوده (۹٪ مالیات ملی قانون مالیاتی):</span>
                  <span className="font-mono text-slate-350">{proforma.vat.toLocaleString()} {proforma.symbol}</span>
                </div>
                <div className="flex justify-between text-base font-black text-orange-400 pt-2 border-t border-slate-850">
                  <span>مجموع ناخالص صادر فاکتور (تسویه LC):</span>
                  <span className="font-mono">{proforma.total.toLocaleString()} {proforma.symbol}</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
