'use client'

import { usePathname } from 'next/navigation'
import Footer from '@/components/Footer'
import Header from '@/components/Header'

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isStudio = pathname?.startsWith('/studio')

  if (isStudio) return children

  return (
    <>
      <Header />
      <main className="pt-[5.5rem] lg:pt-[6.5rem]">{children}</main>
      <Footer />
    </>
  )
}
