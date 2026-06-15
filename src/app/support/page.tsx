import { Suspense } from 'react'
import { SupportRose } from '@/components/SupportRose'

export default function SupportPage() {
  return (
    <Suspense fallback={null}>
      <SupportRose />
    </Suspense>
  )
}
