/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserProfile, UserRole } from '../types';
import { initialUsers } from '../data';
import { Users, ShieldAlert, Key, RefreshCw, UserCheck, Plus, Trash2, Mail, Phone, Clock } from 'lucide-react';

interface UserProfileManagerProps {
  currentUser: UserProfile;
  onSwitchUser: (user: UserProfile) => void;
}

export function UserProfileManager({ currentUser, onSwitchUser }: UserProfileManagerProps) {
  const [users, setUsers] = useState<UserProfile[]>(initialUsers);
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [role, setRole] = useState<UserRole>('ProcurementManager');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !username) return;

    const newUser: UserProfile = {
      id: `usr-${Date.now()}`,
      name,
      username,
      role,
      email: email || `${username}@southkaveh.ir`,
      phone: phone || '۰۹۱۲۰۰۰۰۰۰۰',
      avatarUrl: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 900000)}?w=150`,
      lastLogin: 'تا کنون وارد نشده'
    };

    setUsers([...users, newUser]);
    setName('');
    setUsername('');
    setEmail('');
    setPhone('');
  };

  const handleDeleteUser = (id: string) => {
    if (id === currentUser.id) {
      alert('نمی‌توانید کاربری که با آن وارد شده‌اید را حذف کنید!');
      return;
    }
    setUsers(users.filter(u => u.id !== id));
  };

  const getRoleBadgeColor = (r: UserRole) => {
    switch (r) {
      case 'Admin': return 'bg-red-500/10 text-red-400 border border-red-500/20';
      case 'ProcurementManager': return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'LogisticsOperator': return 'bg-sky-500/10 text-sky-400 border border-sky-500/20';
      case 'ProductionPlanner': return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      case 'MaintenanceEngineer': return 'bg-purple-500/10 text-purple-400 border border-purple-500/20';
      case 'SalesDirector': return 'bg-pink-500/10 text-pink-400 border border-pink-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border';
    }
  };

  const getRoleFarsi = (r: UserRole): string => {
    switch (r) {
      case 'Admin': return 'مدیر ارشد سیستم (ادمین)';
      case 'ProcurementManager': return 'مدیر زنجیره تامین و خرید';
      case 'LogisticsOperator': return 'متصدی دیسپچینگ و لجستیک';
      case 'ProductionPlanner': return 'برنامه‌ریز ارشد تولید MRP';
      case 'MaintenanceEngineer': return 'مهندس نگهداری و تعمیرات PDM';
      case 'SalesDirector': return 'مدیر فروش و امور مشتریان';
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-bento-card border border-bento-border rounded-xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-bento-accent/20 transition-all">
        <div>
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-bento-accent" />
            <span>مدیریت کاربران و نقش‌های سازمانی</span>
          </h2>
          <p className="text-xs text-bento-muted mt-1 font-sans">
            جدول کاربران و عزل و نصب پرسنل فولاد کاوه جنوب کیش به همراه شبیه‌سازی بلادرنگ دسترسی‌ها
          </p>
        </div>
        <div className="flex items-center gap-3 bg-bento-bg px-4 py-2 border border-bento-border rounded-lg">
          <div className="text-left md:text-right">
            <span className="text-[10px] text-bento-muted block font-sans">کاربر جاری شما</span>
            <span className="text-xs font-bold text-bento-accent">{currentUser.name} ({getRoleFarsi(currentUser.role)})</span>
          </div>
          <UserCheck className="w-5 h-5 text-bento-accent" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Switcher & List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-bento-card border border-bento-border rounded-xl overflow-hidden">
            <div className="p-4 bg-bento-bg/40 border-b border-bento-border flex justify-between items-center">
              <span className="text-xs font-bold text-white">لیست پرسنل فعال کاوه</span>
              <span className="text-[10px] px-2 py-0.5 bg-bento-bg text-bento-muted rounded-full border border-bento-border font-mono">
                {users.length} active users
              </span>
            </div>
            <div className="divide-y divide-bento-border">
              {users.map((item) => (
                <div key={item.id} className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-bento-bg/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.avatarUrl || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100'}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover border border-bento-border"
                    />
                    <div>
                      <span className="text-xs font-bold text-white block">{item.name}</span>
                      <span className="text-[10px] text-bento-muted font-mono block">@{item.username}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-[10px] px-2 py-1 rounded-md font-medium ${getRoleBadgeColor(item.role)}`}>
                      {getRoleFarsi(item.role)}
                    </span>
                    <button
                      onClick={() => onSwitchUser(item)}
                      disabled={currentUser.id === item.id}
                      className={`text-[10px] px-2.5 py-1 rounded transition-all flex items-center gap-1 ${
                        currentUser.id === item.id
                          ? 'bg-bento-bg text-bento-muted cursor-default border border-bento-border'
                          : 'bg-bento-accent/10 hover:bg-bento-accent text-bento-accent hover:text-bento-bg border border-bento-accent/30 font-bold'
                      }`}
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>{currentUser.id === item.id ? 'کاربر فعلی' : 'سوئیچ به این کاربر'}</span>
                    </button>
                    {currentUser.role === 'Admin' && (
                      <button
                        onClick={() => handleDeleteUser(item.id)}
                        className="p-1 text-bento-muted hover:text-red-400 rounded transition-colors"
                        title="حذف کاربر"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Create Form */}
        <div>
          <div className="bg-bento-card border border-bento-border rounded-xl p-5 space-y-4">
            <h3 className="text-xs font-bold text-white flex items-center gap-2 border-b border-bento-border pb-3">
              <Plus className="w-4 h-4 text-bento-accent" />
              <span>استخدام و درج کارمند جدید</span>
            </h3>

            <form onSubmit={handleAddUser} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] text-bento-muted font-semibold block">نام و نام خانوادگی</label>
                <input
                  type="text"
                  placeholder="مثال: مهندس کاظم پور"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-bento-bg text-xs border border-bento-border rounded focus:outline-none focus:border-bento-accent text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-bento-muted font-semibold block">نام کاربری (جهت ورود)</label>
                <input
                  type="text"
                  placeholder="مثال: kazempour_ksc"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-bento-bg text-xs text-left font-mono border border-bento-border rounded focus:outline-none focus:border-bento-accent text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-bento-muted font-semibold block">نقش و دسترسی سیستمی</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full px-3 py-2 bg-bento-bg text-xs border border-bento-border rounded focus:outline-none focus:border-bento-accent text-slate-200"
                >
                  <option value="Admin">مدیر ارشد سیستم</option>
                  <option value="ProcurementManager">مدیر زنجیره تامین</option>
                  <option value="LogisticsOperator">متصدی دیسپچینگ و لجستیک</option>
                  <option value="ProductionPlanner">برنامه‌ریز ارشد تولید</option>
                  <option value="MaintenanceEngineer">مهندس نگهداری و تعمیرات</option>
                  <option value="SalesDirector">مدیر فروش</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-bento-muted font-semibold block">آدرس ایمیل</label>
                <input
                  type="email"
                  placeholder="name@southkaveh.ir"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-bento-bg text-xs text-left font-mono border border-bento-border rounded focus:outline-none focus:border-bento-accent text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-bento-muted font-semibold block">شماره همراه</label>
                <input
                  type="text"
                  placeholder="۰۹۱۲۰۰۰۰۰۰۰"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 bg-bento-bg text-xs border border-bento-border rounded focus:outline-none focus:border-bento-accent text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-bento-accent hover:bg-amber-500 text-bento-bg font-extrabold text-xs rounded transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Plus className="w-4 h-4" />
                <span>ثبت و صدور کارت دسترسی</span>
              </button>
            </form>
          </div>

          {/* Quick instructions and security advisories */}
          <div className="mt-4 p-4 bg-bento-card border border-bento-border rounded-xl space-y-2">
            <span className="text-xs font-bold text-white flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-bento-accent" />
              <span>پروتکل امنیت لایه ۳</span>
            </span>
            <p className="text-[10px] text-bento-muted leading-relaxed font-sans">
              تغییر کاربر به نقش‌های مختلف اجازه می‌دهد منوها و ابزارهای متناسب با تخصص هر بخش را فورا مشاهده کنید. دسترسی به گزارشات محرمانه به نقش‌های تایید شده محدود گردیده است.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
