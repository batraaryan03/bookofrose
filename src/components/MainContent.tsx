'use client'

import { usePathname } from 'next/navigation'

const sidebarSections = ['insights', 'stories', 'poems', 'sparrow', 'diary']

export function MainContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const segments = pathname.split('/').filter(Boolean)
  const sectionSlug = segments[0]
  const hasSidebar = sidebarSections.includes(sectionSlug)

  return (
    <main className={`relative z-10 pt-14 md:pt-0 ${hasSidebar ? 'lg:pr-[200px] xl:pr-[240px]' : ''}`}>
      {children}
    </main>
  )
}
