export function FooterSection() {
  return (
    <footer className="bg-[#050505] border-t border-[#B66A8A]/8 px-8 py-24 md:py-32">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-[0.08em] uppercase text-[#F5F5F5]">
          BOOK OF ROSE
        </h2>
        <p className="mt-6 text-xs tracking-[0.3em] uppercase text-[#A1A1AA]/30">
          &copy; {new Date().getFullYear()} Aryan Batra. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
