'use client'

import { useMemo } from 'react'

export default function Home() {
  const RenderMain = useMemo(() => {
    return <>Redirecting ...</>
  }, [])

  return RenderMain
}
