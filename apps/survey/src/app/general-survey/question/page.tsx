'use client'

import { useMemo } from 'react'
import * as MODULE from '@/modules'

export default function Home() {
  const RenderMain = useMemo(() => {
    return <MODULE.SurveyQuestion />
  }, [])

  return RenderMain
}
