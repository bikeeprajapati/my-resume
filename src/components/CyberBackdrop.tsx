export function CyberBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Deep plasma nebula glows */}
      <div className="absolute -left-24 -top-24 h-[460px] w-[460px] rounded-full bg-[#00F0FF]/12 blur-[120px]" />
      <div className="absolute -right-24 top-20 h-[420px] w-[420px] rounded-full bg-[#A855F7]/14 blur-[120px]" />
      <div className="absolute bottom-[-140px] left-1/3 h-[440px] w-[440px] rounded-full bg-[#00FF9D]/10 blur-[130px]" />

      {/* Subtle perspective cyber floor grid at bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-[38vh] opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(0,240,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,255,157,0.18) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          transform: 'perspective(500px) rotateX(62deg) scale(1.6)',
          transformOrigin: 'bottom center',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
        }}
      />

      {/* Horizontal laser scan sweep */}
      <div className="animate-laser-scan absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#00F0FF]/60 to-transparent shadow-[0_0_24px_#00F0FF]" />

      {/* Subtle HUD scanlines */}
      <div className="scanline-overlay absolute inset-0" />
    </div>
  );
}
