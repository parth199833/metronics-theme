"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"

export function TopPageLoader() {
  const pathname = usePathname()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(true)
    const timeout = window.setTimeout(() => setIsLoading(false), 700)
    return () => window.clearTimeout(timeout)
  }, [pathname])

  if (!isLoading) return null

  return (
    <div
      role="progressbar"
      aria-label="Loading page"
      aria-valuetext="Loading"
      className="fixed inset-x-0 top-0 z-[100] h-0.5 overflow-hidden bg-transparent"
    >
      <div className="top-page-loader-bar h-full w-1/3 bg-primary" />
    </div>
  )
}
