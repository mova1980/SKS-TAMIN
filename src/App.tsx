/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Login } from './components/Login';
import { UserProfileManager } from './components/UserProfileManager';
import { SmartDashboard } from './components/SmartDashboard';
import { SupplierManager } from './components/SupplierManager';
import { LogisticsTracker } from './components/LogisticsTracker';
import { InventoryPlanner } from './components/InventoryPlanner';
import { PredictiveMaintenance } from './components/PredictiveMaintenance';
import { SalesCRM } from './components/SalesCRM';
import { AIAssistant } from './components/AIAssistant';
import { BaseSettings } from './components/BaseSettings';
import { UserProfile } from './types';
import {
  LayoutDashboard, Layers, Truck, Box, Wrench, Coins, Bot, Users, LogOut,
  Building2, ExternalLink, Calendar, Menu, X, ArrowLeft, Heart, Anchor, Clock, Sliders
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Helper function to resolve Google drive share visual direct links
export function getDirectDriveUrl(url: string) {
  if (!url) return '';
  if (url.includes('drive.google.com')) {
    const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      return `https://lh3.googleusercontent.com/d/${match[1]}`;
    }
  }
  return url;
}

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [currentModule, setCurrentModule] = useState<string>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [timeString, setTimeString] = useState('');
  const [dateString, setDateString] = useState('');

  // Live Iranian Calendar & Clock with Persian Numbers
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      setTimeString(new Intl.DateTimeFormat('fa-IR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).format(now));
      
      setDateString(new Intl.DateTimeFormat('fa-IR', {
        dateStyle: 'full'
      }).format(now));
    };
    
    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLoginSuccess = (usr: { name: string; username: string; role: string }) => {
    // Construct standard full profile from login basic success credentials
    const fullProfile: UserProfile = {
      id: usr.username === 'admin' ? 'usr-1' : 'usr-2',
      name: usr.name,
      username: usr.username,
      role: usr.role as any,
      email: usr.username === 'admin' ? 'm.vahedi@southkaveh.ir' : `${usr.username}@southkaveh.ir`,
      phone: usr.username === 'admin' ? '۰۹۱۲-۳۴۵-۶۷۸۹' : '۰۹۱۷-۳۳۳-۴۴۴۴',
      avatarUrl: usr.username === 'admin'
        ? 'https://drive.google.com/file/d/18oO9ea3mBJBGQZYonKWxZ9VIxRZAIC8f/view?usp=sharing'
        : 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
      lastLogin: 'امروز - اکنون'
    };
    setUser(fullProfile);
  };

  const handleSwitchUser = (selectedUser: UserProfile) => {
    setUser(selectedUser);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentModule('dashboard');
  };

  if (!user) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  const renderModuleContent = () => {
    switch (currentModule) {
      case 'dashboard':
        return <SmartDashboard onNavigate={(mod) => setCurrentModule(mod)} />;
      case 'scm':
        return <SupplierManager />;
      case 'tms':
        return <LogisticsTracker />;
      case 'mrp':
        return <InventoryPlanner />;
      case 'pdm':
        return <PredictiveMaintenance />;
      case 'crm':
        return <SalesCRM />;
      case 'ai':
        return <AIAssistant />;
      case 'users':
        return <UserProfileManager currentUser={user} onSwitchUser={handleSwitchUser} />;
      case 'settings':
        return <BaseSettings />;
      default:
        return <SmartDashboard onNavigate={(mod) => setCurrentModule(mod)} />;
    }
  };

  const menuItems = [
    { id: 'dashboard', label: 'داشبورد تحلیلی هوشمند', icon: LayoutDashboard },
    { id: 'scm', label: 'مدیریت تامین‌کنندگان (SCM)', icon: Layers },
    { id: 'tms', label: 'لجستیک و ردیابی جاده‌ای', icon: Truck },
    { id: 'mrp', label: 'برنامه‌ریزی تولید و انبار (MRP)', icon: Box },
    { id: 'pdm', label: 'نگهداری و تعمیرات پیشبین (PdM)', icon: Wrench },
    { id: 'crm', label: 'فروش صادراتی و امور خریداران', icon: Coins },
    { id: 'ai', label: 'اتاق فکر هوش مصنوعی کاوه', icon: Bot },
    { id: 'users', label: 'مدیریت کاربران و دسترسی‌ها', icon: Users },
    { id: 'settings', label: 'اطلاعات پایه و تنظیمات سیستم', icon: Sliders },
  ];

  return (
    <div className="min-h-screen bg-bento-bg text-bento-text flex flex-col font-sans" dir="rtl">
      
      {/* Dynamic ambient backdrops */}
      <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none z-0" />
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-amber-600/5 rounded-full blur-[100px] pointer-events-none z-0" />

      {/* Main layout wrapper - completely responsive for and optimized for high-end monitors to lower resolutions */}
      <div className="flex-1 flex flex-col lg:flex-row relative z-10 w-full max-w-full xl:px-4 mx-auto">

        {/* Sidebar layout right aligned with Bento design */}
        <aside className={`w-full lg:w-72 bg-bento-card border-l border-bento-border lg:sticky lg:top-0 lg:h-screen flex flex-col justify-between z-40 transition-all ${
          mobileMenuOpen ? 'fixed inset-0 h-screen' : 'hidden lg:flex'
        }`}>
          {/* Sidebar Top: Logo & Title */}
          <div className="p-5 border-b border-bento-border">
            <div className="flex items-center gap-3">
              {/* Bento design brand identifier with official company logo resolution */}
              <div className="w-10 h-10 rounded bg-bento-accent/10 border border-bento-accent/30 flex items-center justify-center text-bento-bg font-extrabold shadow-lg overflow-hidden shrink-0">
                {!logoError ? (
                  <img
                    src={getDirectDriveUrl("https://drive.google.com/file/d/1_WH0dB_RsJ7u2vczTiTK2tVPNAfA9ryD/view?usp=sharing")}
                    className="w-full h-full object-contain p-0.5 bg-white"
                    alt="SKS Logo"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                  />
                ) : (
                  <span className="text-base tracking-tighter text-bento-accent font-black">SKS</span>
                )}
              </div>
              <div>
                <span className="text-xs font-black text-white tracking-wider block font-sans">فولاد کاوه جنوب</span>
                <span className="text-[10px] text-bento-muted block mt-0.5">South Kaveh Steel</span>
              </div>
            </div>
          </div>

          {/* Sidebar Middle: Tab Navigation list */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {menuItems.map(item => {
              const IconComp = item.icon;
              const isActive = currentModule === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentModule(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full p-3 rounded-xl text-right flex items-center gap-3 text-xs font-bold transition-all cursor-pointer border-r-3 border-transparent ${
                    isActive
                      ? 'bg-bento-accent/5 text-bento-text border-r-bento-accent'
                      : 'text-bento-muted hover:text-bento-text hover:bg-[#1e293b]/20'
                  }`}
                >
                  <IconComp className={`w-4 h-4 shrink-0 ${isActive ? 'text-bento-accent' : 'text-bento-muted'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Sidebar Bottom: User identity card info & Logout */}
          <div className="p-4 border-t border-bento-border bg-bento-bg/30">
            <div className="flex items-center gap-3 mb-3.5">
              <img
                src={getDirectDriveUrl(user.avatarUrl) || "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100"}
                alt={user.name}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover border border-bento-border"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100";
                }}
              />
              <div className="flex-1 truncate">
                <span className="text-xs font-black text-white block truncate leading-snug">{user.name}</span>
                <span className="text-[9px] text-bento-muted block truncate font-mono">@{user.username} | {user.role}</span>
              </div>
            </div>
            
            <button
              onClick={handleLogout}
              className="w-full py-2 bg-bento-bg border border-bento-border hover:bg-[#1e293b]/35 text-bento-muted hover:text-amber-500 font-bold text-[10px] rounded flex items-center justify-center gap-1.5 cursor-pointer transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>خروج از حساب پرسنلی</span>
            </button>
          </div>
        </aside>

        {/* Content Side container */}
        <div className="flex-1 flex flex-col min-w-0">
          
          {/* Top Navbar Header with Bento telemetry indicator */}
          <header className="bg-bento-card border-b border-bento-border sticky top-0 backdrop-blur-md z-30 p-4 flex justify-between items-center h-18">
            <div className="flex items-center gap-3">
              {/* Trigger for mobile layout */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-1.5 hover:bg-[#1e293b] text-bento-muted hover:text-white rounded lg:hidden cursor-pointer"
                title="منوی اصلی"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              
              <div>
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-bento-accent" />
                  <h1 className="text-sm font-black text-bento-text">پنل جامع مدیریت هوشمند SKS</h1>
                </div>
                <p className="text-[10.5px] text-bento-muted mt-0.5">
                  خوش آمدید، <span className="text-bento-accent font-bold">{user.name} ({user.role})</span>
                </p>
              </div>
            </div>

            {/* Quick Live Date and Ticking Clock for Iran (شمسی) */}
            <div className="hidden md:flex items-center gap-3 ml-4">
              <span className="bg-orange-500/5 border border-amber-500/10 text-orange-400 px-3 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>{dateString || 'در حال دریافت تقویم...'}</span>
              </span>
              <span className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-xs font-bold font-mono text-white flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-bento-accent" />
                <span>{timeString || '۰۰:۰۰'}</span>
              </span>
            </div>

            {/* Quick Live Telemetry metrics built into the bento layout */}
            <div className="flex items-center gap-2 sm:gap-4 text-xs font-mono bg-[#1E293B]/40 px-3 py-1.5 rounded-lg border border-bento-border">
              <div className="flex items-center gap-1">
                <span className="text-bento-muted font-sans text-[10px]">دما:</span>
                <span className="text-orange-400 font-bold">1450°C</span>
              </div>
              <div className="w-px h-3.5 bg-bento-border" />
              <div className="flex items-center gap-1">
                <span className="text-bento-muted font-sans text-[10px]">نرخ تولید:</span>
                <span className="text-green-400 font-bold">420 t/h</span>
              </div>
            </div>
          </header>

          {/* Main Module Content renderer with custom page transition */}
          <main className="flex-1 p-5 md:p-6 overflow-y-auto">
            {currentModule !== 'dashboard' && (
              <motion.button
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => setCurrentModule('dashboard')}
                className="mb-5 px-4 py-2 bg-slate-900/60 hover:bg-[#1e293b]/70 text-amber-500 hover:text-white border border-bento-border rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer transition-all shadow-md group w-fit"
              >
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                <span>بازگشت به داشبورد مجمع اصلی</span>
              </motion.button>
            )}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentModule}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full"
              >
                {renderModuleContent()}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Bottom structural legal footer */}
          <footer className="p-4 border-t border-bento-border text-center text-[10px] text-bento-muted bg-bento-bg/30 flex flex-col sm:flex-row justify-between gap-3 items-center">
            <span>کلیه حقوق مادی و معنوی پورتال متعلق به شرکت فولاد کاوه جنوب کیش می‌باشد. © ۱۴۰۵</span>
            <span className="flex items-center gap-1.5 font-sans tracking-wide">
              Powered By ABAN ERP
            </span>
          </footer>

        </div>

      </div>
    </div>
  );
}
