'use client';

import { Building2, Upload, Search, User, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const phases = [
  {
    phase: '01',
    title: 'Authority Onboarding',
    description: 'Organizations apply, get domain-verified, and are whitelisted on-chain with a complete KYB workflow.',
    icon: Building2,
    color: 'from-violet-500 to-purple-600',
    glow: 'rgba(139,92,246,0.3)',
    href: '/onboard',
    features: ['Multi-step application', 'Domain email verification', 'On-chain whitelisting', 'Firebase queue management'],
  },
  {
    phase: '02',
    title: 'Document Issuance',
    description: 'Whitelisted authorities bulk-upload documents to IPFS and anchor a Merkle root on Polygon in one flow.',
    icon: Upload,
    color: 'from-brand-500 to-brand-700',
    glow: 'rgba(123,63,228,0.3)',
    href: '/authority',
    features: ['Drag & drop bulk upload', 'IPFS + Filecoin storage', 'Merkle tree batching', 'On-chain root anchoring'],
  },
  {
    phase: '03',
    title: 'Instant Verification',
    description: 'Anyone can upload a document and receive trustworthy verification in under two seconds via cryptographic proof.',
    icon: Search,
    color: 'from-blue-500 to-cyan-600',
    glow: 'rgba(59,130,246,0.3)',
    href: '/verify',
    features: ['Drag & drop verification', 'keccak256 hashing', 'Merkle proof on-chain', 'Issuer identity reveal'],
  },
  {
    phase: '04',
    title: 'Holder Control',
    description: 'Document holders manage access, preview records, and configure nominees for future estate planning.',
    icon: User,
    color: 'from-pink-500 to-rose-600',
    glow: 'rgba(236,72,153,0.3)',
    href: '/dashboard',
    features: ['Document dashboard', 'IPFS file preview', 'Nominee management', 'Smart-contract controlled'],
  },
];

export default function Features() {
  return (
    <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-brand-500/20 mb-6">
          <span className="text-xs font-semibold text-brand-400 uppercase tracking-widest">Platform Architecture</span>
        </div>
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
          Built for <span className="gradient-text">trusted records</span>
        </h2>
        <p className="text-white/55 text-lg max-w-2xl mx-auto">
          From authority onboarding to instant proof verification, every step is designed to be clear, secure, and easy to trust.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {phases.map(({ phase, title, description, icon: Icon, color, glow, href, features }) => (
          <div
            key={phase}
            className="glass-card-hover p-8 rounded-3xl group relative overflow-hidden"
            style={{ '--glow': glow }}
          >
            <div
              className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl"
              style={{ background: glow }}
            />

            <div className="relative z-10">
              <div className="flex items-start justify-between mb-6">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg`}
                  style={{ boxShadow: `0 0 20px ${glow}` }}>
                  <Icon size={24} className="text-white" />
                </div>
                <span className="text-5xl font-black text-white/5 select-none group-hover:text-white/10 transition-colors">
                  {phase}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
              <p className="text-white/55 text-sm leading-relaxed mb-6">{description}</p>

              <ul className="space-y-2 mb-6">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-white/60">
                    <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${color} flex-shrink-0`} />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href={href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-400 hover:text-brand-300 transition-colors group/link"
              >
                Explore Phase {phase}
                <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
