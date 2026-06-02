/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldCheck, Lock, User, AlertCircle, Building2 } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginProps {
  onLoginSuccess: (user: { name: string; username: string; role: string }) => void;
}

export function Login({ onLoginSuccess }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulated short database query delay to feel professional
    setTimeout(() => {
      if (username.trim() === 'admin' && password === '123') {
        const adminUser = {
          name: 'محسن واحدی',
          username: 'admin',
          role: 'Admin'
        };
        onLoginSuccess(adminUser);
      } else if (username.trim() === 'operator' && password === '123') {
        const opUser = {
          name: 'مهندس رضا کریمی',
          username: 'operator',
          role: 'LogisticsOperator'
        };
        onLoginSuccess(opUser);
      } else {
        setError('نام کاربری یا کلمه عبور نادرست است. (تست: admin با پسورد 123)');
        setLoading(false);
      }
    }, 600);
  };

  return (
    <div id="login-container" className="min-h-screen bg-slate-950 flex flex-col justify-center items-center px-4 relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-[-25%] left-[-20%] w-[600px] h-[600px] bg-sky-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-25%] right-[-20%] w-[600px] h-[600px] bg-orange-900/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Main card with high-end premium entry animation */}
      <motion.div 
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md bg-slate-900/80 border border-slate-800 p-8 rounded-2xl shadow-2xl backdrop-blur-md relative z-10"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-2.5 bg-white/5 border border-slate-800 rounded-3xl mb-4 w-24 h-24 overflow-hidden shadow-2xl backdrop-blur-sm">
            <img 
              src="https://lh3.googleusercontent.com/d/1_WH0dB_RsJ7u2vczTiTK2tVPNAfA9ryD" 
              className="w-full h-full object-contain p-1 bg-white rounded-2xl" 
              alt="SKS Logo" 
              referrerPolicy="no-referrer"
            />
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">شرکت فولاد کاوه جنوب کیش</h1>
          <p className="text-slate-400 text-xs mt-2">سامانه یکپارچه مانیتورینگ هوش مصنوعی و اتوماسیون سازمانی</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-lg">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-slate-300 text-xs font-semibold block">نام کاربری</label>
            <div className="relative">
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
                <User className="w-4 h-4" />
              </span>
              <input
                id="username-inp"
                type="text"
                placeholder="نام کاربری خود را وارد کنید..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full pl-3 pr-10 py-3 bg-slate-950 text-slate-100 text-xs border border-slate-800 rounded-lg focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-slate-300 text-xs font-semibold block">رمز عبور</label>
              <span className="text-[10px] text-slate-500 block">تست: 123</span>
            </div>
            <div className="relative">
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
                <Lock className="w-4 h-4" />
              </span>
              <input
                id="password-inp"
                type="password"
                placeholder="رمز عبور خود را وارد کنید..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-3 pr-10 py-3 bg-slate-950 text-slate-100 text-xs border border-slate-800 rounded-lg focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>
          </div>

          <button
            id="login-btn"
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold text-xs rounded-lg transition-all duration-300 shadow-lg shadow-orange-950/40 flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>ورود امن به سامانه</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-800/60 text-center text-[10px] text-slate-500">
          سامانه امن لایه ۳ تجارت و مهندسی فولاد کاوه جنوب کیش
          <br />
          <span className="font-mono text-[9px] mt-1 inline-block">PORTAL SYSTEM v4.5.3 SECURE SHELL</span>
        </div>
      </motion.div>
    </div>
  );
}
