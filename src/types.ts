/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// User and Profile Roles
export type UserRole = 'Admin' | 'ProcurementManager' | 'LogisticsOperator' | 'ProductionPlanner' | 'MaintenanceEngineer' | 'SalesDirector';

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  role: UserRole;
  email: string;
  phone: string;
  avatarUrl?: string;
  lastLogin?: string;
}

// SMART PROCUREMENT (SCM)
export interface Supplier {
  id: string;
  name: string; // نام تامین‌کننده
  type: 'داخلی' | 'خارجی';
  mainMaterial: string; // ماده اولیه اصلی تامین (آهن اسفنجی، گندله، قراضه، فرومنگنز و ...)
  certifications: string[]; // گواهینامه‌ها مانند ISO 28000
  otifRate: number; // امتیاز On-Time In-Full (0-100)
  qualityRate: number; // امتیاز کیفیت (0-100)
  priceRate: number; // امتیاز رقابت قیمتی (0-100)
  responseRate: number; // سرعت پاسخگویی دفتری (0-100)
  complianceRate: number; // امتیاز انطباق با مقررات (0-100)
  overallScore: number; // امتیاز نهایی محاسبه شده
  riskStatus: 'کم ریسک' | 'ریسک متوسط' | 'بحرانی';
  riskReasons: string[]; // دلایل اعلام ریسک
  collaborationsCount: number; // تعداد دفعات همکاری
  managerName: string;
  refPhone: string;
}

export interface SCMContract {
  id: string;
  contractNumber: string;
  supplierId: string;
  supplierName: string;
  title: string;
  materialType: string;
  quantityTons: number;
  pricePerTonIrr: number;
  startDate: string;
  endDate: string;
  status: 'فعال' | 'در حال انقضا' | 'منقضی شده';
  guaranteeAmountIrr: number; // مبلغ ضمانت‌نامه
  paymentTerms: string; // شرایط پرداخت
}

export interface MaterialPricePoint {
  date: string;
  materialType: string;
  globalPriceUsd: number; // قیمت جهانی به دلار
  domesticPriceIrr: number; // قیمت داخلی به ریال/کیلوگرم
}

// SMART LOGISTICS (TMS)
export interface Shipment {
  id: string;
  consignmentCode: string; // کد محموله
  materialName: string;
  weightTons: number;
  carrierCo: string; // نام شرکت حمل
  driverName: string;
  driverPhone: string;
  truckPlate: string;
  origin: string;
  destination: string;
  status: 'در حال بارگیری' | 'در مسیر' | 'متوقف/تاخیر' | 'تخلیه شده';
  lat: number;
  lng: number;
  speed: number; // سرعت لحظه‌ای
  departureTime: string;
  estimatedDelivery: string;
  deviceBattery: number; // شارژ ردیاب
}

export interface DockSlot {
  id: string;
  gateNumber: string; // شماره داک / گیت تخلیه
  scheduledTime: string; // زمان رزرو
  priority: 'عادی' | 'صادراتی/فوری' | 'کالای حساس';
  truckLicense: string;
  driverName: string;
  cargoType: string;
  status: 'در انتظار' | 'کنار داک' | 'تخلیه فعال' | 'خارج شده';
  allocatedCarrier: string;
}

export interface Carrier {
  id: string;
  name: string;
  otifRate: number;
  fleetSize: number;
  activeTrucks: number;
  healthStatus: 'عالی' | 'متوسط' | 'نیازمند اصلاح';
  costComparisonIdx: number; // رده‌بندی قیمتی
}

export interface SCMIncident {
  id: string;
  consignmentCode?: string;
  type: 'تاخیر در جاده' | 'خسارت بار' | 'انحراف از مسیر GPS' | 'حادثه ایمنی' | 'نقض قوانین ترافیکی/بار';
  severity: 'ملایم' | 'مهم' | 'بحرانی';
  timestamp: string;
  location: string;
  description: string;
  driverContacted: boolean;
  reporter: string;
  status: 'باز' | 'زیر بررسی' | 'بسته شده';
  rootCauseAnalysis?: string;
  resolutionDetails?: string;
  photoUrl?: string;
}

// SMART MRP & INVENTORY
export interface ProductionOrder {
  id: string;
  orderCode: string;
  productType: 'تختال (Slab)' | 'شمش فولادی (Billet)' | 'میلگرد صنعتی' | 'ورق فولادی';
  quantityTons: number;
  customerName: string;
  priority: 'عادی' | 'بالا' | 'فوق بحرانی';
  status: 'پیش‌نویس' | 'برنامه‌ریزی شده' | 'در حال تولید' | 'کامل شده';
  targetDate: string;
  requiredSpongeIronTons: number;
  requiredScrapTons: number;
}

export interface InventoryItem {
  id: string;
  code: string;
  name: string;
  category: 'مواد اولیه' | 'محصول اصلی' | 'قطعه یدکی حساس' | 'مواد نسوز';
  quantityTons: number;
  unit: string;
  safetyStock: number; // حداقل موجودی ایمن
  rop: number; // نقطه سفارش پویا Reorder Point
  leadTimeDays: number;
  averageDailyUsage: number;
  location: string; // آدرس انبار فیزیکی (مثلا انبار غرب - قفسه C)
  lastCycleCountDate: string;
}

// PREDICTIVE MAINTENANCE (PDM)
export interface MaintenanceLog {
  id: string;
  assetId: string;
  assetName: string;
  failureType: string;
  startTime: string;
  endTime: string;
  technician: string;
  replacementParts: string[];
  rootCause: string;
  status: 'پایان یافته' | 'در حال اقدام';
}

export interface Equipment {
  id: string;
  name: string; // مثلاً کوره قوس الکتریکی شماره ۱
  code: string;
  section: 'Steelmaking - فولادسازی' | 'Direct Reduction - احیاء مستقیم' | 'Rolling Mill - نورد' | 'Utility - تاسیسات جانبی';
  mtbfHours: number; // شاخص میانگین زمان بین خرابی‌ها
  mttrHours: number; // شاخص میانگین زمان تعمیر
  healthScore: number; // امتیاز سلامت (0-100)
  status: 'آماه به کار' | 'خراب' | 'در حال تعمیر پیشگیرانه' | 'هشدار ریسک بالا';
  failurePredictionDays: number; // تخمین روز باقی‌مانده تا احتمال بالای خرابی
  vibrationMmS: number; // سنسور لرزش (آستانه نرمال زیر ۵)
  temperatureC: number; // سنسور دما
  currentAmperage: number; // سنسور جریان برق کوره
  neededSpareParts: string[]; // قطعات یدکی مورد نیاز در صورت اورهال
}

// SMART SALES & CRM
export interface Customer {
  id: string;
  name: string;
  managerName: string;
  phone: string;
  creditScore: number; // امتیاز اعتباری (0-1000)
  suggestedCreditLimitIrr: number; // سقف اعتبار پیشنهادی سیستم
  approvedCreditLimitIrr: number; // سقف اعتبار مصوب
  outstandingBalanceIrr: number; // بدهی جاری
  collaborationYears: number;
  recencyDays: number; // چند روز پیش خرید داشته است
  frequencyScore: number; // دفعات خرید در سال
  monetaryScoreIrr: number; // مبلغ کل خرید سالانه به ریال
  rfmSegment: 'طلایی (استراتژیک)' | 'وفادار' | 'در معرض ریزش' | 'جدید / کم‌کار';
  address: string;
}

export interface OrderTracking {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  productType: string;
  qtyTons: number;
  placedDate: string;
  status: 'ثبت موقت' | 'تایید مالی' | 'در صف تولید' | 'آماده بارگیری' | 'در حال ارسال' | 'تحویل شده';
  shippingPlate?: string;
  currentLat?: number;
  currentLng?: number;
  invoiceFileUrl?: string;
  invoiceAmountIrr: number;
}

// Chat message format for assistants
export interface AssistantChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
