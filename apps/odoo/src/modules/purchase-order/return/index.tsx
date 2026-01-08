import React, { useMemo } from 'react'
import { CorePOReturn } from '@odoo/purchase-order'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CorePOReturn />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
