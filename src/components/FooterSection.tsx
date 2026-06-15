import Link from 'next/link'

const navLinks = [
  { label: 'Beginning', href: '/beginning' },
  { label: 'Insights', href: '/insights/o-man' },
  { label: 'Stories', href: '/stories/saint' },
  { label: 'Poems', href: '/poems/worlds-sorrow' },
  { label: 'Sparrow', href: '/sparrow/besides' },
  { label: 'Diary', href: '/diary/diary-of-rose' },
  { label: 'Wander', href: '/wander' },
  { label: 'About', href: '/about' },
  { label: 'Support', href: '/support' },
]

export function FooterSection() {
  return (
    <footer className="bg-[#050505] border-t border-[#B66A8A]/5 px-8 md:px-12 py-16">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <h4
              className="text-xs tracking-[0.2em] uppercase text-[#F5F5F5]/40 mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              The Book of Rose
            </h4>
            <p
              className="text-[10px] tracking-[0.15em] uppercase text-[#A1A1AA]/20 leading-relaxed"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Whispers of Pure Heart
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[10px] tracking-[0.2em] uppercase text-[#A1A1AA]/30 mb-4">Navigate</h4>
            <ul className="space-y-2">
              {navLinks.slice(0, 4).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-[#A1A1AA]/40 hover:text-[#B66A8A]/60 transition-colors duration-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] tracking-[0.2em] uppercase text-[#A1A1AA]/30 mb-4">More</h4>
            <ul className="space-y-2">
              {navLinks.slice(4).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-[#A1A1AA]/40 hover:text-[#B66A8A]/60 transition-colors duration-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quote */}
          <div className="col-span-2 md:col-span-1">
            <p
              className="text-xs text-[#A1A1AA]/20 italic leading-relaxed"
              style={{ fontFamily: 'var(--font-hand)' }}
            >
              &ldquo;Let yours heart guide you. Let silence speak for you.&rdquo;
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-[#B66A8A]/5 text-center">
          <p className="text-[10px] tracking-[0.15em] uppercase text-[#A1A1AA]/20">
            &copy; {new Date().getFullYear()} Aryan Batra. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
