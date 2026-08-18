/** Official FranchisePOS brand mark for the public hero. */
export function BrandHero() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <img
        src="/brand/franchise-pos-logo.svg"
        alt="FranchisePOS logo"
        width={800}
        height={800}
        className="h-auto w-full object-contain"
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
