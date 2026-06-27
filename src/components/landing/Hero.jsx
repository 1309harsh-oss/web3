'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowRight, Shield, Zap, Globe, LayoutDashboard, CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { useAuth } from '../../providers/AuthProvider';
import { useWeb3 } from '../../providers/Web3Provider';

const HeroCanvas = dynamic(() => import('./HeroCanvas'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-48 h-48 rounded-full bg-gradient-to-br from-brand-500/20 to-brand-700/20 animate-pulse border border-brand-500/30" />
    </div>
  ),
});

const stats = [
  { label: 'Documents Verified', value: '1.2M+', icon: Shield },
  { label: 'Authorities Onboarded', value: '340+', icon: Globe },
  { label: 'Avg. Verify Time', value: '<2s', icon: Zap },
];

const quickBenefits = [
  { title: 'Immutable', text: 'Anchored on-chain', icon: Lock },
  { title: 'Fast', text: 'Verified in seconds', icon: Zap },
  { title: 'Trusted', text: 'Issued by approved authorities', icon: CheckCircle2 },
];

export default function Hero() {
  const { user } = useAuth();
  const { isConnected, role } = useWeb3();

  const hasSession = isConnected || !!user;
  const dashboardRoute = role === 'admin' ? '/admin' : (role === 'authority' ? '/authority' : '/dashboard');

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden">
      <div className="absolute right-0 top-0 w-full md:w-1/2 h-full opacity-90 pointer-events-none">
        <HeroCanvas />
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(123,63,228,0.28),_transparent_42%),linear-gradient(90deg,rgba(8,3,18,1)_0%,rgba(8,3,18,0.95)_48%,rgba(8,3,18,0.45)_100%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-brand-500/30 mb-8">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-semibold text-white/70">Live on Polygon Amoy Testnet</span>
            <span className="w-px h-3 bg-white/20" />
            <span className="text-xs text-brand-400 font-semibold">LNCT Buildverse 2025</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] mb-6">
            <span className="text-white">Proof that</span>
            <br />
            <span className="gradient-text">lasts on-chain.</span>
          </h1>

          <p className="text-lg text-white/65 leading-relaxed mb-10 max-w-xl">
            Issue tamper-evident credentials, store them securely on IPFS, and let anyone verify authenticity in seconds with cryptographic proof.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            {hasSession ? (
              <Link href={dashboardRoute} id="hero-cta-dashboard" className="btn-primary flex items-center gap-2 text-base">
                <LayoutDashboard size={18} />
                Go to Dashboard
                <ArrowRight size={16} />
              </Link>
            ) : (
              <Link href="/login" id="hero-cta-login" className="btn-primary flex items-center gap-2 text-base">
                <Shield size={18} />
                Get Started / Connect
                <ArrowRight size={16} />
              </Link>
            )}
            <Link href="/verify" id="hero-cta-verify" className="btn-ghost flex items-center gap-2 text-base">
              Verify a Document
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl mb-8">
            {stats.map(({ label, value, icon: Icon }) => (
              <div key={label} className="glass-card p-4 rounded-xl border border-white/10 text-center">
                <Icon size={16} className="text-brand-400 mx-auto mb-2" />
                <div className="text-xl font-bold text-white">{value}</div>
                <div className="text-xs text-white/40 mt-0.5">{label}</div>
              </div>
            ))}
          </div>

          <div className="glass-card p-5 rounded-2xl border border-brand-500/20 max-w-xl">
            <div className="flex items-center gap-2 text-sm font-semibold text-brand-300 mb-3">
              <Sparkles size={16} />
              Why teams choose TrueStamp
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {quickBenefits.map(({ title, text, icon: Icon }) => (
                <div key={title} className="rounded-xl border border-white/10 bg-white/5 px-3 py-3">
                  <Icon size={15} className="text-brand-400 mb-2" />
                  <div className="text-sm font-semibold text-white">{title}</div>
                  <div className="text-xs text-white/45 mt-1">{text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#080312] to-transparent" />
    </section>
  );
}
