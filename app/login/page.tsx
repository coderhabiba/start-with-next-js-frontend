'use client';
import { setCookie } from 'cookies-next';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Lock, Mail, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';


export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Mock Credentials
    setTimeout(() => {
      if (email === 'admin@gmail.com' && password === 'pass123') {
        setCookie('user_auth', 'true', { maxAge: 60 * 60 * 24 });
        router.push('/items');
        router.refresh();
      } else {
        alert('Invalid credentials!');
        setLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-emerald-950 px-4 relative overflow-hidden">
      {/* for background decuration */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-500/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px]"></div>

      {/* login card */}
      <div className="max-w-md w-full bg-emerald-900/40 backdrop-blur-xl rounded-sm border border-amber-500/20 p-10 shadow-2xl relative z-10">
        {/* top branding */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-950 border border-amber-500/30 text-amber-400 rounded-full mb-6 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
            <Sparkles size={38} className="animate-pulse" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-white tracking-widest uppercase">
            Emerald <span className="text-amber-500">Auth</span>
          </h2>
          <div className="h-[1px] w-20 bg-amber-500/50 mx-auto mt-4"></div>
          <p className="text-emerald-200/60 mt-4 text-sm font-medium tracking-wide italic">
            Enter the world of luxury items.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          {/* email field */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-amber-500/80 uppercase tracking-widest ml-1">
              Secure Email
            </label>
            <div className="relative group">
              <Mail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400 group-focus-within:text-amber-400 transition-colors"
                size={18}
              />
              <input
                type="email"
                required
                placeholder="admin@gmail.com"
                className="w-full pl-12 pr-4 py-4 bg-emerald-950/50 border border-emerald-800 rounded-sm focus:outline-none focus:border-amber-500/50 transition-all text-white placeholder:text-emerald-700"
                onChange={e => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* password */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-amber-500/80 uppercase tracking-widest ml-1">
              Private Key
            </label>
            <div className="relative group">
              <Lock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400 group-focus-within:text-amber-400 transition-colors"
                size={18}
              />
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-4 bg-emerald-950/50 border border-emerald-800 rounded-sm focus:outline-none focus:border-amber-500/50 transition-all text-white placeholder:text-emerald-700"
                onChange={e => setPassword(e.target.value)}
              />
            </div>
          </div>

          {/* login btn */}
          <button
            disabled={loading}
            className="w-full relative group overflow-hidden bg-amber-500 hover:bg-amber-600 text-emerald-950 py-4 rounded-sm font-black uppercase tracking-[0.2em] transition-all active:scale-[0.98] shadow-[0_10px_30px_rgba(245,158,11,0.2)]"
          >
            <span className="relative z-10 flex items-center justify-center gap-3">
              {loading ? (
                <div className="w-6 h-6 border-2 border-emerald-950/30 border-t-emerald-950 rounded-full animate-spin"></div>
              ) : (
                <>
                  Enter Vault <ArrowRight size={20} />
                </>
              )}
            </span>
          </button>
        </form>

        {/* footer links */}
        <div className="text-center mt-10 space-y-4">
          <p className="text-emerald-200/40 text-xs font-medium tracking-widest uppercase">
            Not a member?{' '}
            <button className="text-amber-500 hover:underline">
              Request Access
            </button>
          </p>
          <div className="flex justify-center gap-4 text-emerald-500">
            <ShieldCheck size={16} />
            <span className="text-[10px] font-bold uppercase tracking-tighter">
              Encrypted Connection
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
