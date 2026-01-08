import React, { useMemo } from 'react'
import { CoreSyncPoSCPLinesPage } from '@prpo/purchaseorder'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreSyncPoSCPLinesPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
