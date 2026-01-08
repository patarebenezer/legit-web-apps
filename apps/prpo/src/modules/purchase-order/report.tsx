import React, { useMemo } from 'react'
import { CorePOReportPage } from '@prpo/purchaseorder'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CorePOReportPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
