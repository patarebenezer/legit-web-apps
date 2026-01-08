import React, { useMemo } from 'react'
import { CoreSyncPoLinesPage } from '@prpo/purchaseorder'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreSyncPoLinesPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
