import React, { useMemo } from 'react'
import { CorePOClosed } from '@odoo/purchase-order'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CorePOClosed />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
