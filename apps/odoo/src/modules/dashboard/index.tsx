import React, { useMemo } from 'react'
import { CoreDashboard } from '@odoo/dashboard'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreDashboard />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
