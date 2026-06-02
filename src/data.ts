/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  UserProfile,
  Supplier,
  SCMContract,
  MaterialPricePoint,
  Shipment,
  DockSlot,
  Carrier,
  SCMIncident,
  ProductionOrder,
  InventoryItem,
  MaintenanceLog,
  Equipment,
  Customer,
  OrderTracking
} from './types';

// -------------------------------------------------------------
// 1. Initial Users & Roles
// -------------------------------------------------------------
export const initialUsers: UserProfile[] = [
  {
    id: 'usr-1',
    name: 'محسن واحدی',
    username: 'admin',
    role: 'Admin',
    email: 'm.vahedi@southkaveh.ir',
    phone: '۰۹۱۲۳۴۵۶۷۸۹',
    avatarUrl: 'https://drive.google.com/file/d/18oO9ea3mBJBGQZYonKWxZ9VIxRZAIC8f/view?usp=sharing',
    lastLogin: '۱۴۰۵/۰۳/۱۲ - ۱۵:۳۰'
  },
  {
    id: 'usr-2',
    name: 'دکتر مریم رضایی',
    username: 'procurement_mgr',
    role: 'ProcurementManager',
    email: 'm.rezaei@southkaveh.ir',
    phone: '۰۹۱۲۲۲۲۲۲۲۲',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    lastLogin: '۱۴۰۵/۰۳/۱۲ - ۰۹:۱۵'
  },
  {
    id: 'usr-3',
    name: 'مهندس رضا کریمی',
    username: 'logistics_operator',
    role: 'LogisticsOperator',
    email: 'r.karimi@southkaveh.ir',
    phone: '۰۹۱۲۳۳۳۳۳۳۳',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    lastLogin: '۱۴۰۵/۰۳/۱۲ - ۱۴:۴۵'
  },
  {
    id: 'usr-4',
    name: 'مهندس سعید احمدی',
    username: 'production_planner',
    role: 'ProductionPlanner',
    email: 's.ahmadi@southkaveh.ir',
    phone: '۰۹۱۲۴۴۴۴۴۴۴',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    lastLogin: '۱۴۰۵/۰۳/۱۱ - ۱۰:۱۲'
  },
  {
    id: 'usr-5',
    name: 'دکتر جلال پناهی',
    username: 'maintenance_eng',
    role: 'MaintenanceEngineer',
    email: 'j.panahi@southkaveh.ir',
    phone: '۰۹۱۲۵۵۵۵۵۵۵',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
    lastLogin: '۱۴۰۵/۰۳/۱۲ - ۱۲:۰۰'
  },
  {
    id: 'usr-6',
    name: 'مهندس فریبا داوودی',
    username: 'sales_director',
    role: 'SalesDirector',
    email: 'f.davoodi@southkaveh.ir',
    phone: '۰۹۱۲۶۶۶۶۶۶۶',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    lastLogin: '۱۴۰۵/۰۳/۱۲ - ۱۶:۴۰'
  }
];

// -------------------------------------------------------------
// 2. Suppliers and Procurement Contracts
// -------------------------------------------------------------
export const initialSuppliers: Supplier[] = [
  {
    id: 'sup-1',
    name: 'شرکت معدنی و صنعتی گل‌گهر',
    type: 'داخلی',
    mainMaterial: 'کلوخه سنگ آهن و گندله',
    certifications: ['ISO 9001', 'ISO 28000', 'گواهی انطباق استاندارد ملی'],
    otifRate: 92,
    qualityRate: 95,
    priceRate: 88,
    responseRate: 90,
    complianceRate: 94,
    overallScore: 92.1,
    riskStatus: 'کم ریسک',
    riskReasons: [],
    collaborationsCount: 142,
    managerName: 'مهندس نصیری',
    refPhone: '۰۲۱-۸۸۸۸۴۴۴۴'
  },
  {
    id: 'sup-2',
    name: 'شرکت صنعتی معدنی چادرملو',
    type: 'داخلی',
    mainMaterial: 'کنسانتره آهن و گندله مرغوب',
    certifications: ['ISO 9001', 'ISO 14001', 'OHSAS 18001'],
    otifRate: 94,
    qualityRate: 92,
    priceRate: 85,
    responseRate: 88,
    complianceRate: 90,
    overallScore: 90.8,
    riskStatus: 'کم ریسک',
    riskReasons: [],
    collaborationsCount: 98,
    managerName: 'مهندس ضیایی',
    refPhone: '۰۳۵-۳۸۲۴۰۰۰۰'
  },
  {
    id: 'sup-3',
    name: 'بازرگانی آهن‌قراضه سپاهان آریا',
    type: 'داخلی',
    mainMaterial: 'قراضه ویژه و فوق‌ویژه',
    certifications: ['مجوز محیط زیست رده ۳', 'ISO 9001'],
    otifRate: 74,
    qualityRate: 80,
    priceRate: 72,
    responseRate: 75,
    complianceRate: 82,
    overallScore: 76.1,
    riskStatus: 'ریسک متوسط',
    riskReasons: ['نوسان خلوص در محموله‌های اخیر', 'تغییر ناگهانی کرایه حمل در قراردادها'],
    collaborationsCount: 56,
    managerName: 'آقای صادقی',
    refPhone: '۰۳۱-۳۶۲۸۰۰۰۰'
  },
  {
    id: 'sup-4',
    name: 'شرکت توسعه فرآوری مواد اول هند (Vardan Exim)',
    type: 'خارجی',
    mainMaterial: 'فرومنگنز پرکربن و فروسلیسیم',
    certifications: ['ISO 28000', 'SGS SGS Cert', 'REACH compliance'],
    otifRate: 81,
    qualityRate: 96,
    priceRate: 78,
    responseRate: 82,
    complianceRate: 88,
    overallScore: 83.9,
    riskStatus: 'ریسک متوسط',
    riskReasons: ['تاخیر گمرک رجایی بندرعباس در بازرسی بندری', 'نوسان نرخ برابری ارز در ثبت سفارش جدید'],
    collaborationsCount: 22,
    managerName: 'Mr. Devendra Patel',
    refPhone: '+91-22-67890123'
  },
  {
    id: 'sup-5',
    name: 'آهن رشت ترابر شمال',
    type: 'داخلی',
    mainMaterial: 'قراضه آهن مخلوط سبک و سنگین',
    certifications: [],
    otifRate: 58,
    qualityRate: 64,
    priceRate: 82,
    responseRate: 60,
    complianceRate: 70,
    overallScore: 64.6,
    riskStatus: 'بحرانی',
    riskReasons: ['تعداد تاخیرات پی‌درپی بیش از ۵ روز', 'اعتراض کارشناس آزمایشگاه به وجود ناخالصی خاک و روی در قراضه‌ها', 'عدم انطباق با ضوابط حمل فاقد پوشش مناسب جاده ای'],
    collaborationsCount: 19,
    managerName: 'آقای احمدی فلاح',
    refPhone: '۰۱۳-۳۳۴۴۸۸۹۹'
  }
];

export const initialSCMContracts: SCMContract[] = [
  {
    id: 'con-1',
    contractNumber: 'KSC-SCM-05-901',
    supplierId: 'sup-1',
    supplierName: 'شرکت معدنی و صنعتی گل‌گهر',
    title: 'تامین گندله سنگ آهن عیار۶۷٪ فاز ۴',
    materialType: 'گندله سنگ آهن',
    quantityTons: 150000,
    pricePerTonIrr: 42000000, // ریال برای هر تن
    startDate: '۱۴۰۵/۰۱/۱۵',
    endDate: '۱۴۰۵/۱۲/۲9',
    status: 'فعال',
    guaranteeAmountIrr: 630000000000, // ریال
    paymentTerms: 'ال سی داخلی ۶۰ روزه با تاییدیه بانک صادرات'
  },
  {
    id: 'con-2',
    contractNumber: 'KSC-SCM-05-902',
    supplierId: 'sup-3',
    supplierName: 'بازرگانی آهن‌قراضه سپاهان آریا',
    title: 'خرید مستمر قراضه فوق‌ویژه تناژ ۱۰ هزار تن',
    materialType: 'آهن قراضه',
    quantityTons: 10000,
    pricePerTonIrr: 215000000,
    startDate: '۱۴۰۵/۰۲/۰۱',
    endDate: '۱۴۰۵/۰۶/۳۱',
    status: 'در حال انقضا',
    guaranteeAmountIrr: 215000000000,
    paymentTerms: '۳۰٪ نقد همزمان با باسکول قبوض، مابقی طی چک صیادی ۱۵ روزه'
  },
  {
    id: 'con-3',
    contractNumber: 'KSC-SCM-05-903',
    supplierId: 'sup-4',
    supplierName: 'Vardan Exim (هند)',
    title: 'تامین و واردات فرومنگنز صنعتی تناژ بالا',
    materialType: 'فرومنگنز صنعتی',
    quantityTons: 3500,
    pricePerTonIrr: 540000000,
    startDate: '۱۴۰۴/۱۲/۰۱',
    endDate: '۱۴۰۵/۰۶/۳۰',
    status: 'فعال',
    guaranteeAmountIrr: 189000000000,
    paymentTerms: 'حواله ارزی نقدی نیمایی بر اساس بارنامه تخلیه اسکله کانتینری بهنمیر'
  },
  {
    id: 'con-4',
    contractNumber: 'KSC-SCM-04-880',
    supplierId: 'sup-5',
    supplierName: 'آهن رشت ترابر شمال',
    title: 'تهاتر آهن پیزال و ضایعاتی با بیلت سایز ۱۵۰',
    materialType: 'قراضه آهن مخلوط سبک و سنگین',
    quantityTons: 5000,
    pricePerTonIrr: 195000000,
    startDate: '۱۴۰۴/۰۶/۰۱',
    endDate: '۱۴۰۵/۰۲/۳۰',
    status: 'منقضی شده',
    guaranteeAmountIrr: 97500000000,
    paymentTerms: 'تحویل کالا در باسکول انبار و تهاتر کامل فصلی با کسر ۲ درصد کارمزد نورد'
  }
];

// Price Trends (Historical) for Time Series Representation
export const initialMaterialPrices: MaterialPricePoint[] = [
  { date: 'اسفند ۱۴۰۴', materialType: 'آهن اسفنجی', globalPriceUsd: 285, domesticPriceIrr: 142000 },
  { date: 'فروردین ۱۴۰۵', materialType: 'آهن اسفنجی', globalPriceUsd: 292, domesticPriceIrr: 145000 },
  { date: 'اردیبهشت ۱۴۰۵', materialType: 'آهن اسفنجی', globalPriceUsd: 310, domesticPriceIrr: 151000 },
  { date: 'خرداد ۱۴۰۵ (کنونی)', materialType: 'آهن اسفنجی', globalPriceUsd: 325, domesticPriceIrr: 156000 },

  { date: 'اسفند ۱۴۰۴', materialType: 'قراضه سنگین صنعتی', globalPriceUsd: 395, domesticPriceIrr: 182000 },
  { date: 'فروردین ۱۴۰۵', materialType: 'قراضه سنگین صنعتی', globalPriceUsd: 405, domesticPriceIrr: 186000 },
  { date: 'اردیبهشت ۱۴۰۵', materialType: 'قراضه سنگین صنعتی', globalPriceUsd: 412, domesticPriceIrr: 191000 },
  { date: 'خرداد ۱۴۰۵ (کنونی)', materialType: 'قراضه سنگین صنعتی', globalPriceUsd: 425, domesticPriceIrr: 198000 },

  { date: 'اسفند ۱۴۰۴', materialType: 'فرومنگنز پرکربن', globalPriceUsd: 1150, domesticPriceIrr: 520000 },
  { date: 'فروردین ۱۴۰۵', materialType: 'فرومنگنز پرکربن', globalPriceUsd: 1180, domesticPriceIrr: 535000 },
  { date: 'اردیبهشت ۱۴۰۵', materialType: 'فرومنگنز پرکربن', globalPriceUsd: 1210, domesticPriceIrr: 550000 },
  { date: 'خرداد ۱۴۰۵ (کنونی)', materialType: 'فرومنگنز پرکربن', globalPriceUsd: 1240, domesticPriceIrr: 565000 }
];

// -------------------------------------------------------------
// 3. Logistics & Tracking (TMS)
// -------------------------------------------------------------
export const initialCarriers: Carrier[] = [
  { id: 'car-1', name: 'لجستیک ترابری خلیج فارس بندر عباس', otifRate: 94, fleetSize: 120, activeTrucks: 85, healthStatus: 'عالی', costComparisonIdx: 1 },
  { id: 'car-2', name: 'امپراتوری حمل کاوه سیر قشم', otifRate: 91, fleetSize: 80, activeTrucks: 54, healthStatus: 'عالی', costComparisonIdx: 2 },
  { id: 'car-3', name: 'ترابری جنوب غربی اروند', otifRate: 85, fleetSize: 150, activeTrucks: 92, healthStatus: 'متوسط', costComparisonIdx: 3 },
  { id: 'car-4', name: 'تعاونی بومی ناوگان سنگین بندرعباس', otifRate: 72, fleetSize: 200, activeTrucks: 130, healthStatus: 'نیازمند اصلاح', costComparisonIdx: 4 }
];

export const initialShipments: Shipment[] = [
  {
    id: 'shp-1',
    consignmentCode: 'KSC-TRK-05-9302',
    materialName: 'اهن اسفنجی گندله',
    weightTons: 40,
    carrierCo: 'لجستیک ترابری خلیج فارس بندر عباس',
    driverName: 'جواد رنجبر',
    driverPhone: '۰۹۱۷۵۵۵۰۱۴۷',
    truckPlate: '۳۲ ع ۸۹۴ ایران ۸۴',
    origin: 'معدن گل‌گهر سیرجان',
    destination: 'انبار مواد اولیه فولاد کاوه (بندرعباس)',
    status: 'در مسیر',
    lat: 28.5, // در مسیر سیرجان به بندرعباس روی نقشه
    lng: 55.8,
    speed: 78,
    departureTime: '۱۴۰۵/۰۳/۱۲ - ۰۸:۰۰',
    estimatedDelivery: '۱۴۰۵/۰۳/۱۳ - ۱۲:۰۰',
    deviceBattery: 85
  },
  {
    id: 'shp-2',
    consignmentCode: 'KSC-TRK-05-9315',
    materialName: 'تختال صادراتی گرید A',
    weightTons: 50,
    carrierCo: 'امپراتوری حمل کاوه سیر قشم',
    driverName: 'محسن کمالی',
    driverPhone: '۰۹۱۱۲۲۲۳۳۴۴',
    truckPlate: '۱۱ ب ۵۶۲ ایران ۲۲',
    origin: 'خط ریخته‌گری فاز ۲ کاوه',
    destination: 'اسکله اختصاصی بندر شهید رجایی (صادرات)',
    status: 'در حال بارگیری',
    lat: 27.15,
    lng: 56.12,
    speed: 0,
    departureTime: '۱۴۰۵/۰۳/۱۲ - ۱۵:۰۰',
    estimatedDelivery: '۱۴۰۵/۰۳/۱۲ - ۱۷:۳۰',
    deviceBattery: 98
  },
  {
    id: 'shp-3',
    consignmentCode: 'KSC-TRK-05-9319',
    materialName: 'آهن قراضه چدنی صنعتی',
    weightTons: 35,
    carrierCo: 'ترابری جنوب غربی اروند',
    driverName: 'حسن عباسی',
    driverPhone: '۰۹۳۵۱۲۳۴۵۶۷',
    truckPlate: '۷۴ د ۹۸۷ ایران ۷۲',
    origin: 'انبار قراضه اصفهان',
    destination: 'کارخانه فولاد کاوه (ذوب و فولادسازی)',
    status: 'متوقف/تاخیر',
    lat: 29.8, // متوقف در لار
    lng: 54.2,
    speed: 0,
    departureTime: '۱۴۰۵/۰۳/۱۱ - ۰۹:۰۰',
    estimatedDelivery: '۱۴۰۵/۰۳/۱۳ - ۱۰:۰۰',
    deviceBattery: 42
  },
  {
    id: 'shp-4',
    consignmentCode: 'KSC-TRK-05-9325',
    materialName: 'بیلت صنعتی کاوه سایز ۱۵۰',
    weightTons: 45,
    carrierCo: 'لجستیک ترابری خلیج فارس بندر عباس',
    driverName: 'غلام مهدوی',
    driverPhone: '۰۹۱۷۸۷۶۵۴۳۲',
    truckPlate: '۸۳ ج ۸۱۲ ایران ۸۴',
    origin: 'فولاد کاوه جنوب کیش',
    destination: 'کارخانه نورد لوله یزد',
    status: 'درحال جابه جایی', // در مسیر یزد
    lat: 31.89,
    lng: 54.36,
    speed: 82,
    departureTime: '۱۴۰۵/۰۳/۱۲ - ۰۴:۰۰',
    estimatedDelivery: '۱۴۰۵/۰۳/۱۳ - ۱۶:۰۰',
    deviceBattery: 73
  } as unknown as Shipment
];

export const initialDockSlots: DockSlot[] = [
  {
    id: 'doc-1',
    gateNumber: 'داک شماره ۱ تخلیه پودر',
    scheduledTime: '۱۴۰۵/۰۳/۱۲ - ۱۰:۰۰',
    priority: 'صادراتی/فوری',
    truckLicense: '۳۲ ع ۸۹۴ ایران ۸۴',
    driverName: 'جواد رنجبر',
    cargoType: 'گندله سنگ آهن',
    status: 'کنار داک',
    allocatedCarrier: 'لجستیک ترابری خلیج فارس بندر عباس'
  },
  {
    id: 'doc-2',
    gateNumber: 'سرند و باک انبار نرم‌باره',
    scheduledTime: '۱۴۰۵/۰۳/۱۲ - ۱۱:۳۰',
    priority: 'عادی',
    truckLicense: '۱۷ ل ۵۲۴ ایران ۸۴',
    driverName: 'کریم مرادی',
    cargoType: 'سنگ آهن دانه‌بندی',
    status: 'در انتظار',
    allocatedCarrier: 'تعاونی سنگین بندر'
  },
  {
    id: 'doc-3',
    gateNumber: 'داک شرقی انبار قراضه فاز ۲',
    scheduledTime: '۱۴۰۵/۰۳/۱۲ - ۰۹:۰۰',
    priority: 'صادراتی/فوری',
    truckLicense: '۱۲ ق ۷۴۲ ایران ۷۸',
    driverName: 'احسان خدابنده',
    cargoType: 'قراضه صنعتی پرسی',
    status: 'تخلیه فعال',
    allocatedCarrier: 'ترابری جنوب غربی اروند'
  }
];

export const initialIncidents: SCMIncident[] = [
  {
    id: 'inc-1',
    consignmentCode: 'KSC-TRK-05-9288',
    type: 'انحراف از مسیر GPS',
    severity: 'مهم',
    location: 'محور حاجی‌آباد به سیرجان',
    timestamp: '۱۴۰۵/۰۳/۱۱ - ۱۷:۴۵',
    description: 'کامیون حامل سنگ آهک به مدت ۳ ساعت مسیر اصلی را ترک کرده و در موقعیت حومه‌ای توقف داشته است. بررسی راننده نشان می‌دهد برای ناهار رسمی و مشکلات پنچرگیری توقف نموده بود.',
    driverContacted: true,
    reporter: 'سیستم موقعیت‌یاب خودکار SCM',
    status: 'بسته شده',
    rootCauseAnalysis: 'خرابی لاستیک چرخ عقب و تاخیر در حضور امداد جاده‌ای هلال احمر، راننده تلفن همراه خود را روشن نگذاشته بود.',
    resolutionDetails: 'لاستیک تعویض گردید، تذکر کتبی به شرکت تعاونی لجستیک ابلاغ گردید.'
  },
  {
    id: 'inc-2',
    consignmentCode: 'KSC-TRK-05-9319',
    type: 'تاخیر در جاده',
    severity: 'بحرانی',
    location: 'گردنه تنباکویی بندرعباس',
    timestamp: '۱۴۰۵/۰۳/۱۲ - ۱۲:۳۰',
    description: 'توقف طولانی‌مدت به دلیل خرابی دیفرانسیل کله کامیون مجهز به سیستم ناوبری به همراه پاره شدن آکاردئون باربند حمل چدن.',
    driverContacted: true,
    reporter: 'اپراتور مانیتورینگ آنلاین ترافیک کاوه',
    status: 'زیر بررسی',
    rootCauseAnalysis: 'فرسودگی فاحش قطعات متحرک شاسی کامیون‌های شرکت ترابری جنوب غربی اروند.',
    resolutionDetails: 'کامیون کمکی برای باراندازی در جاده اعزام گردیده است.'
  }
];

// -------------------------------------------------------------
// 4. MRP & Warehouse Inventory
// -------------------------------------------------------------
export const initialProductionOrders: ProductionOrder[] = [
  {
    id: 'ord-1',
    orderCode: 'KSC-MRP-2026-061',
    productType: 'تختال (Slab)',
    quantityTons: 12000,
    customerName: 'فولاد مبارکه اصفهان (صنایع خودرویی)',
    priority: 'فوق بحرانی',
    status: 'در حال تولید',
    targetDate: '۱۴۰۵/۰۳/۳۰',
    requiredSpongeIronTons: 14400,
    requiredScrapTons: 1800
  },
  {
    id: 'ord-2',
    orderCode: 'KSC-MRP-2026-062',
    productType: 'شمش فولادی (Billet)',
    quantityTons: 8500,
    customerName: 'مدیریت صادرات تجارت کاوه جنوب کیش (صادرات حاشیه خلیج فارس)',
    priority: 'بالا',
    status: 'برنامه‌ریزی شده',
    targetDate: '۱۴۰۵/۰۴/۱۵',
    requiredSpongeIronTons: 10200,
    requiredScrapTons: 1250
  },
  {
    id: 'ord-3',
    orderCode: 'KSC-MRP-2026-063',
    productType: 'میلگرد صنعتی',
    quantityTons: 3000,
    customerName: 'تعاونی ساخت و ساز بنادر هرمزگان',
    priority: 'عادی',
    status: 'پیش‌نویس',
    targetDate: '۱۴۰۵/۰۴/۲۹',
    requiredSpongeIronTons: 3600,
    requiredScrapTons: 450
  }
];

export const initialInventoryItems: InventoryItem[] = [
  {
    id: 'inv-1',
    code: 'RM-SPONGE-001',
    name: 'آهن اسفنجی (کلوخه عیار ۹۳٪ CO-HRD)',
    category: 'مواد اولیه',
    quantityTons: 25400,
    unit: 'تن',
    safetyStock: 15000,
    rop: 18500,
    leadTimeDays: 4,
    averageDailyUsage: 1400,
    location: 'سیلوهای هوایی ذوب - فاز ۲',
    lastCycleCountDate: '۱۴۰۵/۰۳/۰۱'
  },
  {
    id: 'inv-2',
    code: 'RM-SCRAP-SNG',
    name: 'آهن قراضه سنگین صنعتی چدن',
    category: 'مواد اولیه',
    quantityTons: 4200,
    unit: 'تن',
    safetyStock: 6000,
    rop: 7800, // توجه: سطح موجودی از نقطه سفارش کمتر است! باید هشدار سفارش داده شود.
    leadTimeDays: 7,
    averageDailyUsage: 350,
    location: 'محوطه سرباز دپوی قراضه ذوب',
    lastCycleCountDate: '۱۴۰۵/۰۲/۲۸'
  },
  {
    id: 'inv-3',
    code: 'RM-ELECT-600',
    name: 'الکترود گرافیتی قطر ۶۰۰ میلی‌متر سن لئون',
    category: 'قطعه یدکی حساس',
    quantityTons: 145,
    unit: 'شاخه',
    safetyStock: 50,
    rop: 80,
    leadTimeDays: 45, // وارداتی سخت تامین
    averageDailyUsage: 2.1,
    location: 'انبار قطعات حساس سرپوشیده جنوب',
    lastCycleCountDate: '۱۴۰۵/۰۳/۰۵'
  },
  {
    id: 'inv-4',
    code: 'RM-DOLOMITE-P',
    name: 'دولومیت کلسینه پشم سنگ آهک',
    category: 'مواد نسوز',
    quantityTons: 3800,
    unit: 'تن',
    safetyStock: 2000,
    rop: 2800,
    leadTimeDays: 3,
    averageDailyUsage: 110,
    location: 'مخازن ذخیره سیلو کوره قوس',
    lastCycleCountDate: '۱۴۰۵/۰۲/۳۰'
  }
];

// -------------------------------------------------------------
// 5. Predictive Maintenance (PDM)
// -------------------------------------------------------------
export const initialEquipments: Equipment[] = [
  {
    id: 'eq-1',
    name: 'کوره قوس الکتریکی شماره ۱ (EAF-01)',
    code: 'KSC-EQ-EAF1',
    section: 'Steelmaking - فولادسازی',
    mtbfHours: 420,
    mttrHours: 8.5,
    healthScore: 68, // هشدار ریسک بالا
    status: 'هشدار ریسک بالا',
    failurePredictionDays: 4,
    vibrationMmS: 7.2, // آستانه بحرانی (باید زیر ۵ باشد)
    temperatureC: 1680,
    currentAmperage: 52000,
    neededSpareParts: ['پنل‌های مسی خنک‌کننده', 'بازوی نگهدارنده الکترود غربی'],
    failureLog: 'لرزش بیش از حد بازوی الکترود چپ در فاز تخلیه سرباره مکررا گزارش شده است.'
  } as unknown as Equipment,
  {
    id: 'eq-2',
    name: 'ماشین ریخته‌گری مداوم شماره ۲ (CCM-02)',
    code: 'KSC-EQ-CCM2',
    section: 'Steelmaking - فولادسازی',
    mtbfHours: 640,
    mttrHours: 12,
    healthScore: 94,
    status: 'آماه به کار',
    failurePredictionDays: 45,
    vibrationMmS: 1.8,
    temperatureC: 1530,
    currentAmperage: 1200,
    neededSpareParts: ['سگمنت رولرهای غلتکی ۳ و ۴', 'نازل نسوز تاندیش'],
    failureLog: 'سرویس اورهال ۵۰ روز قبل با موفقیت به پایان رسید، تمام فاکتورهای حرکتی پایدار است.'
  } as unknown as Equipment,
  {
    id: 'eq-3',
    name: 'کوره احیاء مستقیم قائم فاز ۱ (MIDREX-01)',
    code: 'KSC-EQ-MDRX1',
    section: 'Direct Reduction - احیاء مستقیم',
    mtbfHours: 1100,
    mttrHours: 36,
    healthScore: 82,
    status: 'در حال تعمیر پیشگیرانه',
    failurePredictionDays: 14,
    vibrationMmS: 3.1,
    temperatureC: 940,
    currentAmperage: 8500,
    neededSpareParts: ['سیلندر ولوهای گاز ورودی احیایی', 'نسوزهای نسوز داکت داغ'],
    failureLog: 'توقف برنامه‌ریزی شده فصلی ۱۲ ساعته برای تعویض واشر داکت تصفیه حرارتی گاز احیا.'
  } as unknown as Equipment,
  {
    id: 'eq-4',
    name: 'خط تصفیه غبار خروجی کوره ذوب (FTP-02)',
    code: 'KSC-EQ-FTP2',
    section: 'Utility - تاسیسات جانبی',
    mtbfHours: 320,
    mttrHours: 4.2,
    healthScore: 48,
    status: 'خراب',
    vibrationMmS: 12.4, // فاجعه
    temperatureC: 220,
    currentAmperage: 450,
    neededSpareParts: ['دمپرهای مکنده پره‌های فن شماره ۳', 'فیلترهای کیسه‌ای نسوز هندی'],
    failurePredictionDays: 0,
    failureLog: 'توقف کامل استارتر برقی به دلیل بریدگی شفت پروانه فن مکنده ۳ غبارگیر. تیم تعمیرات فورا اعزام شد.'
  } as unknown as Equipment
];

export const initialMaintenanceLogs: MaintenanceLog[] = [
  {
    id: 'maint-1',
    assetId: 'eq-4',
    assetName: 'خط تصفیه غبار خروجی کوره ذوب (FTP-02)',
    failureType: 'بریدن شفت پروانه مکنده اصلی',
    startTime: '۱۴۰۵/۰۳/۱۲ - ۱۳:۱۵',
    endTime: 'در حال اقدام',
    technician: 'تکنسین ارشد علوی',
    replacementParts: ['پروانه استیل فن ۳۰ کیلووات', 'بلبرینگ گریس‌پز آلمانی SKF'],
    rootCause: 'خستگی متالورژیکی ریشه بازوهای دوار ناشی از ارتعاش بالای ۵ روز گذشته سیستم دمپر بدون اصلاح توازن دینامیکی پروانه‌ها',
    status: 'در حال اقدام'
  },
  {
    id: 'maint-2',
    assetId: 'eq-1',
    assetName: 'کوره قوس الکتریکی شماره ۱ (EAF-01)',
    failureType: 'نشتی آب پنل سقف مسی مخرن کوره',
    startTime: '۱۴۰۵/۰۲/۱۵ - ۰۲:۰۰',
    endTime: '۱۴۰۵/۰۲/۱۵ - ۱۰:۳۰',
    technician: 'تیم مکانیک فولادسازی ب استارت',
    replacementParts: ['پنل سقف کوره گرید ۲ Csc'],
    rootCause: 'رسوب شدید بیوآهک آب خنک‌کننده دریاچه خلیج فارس در کانال‌های آلومینیومی و به دنبال آن سوراخ‌شدگی حرارتی شدید',
    status: 'پایان یافته'
  }
];

// -------------------------------------------------------------
// 6. Customers & Sales (CRM)
// -------------------------------------------------------------
export const initialCustomers: Customer[] = [
  {
    id: 'cust-1',
    name: 'صنایع لوله‌سازی اهواز کوا',
    managerName: 'دکتر بهرامی',
    phone: '۰۶۱-۳۴۴۴۹۹۰۰',
    creditScore: 840,
    suggestedCreditLimitIrr: 1200000000000, // ۱.۲ هزار میلیارد ریال
    approvedCreditLimitIrr: 1000000000000,
    outstandingBalanceIrr: 740000000000,
    collaborationYears: 6,
    recencyDays: 4,
    frequencyScore: 18,
    monetaryScoreIrr: 3240000000000,
    rfmSegment: 'طلایی (استراتژیک)',
    address: 'اهواز، شهرک صنعتی شماره ۴، خیابان فولادگران، کوچه کاوه دهم'
  },
  {
    id: 'cust-2',
    name: 'تعاونی مسکن کارکنان نفت بندعباس',
    managerName: 'آقای صالحی دفتری',
    phone: '۰۷۶-۳۳۴۴۵۵۶۶',
    creditScore: 490,
    suggestedCreditLimitIrr: 300000000000,
    approvedCreditLimitIrr: 250000000000,
    outstandingBalanceIrr: 245000000000, // نزدیک سقف اعتبار!
    collaborationYears: 2,
    recencyDays: 12,
    frequencyScore: 4,
    monetaryScoreIrr: 480000000000,
    rfmSegment: 'وفادار',
    address: 'بندرعباس، بلوار پاسداران، روبروی شیلات کل'
  },
  {
    id: 'cust-3',
    name: 'بازرگانی فلزات مهرآرا مشهد',
    managerName: 'حاج اسدالله مهرآرا',
    phone: '۰۵۱-۳۸۸۸۷۷۶۶',
    creditScore: 320,
    suggestedCreditLimitIrr: 150000000000,
    approvedCreditLimitIrr: 300000000000, // فراتر از تاییدیه هوشمند! ریسک معلق
    outstandingBalanceIrr: 290000000000,
    collaborationYears: 8,
    recencyDays: 124, // مدتهاست سفارش جدی نداده
    frequencyScore: 2,
    monetaryScoreIrr: 540000000000,
    rfmSegment: 'در معرض ریزش',
    address: 'مشهد، بازار آهن امام رضا، پلاک ۱۰۴'
  },
  {
    id: 'cust-4',
    name: 'فولادکاران مدرن غرب همدان',
    managerName: 'مهندس زارعیان',
    phone: '۰۸۱-۳۲۲۲۴۴۵۵',
    creditScore: 710,
    suggestedCreditLimitIrr: 450000000000,
    approvedCreditLimitIrr: 400000000000,
    outstandingBalanceIrr: 85000000000,
    collaborationYears: 1,
    recencyDays: 2,
    frequencyScore: 5,
    monetaryScoreIrr: 220000000000,
    rfmSegment: 'جدید / کم‌کار',
    address: 'همدان، جاده تهران، منطقه صنعتی لالجین'
  }
];

export const initialOrderTrackings: OrderTracking[] = [
  {
    id: 'ot-1',
    orderNumber: 'KSC-ORD-11024',
    customerId: 'cust-1',
    customerName: 'صنایع لوله‌سازی اهواز کوا',
    productType: 'تختال (Slab) گرید خودرویی',
    qtyTons: 5000,
    placedDate: '۱۴۰۵/۰۳/۰۲',
    status: 'در حال ارسال',
    shippingPlate: '۳۲ ع ۸۹۴ ایران ۸۴',
    currentLat: 28.5,
    currentLng: 55.8,
    invoiceFileUrl: 'https://cdn.example.com/invoices/ksc-11024.pdf',
    invoiceAmountIrr: 1075000000000 // ریال
  },
  {
    id: 'ot-2',
    orderNumber: 'KSC-ORD-11035',
    customerId: 'cust-2',
    customerName: 'تعاونی مسکن کارکنان نفت بندعباس',
    productType: 'میلگرد صنعتی استاندارد A3',
    qtyTons: 1200,
    placedDate: '۱۴۰۵/۰۳/۱۰',
    status: 'در صف تولید',
    invoiceAmountIrr: 288000000000
  },
  {
    id: 'ot-3',
    orderNumber: 'KSC-ORD-11012',
    customerId: 'cust-3',
    customerName: 'بازرگانی فلزات مهرآرا مشهد',
    productType: 'بیلت آلیاژی سایز ۱۵۰',
    qtyTons: 2000,
    placedDate: '۱۴۰۴/۱۱/۱۵',
    status: 'تحویل شده',
    invoiceAmountIrr: 440000000000
  }
];
