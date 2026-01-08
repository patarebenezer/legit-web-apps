import React, { useMemo } from 'react'
import { CorePOHead } from '@odoo/purchase-order'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CorePOHead />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
