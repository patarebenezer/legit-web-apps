import React, { useMemo } from 'react'
import { CoreSyncPoSCPPage } from '@prpo/purchaseorder'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreSyncPoSCPPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
