'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Loader2, Sparkles, Zap, ShieldCheck } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const supabase = createClient();

  const getPasswordStrength = () => {
    if (!password) return 0;
    let strength = 0;
    if (password.length > 7) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const strength = getPasswordStrength();
  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500'];

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords don't match");
      return;
    }

    if (!agreed) {
      setError("Please agree to the terms of service");
      return;
    }

    setIsLoading(true);

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name: name,
          },
        },
      });

      if (error) throw error;
      router.push('/dashboard');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error creating account';
      setError(message);
      setIsLoading(false);
    }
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
            <h1 className="text-4xl md:text-5xl font-serif font-black text-white mb-4 tracking-tight">Create account</h1>
            <p className="text-white/40 mb-10">Start managing your brand business like a pro.</p>

            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-sm rounded-xl">
                {error}
              </div>
            )}

            <form onSubmit={handleSignup} className="space-y-6">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-white/40 mb-2">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold transition-colors"
                  placeholder="Alex Johnson"
                  required
                />
              </div>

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
                  className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold transition-colors mb-2"
                  placeholder="••••••••"
                  required
                />
                
                {/* Strength Indicator */}
                <div className="flex gap-1 mb-2">
                  {[0, 1, 2, 3].map((step) => (
                    <div 
                      key={step} 
                      className={`h-1 flex-1 rounded-full transition-colors ${step < strength ? strengthColors[strength - 1] : 'bg-white/10'}`} 
                    />
                  ))}
                </div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-white/20">
                  Strength: <span className={strength > 0 ? 'text-white/60' : ''}>{strengthLabels[strength - 1] || 'None'}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-[42px] text-white/20 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-white/40 mb-2">Confirm Password</label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold transition-colors"
                  placeholder="••••••••"
                  required
                />
              </div>

              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative">
                    <input 
                        type="checkbox" 
                        className="sr-only" 
                        checked={agreed} 
                        onChange={(e) => setAgreed(e.target.checked)} 
                    />
                    <div className={`w-5 h-5 border rounded-md transition-colors ${agreed ? 'bg-gold border-gold' : 'border-white/20 group-hover:border-white/40'}`}>
                        {agreed && (
                            <svg className="w-5 h-5 text-luxury-black p-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                        )}
                    </div>
                </div>
                <span className="text-sm text-white/40">I agree to the <span className="text-white hover:text-gold active:underline transition-colors">terms of service</span></span>
              </label>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-gold text-luxury-black font-black rounded-xl hover:bg-gold-light transition-all transform hover:scale-[1.02] active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Create Account'}
              </button>
            </form>

            <p className="mt-10 text-center text-white/40 text-sm">
              Already have an account? <Link href="/login" className="text-gold font-bold hover:underline">Sign In</Link>
            </p>
          </motion.div>
        </div>
      </div>

      {/* RIGHT SIDE: FEATURES */}
      <div className="hidden lg:flex w-1/2 bg-zinc-900 border-l border-white/5 relative items-center justify-center overflow-hidden p-20">
        <div className="absolute bottom-0 left-0 w-full h-[600px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="relative z-10 w-full max-w-lg">
          <h2 className="text-4xl font-serif font-black text-white mb-12 tracking-tight">Built for busy creators</h2>
          
          <div className="space-y-10">
            {[
              { title: 'Supercharged Workflow', desc: 'Manage YouTube, IG, and Twitter content in one professional dashboard.', icon: Zap },
              { title: 'Data-Driven Insights', desc: 'Track earnings projections and deal health scores automatically.', icon: Sparkles },
              { title: 'Secure & Private', desc: 'Your data is encrypted and protected with industry-leading security.', icon: ShieldCheck },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + (i * 0.1) }}
                className="flex gap-6"
              >
                <div className="w-14 h-14 shrink-0 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <feature.icon className="h-7 w-7 text-gold" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-white/40 leading-relaxed text-sm">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 pt-10 border-t border-white/5 flex items-center gap-6 opacity-40 grayscale transition-all hover:grayscale-0 hover:opacity-100 cursor-default">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <ShieldCheck className="h-4 w-4 text-emerald-500" />
                </div>
                <span className="text-xs font-bold text-white uppercase tracking-widest">Supabase Protected</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
