import React, { useMemo } from 'react'
import { CorePOHeadPage } from '@prpo/purchaseorder'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CorePOHeadPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
