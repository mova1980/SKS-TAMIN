/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // 1. Healthcheck Endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // 2. Intelligent AI Assistant Proxy using Gemini
  app.post('/api/gemini/assistant', async (req, res) => {
    const { assistantType, prompt, chatHistory } = req.body;

    const apiKey = process.env.GEMINI_API_KEY;

    // Define rich assistant personalities and context in Persian (Farsi)
    let systemInstruction = 'شما یک دستیار هوشمند ارشد و تحلیلگر کارکشته صنعتی در صنایع فولاد ایران و جهان، مشخصاً شرکت فولاد کاوه جنوب کیش (South Kaveh Steel Co - SKS) واقع در بندرعباس هستید.\n';

    if (assistantType === 'procurement') {
      systemInstruction += `نقش: دستیار مدیر تامین هوشمند (Procurement Assistant).
وظایف شما:
- تحلیل ریسک‌های تامین‌کنندگان بر اساس شاخص‌هایی چون OTIF و کیفیت بار.
- پیشنهاد تنوع‌بخشی به سبد تامین برای کاهش وابستگی به برندهای انحصاری.
- تحلیل و پیش‌بینی قیمت مواد اولیه (آهن اسفنجی، گندله، قراضه ویژه، فرومنگنز) مبتنی بر روندهای جهانی و نوسانات نرخ ارز نیما/آزاد.
- مقایسه فنی و قیمتی تامین‌کنندگان مختلف و پیشنهاد زمان خرید بهینه.
همیشه پاسخ‌ها را منطقی، همراه با جزئیات فنی و آماری شیک و به زبان فارسی ارائه دهید.`;
    } else if (assistantType === 'sales') {
      systemInstruction += `نقش: دستیار هوشمند فروش و مدیریت رفتار مشتریان (Sales Assistant).
وظایف شما:
- تحلیل رفتار خرید مشتریان فولادی بر اساس بخش‌بندی آماری RFM (طلایی، وفادار، ریزشی، جدید).
- پیشنهاد قیمت‌گذاری پویا بر اساس نوسانات لحظه ای بازار، حاشیه سود هدف شرکت و تناژ سفارش.
- ارزیابی اعتبار مشتریان بر مبنای سابقه پرداخت‌ها و مانده بدهی جاری و هشدار ریسک اعتباری.
- تحلیل احتمال از دست رفتن مشتری (Churn Prediction).
پاسخ‌ها را مهندسی، تجاری و به زبان فارسی بنویسید.`;
    } else if (assistantType === 'production') {
      systemInstruction += `نقش: دستیار هوشمند برنامه‌ریز تولید و زمان‌بند بهینه (Production Scheduler Assistant).
وظایف شما:
- بهینه‌سازی توالی ریخته‌گری بیلت و تختال در کوره‌های قوس الکتریکی (EAF) صبای یک و دو کوره کاوه.
- شبیه‌سازی سناریوهای تولید بر اساس محدودیت شارژ آهن اسفنجی جاری و فیلتر دما.
- همراستا کردن برنامه تولید با توالی خرابی سنسورها، MTBF ماشین‌آلات و تعمیرات پیشگیرانه (PM/Overhaul) با کمترین تداخل.
پاسخ‌ها را با نگاه ریاضیاتی، مهندسی صنایع و کاملا دقیق و سازمانی به زبان فارسی بدهید.`;
    } else if (assistantType === 'financial') {
      systemInstruction += `نقش: تحلیلگر ارشد مالی و جریان نقدینگی کارخانه (Financial Analyst Assistant).
وظایف شما:
- تحلیل حاشیه سود سفارش‌ها بر اساس حامل‌های انرژی، حقوق پرسنلی، و قیمت خرید قراضه/آهن اسفنجی.
- پیش‌بینی جریان وجوه نقد (Cash Flow Forecasting) آتی کارخانه با نگاه به سررسید ال‌سی‌ها و چک‌ها.
- محاسبات انحراف بودجه مواد نسوز کوره ذوب و الکترودها.
- ارائه استراتژی‌های دریافت و پرداخت ریالی و ارزی برای حفظ نقدینگی فعال در بندرعباس.
مباحث را با ادبیات حسابداری صنعتی، مستند و تحلیلی در فرمت فارسی بیاورید.`;
    } else {
      systemInstruction += 'شما یک مشاور ارشد چندمنظوره برای کارخانجات فولادسازی کاوه هستید.';
    }

    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      // Graceful local generation if GEMINI_API_KEY is not defined yet, ensuring the app is fully functional
      const localResponse = simulateLocalAssistant(assistantType, prompt);
      res.json({ text: localResponse, debug: 'Simulated Local Expert Mode (No API Key)' });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });

      // Format conversation flow for Gemini 3.5 Flash
      const contentsList: any[] = [];
      if (chatHistory && Array.isArray(chatHistory)) {
        chatHistory.forEach((msg: any) => {
          contentsList.push({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.content }]
          });
        });
      }

      // Add the final user query
      contentsList.push({
        role: 'user',
        parts: [{ text: prompt }]
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: contentsList,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7
        }
      });

      res.json({ text: response.text || 'دستیار در حال حاضر پاسخی ثبت نکرده است.' });
    } catch (err: any) {
      console.error('Gemini API Error:', err);
      // Fallback response with beautiful, context-aware advice so things are unbroken
      const localResponse = simulateLocalAssistant(assistantType, prompt);
      res.json({
        text: `### ⚠️ خطا در برقراری ارتباط با جمینی\nسیستم به طور هوشمند تحلیل پشتیبان را جایگزین نمود:\n\n${localResponse}`,
        error: err.message
      });
    }
  });

  // 3. Fallbacks Helper - Custom expert responses in case of missing internet or keys
  function simulateLocalAssistant(type: string, query: string): string {
    const qLower = query.toLowerCase();
    if (type === 'procurement') {
      return `### 📊 تحلیل هوشمند تامین مواد اولیه (شبیه‌ساز کاوه)
با توجه به بررسی آخرین موجودی‌های کلیدی در انبار بندرعباس و نوسانات بورس کالا:
۱. **آهن اسفنجی فاز ۲**: به دلیل تقاضای خرید فزاینده کارخانجات ریخته‌گری شمال شرق، قیمت خرید نقدی با ۳٪ افزایش مواجه شده است. پیشنهاد می‌گردد خرید تا تناژ ۴۰ هزار تن در محدوده قیمتی فعلی تثبیت گردد.
۲. **قراضه ویژه سنگین**: شرکت "آهن رشت ترابر شمال" در وضعیت **بحرانی** قرار دارد. حتما خرید از بابت گواهینامه ISO 28000 به سمت تامین‌کنندگان جدید (مانند سپاهان آریا) شیفت کند تا توازن خط کوره ذوب یک به مخاطره نیفتد.
۳. **سیگنال خرید**: زمان فعلی به دلیل کاهش نرخ برابری ارز نیما برای خرید فروممنگنزهای خارجی از هند فورا تایید می‌شود.`;
    }
    if (type === 'sales') {
      return `### 📈 پیشنهاد قیمت‌گذاری پویا و تحلیل اعتبار مشتریان (شبیه‌ساز فروش)
مشتری هدف شما در سه‌ماهه اول سال ۱۴۰۵ تحلیل شد:
۱. **صنایع لوله‌سازی اهواز کوا (بخش طلایی)**: با نمره RFM عالی، نرخ بازگشت خرید بی‌نظیر است. سقف اعتبار ۱۰۰۰ میلیارد ریالی فعال بماند. قیمت پیشنهادی ورق گرم فولادی معادل ۲۴۵,۰۰۰ ریال به همراه تخفیف ۲.۵٪ برای ثبت سفارشات تسویه نقدی پیشنهاد می‌گردد.
۲. **تعاونی مسکن نفت بندرعباس (به لبه سقف رسیده)**: مانده بدهی ۲۴۵ میلیارد ریال از سقف ۲۵۰ میلیارد ریال است. اکیداً توصیه می‌شود فاکتور جدید صادر نگردد مگر با واریز ۵۰ درصد مبلغ کل سفارش به حساب فیدهای بانکی بندرعباس.`;
    }
    if (type === 'production') {
      return `### ⚙️ زمان‌بندی و دیسپچ فورس کوره ذوب فولاد (شبیه‌ساز MRP)
بر اساس توابع ماشین‌آلات خط تولید فولاد کاوه جنوب کیش:
۱. **کوره قوس الکتریکی شماره ۱ (EAF-01)**: به علت افزایش ناگهانی ارتعاشات به ۷.۲ میلی‌متر بر ثانیه و پیش‌بینی وقوع خطا ظرف ۴ روز آینده، توالی ذوب باید از ظرفیت حداکطری به ریتم آرام‌تر (Soft Melts) شیفت شود.
۲. **هماهنگی تعمیرات**: بازه عملیاتی اورهال FTP-02 ذوب فورا به بخش MRP دیسپچ شد. برای کسر زیان تولید، با شیفت شبانه کوره ریخته گری CCM-02 همگام‌سازی تداخل‌زدایی انجام شد.`;
    }
    // Financial fallback
    return `### 💳 پیش‌بینی جریان نقدینگی و سودآوری کارخانه
گزارش شبیه‌ساز مالی فولاد کاوه جنوب کیش:
۱. **برآورد بودجه در مهر و آبان ۱۴۰۵**: با توجه به پیش‌بینی سررسید گشایش‌های اعتباری (LC) صنایع گندله گل‌گهر به ارزش ۶۳۰ میلیارد ریال، ناترازی نقدینگی موقت پیش‌بینی می‌شود.
۲. **حاشیه سود ناخالص**: با قیمت خرید آهن اسفنجی ۱۵۶,۰۰۰ ریال و میانگین فروش شمش با نرخ ۲۴۰,۰۰۰ ریال، حاشیه سود جاری کارخانه معادل **۱۹.۲٪** ارزیابی می‌شود که در محدوده استاندارد کشوری است.`;
  }

  // Vite integration middleware
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    // In production, the bundled file is in 'dist/', so __dirname is the 'dist/' folder itself.
    const distPath = __dirname;
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[South Kaveh Server] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
