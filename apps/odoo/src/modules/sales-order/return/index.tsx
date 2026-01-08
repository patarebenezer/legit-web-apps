import React, { useMemo } from 'react'
import { CoreSOReturn } from '@odoo/sales-order'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreSOReturn />
  }, [])
  return RenderMain
}

export default MainComponent
