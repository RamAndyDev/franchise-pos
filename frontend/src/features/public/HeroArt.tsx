/** Official FranchisePOS brand composition for the public hero. */
export function BrandHero() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="absolute -right-6 -top-6 h-40 w-40 rounded-full bg-accent/15 blur-2xl" aria-hidden />
      <div className="absolute -bottom-8 -left-8 h-48 w-48 rounded-full bg-primary/10 blur-2xl" aria-hidden />
      <svg viewBox="0 0 520 420" className="relative h-auto w-full" role="img" aria-labelledby="heroTitle">
        <title id="heroTitle">FranchisePOS operations overview</title>
        <rect x="24" y="28" width="472" height="364" rx="20" fill="#1E2A5A" />
        <rect x="48" y="52" width="132" height="316" rx="14" fill="#141B3D" />
        <rect x="64" y="72" width="72" height="10" rx="5" fill="#635BFF" />
        <rect x="64" y="108" width="100" height="28" rx="8" fill="#635BFF" />
        <rect x="64" y="148" width="100" height="28" rx="8" fill="#ffffff18" />
        <rect x="64" y="188" width="100" height="28" rx="8" fill="#ffffff18" />
        <rect x="64" y="228" width="100" height="28" rx="8" fill="#ffffff18" />
        <rect x="200" y="52" width="168" height="92" rx="12" fill="#ffffff" />
        <rect x="216" y="70" width="72" height="8" rx="4" fill="#667085" />
        <rect x="216" y="92" width="96" height="22" rx="6" fill="#1E2A5A" />
        <rect x="384" y="52" width="88" height="92" rx="12" fill="#635BFF" />
        <rect x="400" y="70" width="48" height="8" rx="4" fill="#F0EEFF" />
        <rect x="400" y="92" width="56" height="22" rx="6" fill="#ffffff" />
        <rect x="200" y="160" width="272" height="132" rx="12" fill="#EEF1FF" />
        <rect x="220" y="248" width="24" height="28" rx="4" fill="#635BFF" />
        <rect x="252" y="228" width="24" height="48" rx="4" fill="#1E2A5A" />
        <rect x="284" y="208" width="24" height="68" rx="4" fill="#635BFF" />
        <rect x="316" y="236" width="24" height="40" rx="4" fill="#1E2A5A" />
        <rect x="348" y="196" width="24" height="80" rx="4" fill="#635BFF" />
        <rect x="380" y="220" width="24" height="56" rx="4" fill="#1E2A5A" />
        <rect x="412" y="184" width="24" height="92" rx="4" fill="#635BFF" />
        <rect x="200" y="308" width="272" height="60" rx="12" fill="#ffffff" />
        <rect x="220" y="328" width="140" height="10" rx="5" fill="#E5E7EB" />
        <rect x="220" y="346" width="88" height="8" rx="4" fill="#EEF1FF" />
        <rect x="380" y="324" width="72" height="28" rx="8" fill="#635BFF" />
      </svg>
      <img
        src="/brand/franchise-pos-logo.svg"
        alt="FranchisePOS logo"
        width={120}
        height={120}
        className="absolute bottom-4 left-8 h-16 w-16 rounded-xl border border-white/20 bg-white object-cover shadow-[var(--shadow-card)]"
        decoding="async"
        fetchPriority="high"
      />
    </div>
  );
}

/** Decorative brand composition kept for non-hero uses. */
export function HeroArt() {
  return <BrandHero />;
}
