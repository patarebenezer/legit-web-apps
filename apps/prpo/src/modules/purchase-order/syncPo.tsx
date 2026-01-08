import React, { useMemo } from 'react'
import { CoreSyncPoPage } from '@prpo/purchaseorder'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreSyncPoPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
