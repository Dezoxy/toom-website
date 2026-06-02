// Fixed, non-interactive backdrop: a faint blueprint grid that fades toward the
// edges, plus one restrained warm glow near the top. Sits behind all content.
export function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="tech-grid absolute inset-0"
        style={{
          maskImage: "radial-gradient(120% 80% at 50% 0%, black 0%, black 45%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(120% 80% at 50% 0%, black 0%, black 45%, transparent 85%)",
        }}
      />
      <div
        className="absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full opacity-[0.10] blur-3xl"
        style={{ background: "radial-gradient(circle, var(--brand) 0%, transparent 70%)" }}
      />
    </div>
  )
}
