/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles, Send, Volume2, Bot, User, Clock, ShieldAlert,
  ArrowUpRight, HelpCircle, RefreshCw, VolumeX, MessageSquare, Coins, BarChart2
} from 'lucide-react';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

type AssistantRole = 'SCM' | 'SALES' | 'PRODUCTION' | 'FINANCE';

export function AIAssistant() {
  const [role, setRole] = useState<AssistantRole>('SCM');
  const [chatHistories, setChatHistories] = useState<Record<AssistantRole, Message[]>>({
    SCM: [
      {
        id: '1',
        sender: 'ai',
        text: 'سلام. من دستیار تخصصی زنجیره تامین و لجستیک کلوپ فولاد کاوه جنوب هستم. آماده‌ام تا به شما در پیش‌بینی قیمت سنگ آهن، ارزیابی ریسک تاخیرات ترابری جاده‌ای و تخصیص هوشمند داک بارگیری مشاوره دهم.',
        timestamp: '۱۰:۰۰'
      }
    ],
    SALES: [
      {
        id: '1',
        sender: 'ai',
        text: 'سلام. من دستیار هوشمند فروش و سودآوری هستم. می‌توانم به شما در طبقه‌بندی مشتریان بورس کالا، بهینه‌سازی حاشیه سود تختال صادر شده، اعمال تخفیفات پویای اعتبار اسنادی (LC) و تخمین گمرک رجایی مشاوره بدهم.',
        timestamp: '۱۰:۰۰'
      }
    ],
    PRODUCTION: [
      {
        id: '1',
        sender: 'ai',
        text: 'درود. من مشاور ارشد ذوب کارخانه و برنامه‌ریزی کوره قوس الکتریکی هستم. چطور می‌توانم به شما در تنظیم ریتم شارژ آهن اسفنجی، حداقل‌سازی مصرف برق کوره در ساعات اوج بار و زمان‌بندی تعمیرات پیشگیرانه کمک کنم؟',
        timestamp: '۱۰:۰۰'
      }
    ],
    FINANCE: [
      {
        id: '1',
        sender: 'ai',
        text: 'سلام. من دستیار تحلیلی مجمع عمومی و جریانات مالی فولاد کاوه هستم. آماده تحلیل اثر تغییرات نرخ ارز نیما بر سودآوری تختال صادراتی، مقایسه هزینه خرید قراضه با آهن اسفنجی و سناریونویسی نوسانات قیمت نفت هرمزگان هستم.',
        timestamp: '۱۰:۰۰'
      }
    ]
  });

  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const speechUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const messages = chatHistories[role];
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Clean speaking on role shift
  useEffect(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [role]);

  // Sample prompt helper click
  const getRoleHotQuestions = (currentRole: AssistantRole) => {
    switch (currentRole) {
      case 'SCM':
        return [
          'پیش‌بینی قیمت خرید قراضه فلزی در بندرعباس تا پایان ماه جاری چطور است؟',
          'وضعیت ریسک تاخیرات سنگ آهن بافق در گردنه تنگه دالان را ارزیابی کن.',
          'چیدمان داک بهینه برای کاهش صف انتظار ۱۰ کامیونی حامل گندله گل‌گهر چیست؟'
        ];
      case 'SALES':
        return [
          'بهترین شرایط تخفیف برای فاکتور ۱۰ هزار تنی شمش فولاد شرکت نورد یزد چیست؟',
          'تفاوت نهایی فروش تختال بر اساس شرایط FOB رجایی در مقایسه با EXW کارخانه چیست؟',
          'نوسان قیمت بیلت در بورس کالا تحت تاثیر نرخ جدید دلار چطور برآورد می‌شود؟'
        ];
      case 'PRODUCTION':
        return [
          'جهت کاهش خستگی بدنه کوره EAF-01 ریتم بهینه همزدگی و شارژ ذوب چطور تنظیم شود؟',
          'ایمن‌ترین زمان برای انجام اورهال ترانس کوره، بدون به مخاطره انداختن زایمان تختال چیست؟',
          'بهترین فرمول نسبت ترکیب شارژ قراضه سنگین به آهن اسفنجی برای دستیابی به خلوص بالا چیست؟'
        ];
      case 'FINANCE':
        return [
          'تاثیر مستقیم افزایش ۱۰ درصدی قیمت سنگ آهن بر سود حسابداری ناخالص کل شرکت چقدر است؟',
          'شبیه‌سازی حاشیه سود خالص بر اساس دلار نیمائی ۶۵۰ هزار ریالی انجام بده.',
          'ارزیابی نقدینگی مورد نیاز برای تسویه ال‌سی‌های ۳۰ روزه زنجیره تامین فاز ۲ را گزارش کن.'
        ];
    }
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    // 1. Add user message
    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
    };

    const updatedHistory = [...messages, userMsg];
    setChatHistories({
      ...chatHistories,
      [role]: updatedHistory
    });
    setPrompt('');
    setIsLoading(true);

    try {
      // Fetch to server-side Gemini API proxy route
      const response = await fetch('/api/gemini/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          assistantType: role,
          message: textToSend
        })
      });

      if (!response.ok) {
        throw new Error('سیستم دستیار با قطعی موقت مواجه شد.');
      }

      const data = await response.json();

      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.response || 'متاسفانه پاسخی یافت نشد.',
        timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
      };

      setChatHistories(prev => ({
        ...prev,
        [role]: [...prev[role], aiMsg]
      }));

    } catch (err: any) {
      const errorMsg: Message = {
        id: `err-${Date.now()}`,
        sender: 'ai',
        text: `سیستم موقتاً در دسترس نیست. با این حال شبیه‌ساز آفلاین ما پیشنهاد می‌دهد خرید آهن اسفنجی را با توجه به محدودیت انرژی در تابستان تسریع کنید.`,
        timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
      };
      setChatHistories(prev => ({
        ...prev,
        [role]: [...prev[role], errorMsg]
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const speakText = (text: string) => {
    if (!window.speechSynthesis) {
      alert('این مرورگر از گفتار صوتی فارسی پشتیبانی نمی‌کند.');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    // Clean html markdown symbols for perfect speech readability
    const cleanText = text.replace(/[*#_`~]/g, '').slice(0, 300); // safety length

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'fa-IR';
    utterance.rate = 0.95;

    // Standard fallback properties
    utterance.onend = () => {
      setIsSpeaking(false);
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
    };

    speechUtteranceRef.current = utterance;
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-6">
      <div className="p-5 bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Bot className="w-5 h-5 text-orange-500 animate-pulse" />
            <span>اتاق فکر هوش مصنوعی فولاد کاوه جنوب (AI ASSISTANTS)</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
             چهار دستیار هوشمند و آموزش دیده مجزا جهت راهنمایی فرآیندها به صورت لحظه‌ای
          </p>
        </div>
      </div>

      {/* Grid view */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* Roles selector sidebar */}
        <div className="space-y-3">
          <span className="text-[10px] font-bold text-slate-450 uppercase block">کارمندان و مشاوران خبره هوش مصنوعی:</span>
          <button
            onClick={() => setRole('SCM')}
            className={`w-full p-4 rounded-xl border text-right transition-all flex items-start gap-3 cursor-pointer ${
              role === 'SCM' ? 'bg-orange-600/10 border-orange-500 shadow' : 'bg-slate-900 border-slate-800 hover:bg-slate-800/30'
            }`}
          >
            <div className={`p-2 rounded-lg ${role === 'SCM' ? 'bg-orange-600 text-white' : 'bg-slate-950 text-orange-500'}`}>
              <RefreshCw className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-black text-white block">دستیار تامین و لجستیک (SCM)</span>
              <span className="text-[9px] text-slate-400 block mt-1">پیش‌بینی تقاضا، مواد اولیه، داک نوبت</span>
            </div>
          </button>

          <button
            onClick={() => setRole('SALES')}
            className={`w-full p-4 rounded-xl border text-right transition-all flex items-start gap-3 cursor-pointer ${
              role === 'SALES' ? 'bg-orange-600/10 border-orange-500 shadow' : 'bg-slate-900 border-slate-800 hover:bg-slate-800/30'
            }`}
          >
            <div className={`p-2 rounded-lg ${role === 'SALES' ? 'bg-orange-600 text-white' : 'bg-slate-950 text-orange-550'}`}>
              <Coins className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-black text-white block">دستیار قیمت‌گذاری و فروش (Sales)</span>
              <span className="text-[9px] text-slate-400 block mt-1">تخفیف هوشمند، بهینه‌سازی حاشیه سود</span>
            </div>
          </button>

          <button
            onClick={() => setRole('PRODUCTION')}
            className={`w-full p-4 rounded-xl border text-right transition-all flex items-start gap-3 cursor-pointer ${
              role === 'PRODUCTION' ? 'bg-orange-600/10 border-orange-500 shadow' : 'bg-slate-900 border-slate-800 hover:bg-slate-800/30'
            }`}
          >
            <div className={`p-2 rounded-lg ${role === 'PRODUCTION' ? 'bg-orange-600 text-white' : 'bg-slate-950 text-sky-450'}`}>
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-black text-white block">برنامه‌ریز ذوب کوره (Production)</span>
              <span className="text-[9px] text-slate-400 block mt-1">جلوگیری ناترازی برق، زمان‌بندی اورهال</span>
            </div>
          </button>

          <button
            onClick={() => setRole('FINANCE')}
            className={`w-full p-4 rounded-xl border text-right transition-all flex items-start gap-3 cursor-pointer ${
              role === 'FINANCE' ? 'bg-orange-600/10 border-orange-500 shadow' : 'bg-slate-900 border-slate-800 hover:bg-slate-800/30'
            }`}
          >
            <div className={`p-2 rounded-lg ${role === 'FINANCE' ? 'bg-orange-600 text-white' : 'bg-slate-950 text-emerald-400'}`}>
              <BarChart2 className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-black text-white block">تحلیلگر سود مجمع و مالی</span>
              <span className="text-[9px] text-slate-400 block mt-1">حساسیت ارز نیما، شبیه‌ساز مخارج دلار</span>
            </div>
          </button>
        </div>

        {/* Chat center box */}
        <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col h-[520px]">
          {/* Header */}
          <div className="p-4.5 bg-slate-950 border-b border-slate-800 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-orange-500" />
              <span className="text-xs font-bold text-white">
                مشاوره فعال: {role === 'SCM' ? 'زنجیره تامین' : role === 'SALES' ? 'فروش بورس کالا' : role === 'PRODUCTION' ? 'مدیریت ذوب کوره' : 'تحلیلگر بازرگانی مالی'}
              </span>
            </div>
            {/* Play Speech button */}
            <span className="text-[10px] text-slate-500">موتور تسویه متن به صدا فارسی</span>
          </div>

          {/* Messages list */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 max-h-[350px]">
            {messages.map(msg => (
              <div key={msg.id} className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'mr-auto flex-row-reverse' : 'ml-auto'}`}>
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                  msg.sender === 'user' ? 'bg-orange-600 text-white' : 'bg-slate-950 text-orange-500'
                }`}>
                  {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div className="space-y-1 text-right">
                  <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-orange-600 text-white rounded-tr-none'
                      : 'bg-slate-950 text-slate-200 rounded-tl-none border border-slate-850'
                  }`}>
                    {msg.text}
                  </div>
                  <div className="flex justify-between items-center px-1 text-[9px] text-slate-500">
                    <span>{msg.timestamp}</span>
                    {msg.sender === 'ai' && (
                      <button
                        onClick={() => speakText(msg.text)}
                        className={`hover:text-orange-400 flex items-center gap-0.5 cursor-pointer mt-1 ${isSpeaking ? 'text-orange-500 animate-pulse' : 'text-slate-500'}`}
                        title="قرائت صوتی گزارش دستیار"
                      >
                        {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                        <span>{isSpeaking ? 'کنسل صوتی' : 'بصدا درآوردن دستیار'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 max-w-[80%] ml-auto">
                <div className="w-7 h-7 rounded-lg bg-slate-950 text-orange-500 flex items-center justify-center animate-pulse">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="p-3 bg-slate-950 text-slate-350 rounded-2xl rounded-tl-none border border-slate-850 text-xs flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-orange-400" />
                  <span>دستیار در حال مشورت با کلوپ داده کوره کاوه...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Hot Topics helper */}
          <div className="p-3.5 bg-slate-950/40 border-t border-slate-850 overflow-x-auto whitespace-nowrap scrollbar-none flex gap-2">
            {getRoleHotQuestions(role).map((q, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(q)}
                className="inline-block text-[10px] px-2.5 py-1.5 bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-orange-400 border border-slate-850 rounded-lg cursor-pointer transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Form input messaging */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(prompt);
            }}
            className="p-3.5 bg-slate-950 border-t border-slate-800 flex gap-2.5"
          >
            <input
              type="text"
              required
              placeholder="سوال محاسباتی خود را بپرسید (مثال: هزینه بهینه بارگیری قراضه)..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="flex-1 px-3 py-2 bg-slate-900 border border-slate-800 text-xs text-white rounded-lg focus:outline-none focus:border-orange-500"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-lg flex items-center justify-center cursor-pointer font-bold duration-200 transition-colors"
            >
              <Send className="w-4 h-4 ml-1.5" />
              <span className="text-xs">ارسال تایید</span>
            </button>
          </form>

        </div>

      </div>
    </div>
  );
}
