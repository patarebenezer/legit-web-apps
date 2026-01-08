import React, { useMemo } from 'react'
import { CoreRfqReportPage } from '@prpo/rfq'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreRfqReportPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
