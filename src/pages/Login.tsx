import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Mail, Lock, ChevronRight, AlertCircle, Loader2 } from 'lucide-react';
import { useApp } from '../AppContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      const success = await login(email, password);
      if (success) {
        navigate('/');
      } else {
        setError('Invalid credentials. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 sm:p-12 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] aspect-square bg-red-500/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] aspect-square bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-white p-8 sm:p-12 rounded-[56px] shadow-2xl shadow-slate-200 border border-slate-100">
          <div className="flex flex-col items-center text-center mb-10">
            <div className="w-20 h-20 bg-red-600 rounded-[32px] flex items-center justify-center text-white shadow-[0_20px_50px_rgba(220,38,38,0.3)] mb-6">
              <ShoppingCart size={40} />
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">POS<span className="text-red-600">PRO</span></h1>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em]">Cloud Management System</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-red-50 text-red-600 p-4 rounded-3xl flex items-center gap-3 text-sm font-bold border border-red-100"
                >
                  <AlertCircle size={20} />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-red-500 transition-colors" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@pospro.com"
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-red-500/20 focus:bg-white rounded-[28px] py-4 pl-14 pr-6 text-sm font-bold transition-all outline-none"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between mx-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Password</label>
                <button type="button" className="text-[10px] font-black text-red-600 uppercase tracking-widest hover:underline">Forgot?</button>
              </div>
              <div className="relative group">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-red-500 transition-colors" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-red-500/20 focus:bg-white rounded-[28px] py-4 pl-14 pr-6 text-sm font-bold transition-all outline-none"
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full py-5 bg-slate-900 hover:bg-black text-white rounded-[28px] font-black text-lg shadow-xl shadow-slate-200 transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-70"
            >
              {isLoading ? (
                <Loader2 className="w-6 h-6 animate-spin text-slate-400" />
              ) : (
                <>
                  Get Started
                  <ChevronRight size={24} />
                </>
              )}
            </button>
          </form>

          <p className="mt-10 text-center text-xs font-bold text-slate-400">
            Don't have an account? <button className="text-red-600">Register Business</button>
          </p>

          <div className="mt-8 pt-8 border-t border-slate-50 text-center">
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-4">Demo Access</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-left p-3 bg-slate-50 rounded-2xl">
                <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Admin</p>
                <p className="text-[10px] font-bold text-slate-600 italic">admin@pos.com</p>
              </div>
              <div className="text-left p-3 bg-slate-50 rounded-2xl">
                <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Staff</p>
                <p className="text-[10px] font-bold text-slate-600 italic">staff@pos.com</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
