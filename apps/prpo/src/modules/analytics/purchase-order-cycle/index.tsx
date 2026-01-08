import React, { useMemo } from 'react'
import { CorePurchaseOrderCyclePage } from '@prpo/dashboard'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CorePurchaseOrderCyclePage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
