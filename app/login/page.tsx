'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Eye, EyeOff, CheckCircle2, Loader2, Play, Camera } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    const emailParam = searchParams.get('email');
    if (emailParam) {
      setEmail(emailParam);
    }
  }, [searchParams]);

  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
      router.push('/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Invalid credentials');
      setIsLoading(false);
    }
  };

  const loginAsDemo = async (userEmail: string) => {
    setEmail(userEmail);
    setPassword('demo1234');
    setIsLoading(true);
    
    // Using setTimeout to allow state update to show in UI if needed, then login
    setTimeout(async () => {
        try {
            const { error } = await supabase.auth.signInWithPassword({
              email: userEmail,
              password: 'demo1234',
            });
            if (error) throw error;
            router.push('/dashboard');
          } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Login failed');
            setIsLoading(false);
          }
    }, 100);
  };

  return (
    <div className="flex min-h-screen bg-luxury-black font-sans selection:bg-gold selection:text-luxury-black">
      {/* LEFT SIDE: FORM */}
      <div className="w-full lg:w-1/2 flex flex-col p-8 md:p-12 lg:p-20">
        <Link href="/" className="text-3xl font-serif font-bold text-white tracking-tighter mb-12">
          Influencer<span className="text-gold">IQ</span>
        </Link>

        <div className="max-w-md w-full mx-auto lg:mx-0 flex-1 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-serif font-black text-white mb-4 tracking-tight">Welcome back</h1>
            <p className="text-white/40 mb-10">Sign in to manage all your brand deals.</p>

            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-sm rounded-xl">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-white/40 mb-2">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold transition-colors"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div className="relative">
                <label className="block text-xs font-black uppercase tracking-widest text-white/40 mb-2">Password</label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold transition-colors"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-[42px] text-white/20 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-gold text-luxury-black font-black rounded-xl hover:bg-gold-light transition-all transform hover:scale-[1.02] active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Sign In'}
              </button>
            </form>

            <div className="relative my-10">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/5"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase tracking-[0.2em] text-white/20">
                <span className="bg-luxury-black px-4">or try a demo account</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => loginAsDemo('techraj@demo.com')}
                className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-gold/30 transition-all text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-gold text-luxury-black flex items-center justify-center font-serif font-black">TR</div>
                <div className="text-xs">
                  <span className="text-white font-bold block">TechRaj</span>
                  <span className="text-white/40">Demo Admin</span>
                </div>
              </button>
              <button
                onClick={() => loginAsDemo('sneha@demo.com')}
                className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-gold/30 transition-all text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-green-500 text-white flex items-center justify-center font-serif font-black">SB</div>
                <div className="text-xs">
                  <span className="text-white font-bold block">SnehaBuilds</span>
                  <span className="text-white/40">Demo Creator</span>
                </div>
              </button>
            </div>

            <p className="mt-10 text-center text-white/40 text-sm">
              Don&apos;t have an account? <Link href="/signup" className="text-gold font-bold hover:underline">Sign Up</Link>
            </p>
          </motion.div>
        </div>
      </div>

      {/* RIGHT SIDE: PREVIEW PANEL */}
      <div className="hidden lg:flex w-1/2 bg-zinc-900 border-l border-white/5 relative items-center justify-center overflow-hidden p-20">
        <div className="absolute top-0 right-0 w-full h-[600px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="relative z-10 w-full max-w-lg">
          <h2 className="text-3xl font-serif font-black text-white mb-8 tracking-tight italic">Your deal pipeline, at a glance</h2>
          
          <div className="space-y-4 mb-12">
            {[
              { name: 'TechRaj YT', earned: '₹3.1L', pending: '₹73k', active: 6, icon: Play, color: 'text-red-500' },
              { name: 'TechRaj IG', earned: '₹88k', pending: '₹46k', active: 3, icon: Camera, color: 'text-purple-500' },
            ].map((card, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + (i * 0.1) }}
                className="p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                      <card.icon className={`h-5 w-5 ${card.color}`} />
                    </div>
                    <span className="font-bold text-white/80">{card.name}</span>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/20">Summary</span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-lg font-bold text-white">{card.earned}</div>
                    <div className="text-[10px] text-white/30 uppercase tracking-widest">Earned</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-white">{card.pending}</div>
                    <div className="text-[10px] text-white/30 uppercase tracking-widest">Pending</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-white">{card.active}</div>
                    <div className="text-[10px] text-white/30 uppercase tracking-widest">Active</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="space-y-4">
            {[
              'Multi-channel dashboard in one login',
              'Kanban board, table & calendar view',
              'Earnings analytics per channel',
              'Overdue deal alerts — automatic',
              'Add unlimited brand deals',
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span className="text-sm text-white/60">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-luxury-black flex items-center justify-center text-gold">Loading...</div>}>
      <LoginContent />
    </Suspense>
  );
}
