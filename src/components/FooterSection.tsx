export function FooterSection() {
  return (
    <footer className="relative bg-[#050505] border-t border-[#B66A8A]/8 px-8 py-24 md:py-32 overflow-hidden">
      {/* Subtle glow behind brand */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[200px] rounded-full bg-[#B66A8A]/5 blur-[100px]" />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Rose accent line */}
        <div className="w-12 h-[1px] bg-[#B66A8A]/40 mx-auto mb-10" />

        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-[0.08em] uppercase text-[#F5F5F5]">
          BOOK OF ROSE
        </h2>

        {/* Tagline */}
        <p className="mt-4 text-sm tracking-[0.25em] uppercase text-[#B66A8A]/55 font-light">
          Whispers of Pure Heart
        </p>

        {/* Small decorative dot */}
        <div className="w-1 h-1 rounded-full bg-[#B66A8A]/30 mx-auto mt-10 mb-8" />

        <p className="text-xs tracking-[0.15em] uppercase text-[#A1A1AA]/40">
          &copy; {new Date().getFullYear()} Aryan Batra. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
