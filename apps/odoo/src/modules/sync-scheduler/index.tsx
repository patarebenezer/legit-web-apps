import React, { useMemo } from 'react'
import { CoreSync } from '@odoo/sync-scheduler'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreSync />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
