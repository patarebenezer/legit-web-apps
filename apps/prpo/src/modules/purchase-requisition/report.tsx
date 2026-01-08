import React, { useMemo } from 'react'
import { CorePRReportPage } from '@prpo/purchasereq'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CorePRReportPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
