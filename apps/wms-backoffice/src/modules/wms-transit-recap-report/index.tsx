import React, { useMemo } from 'react'
import { CoreTransitRecapReportPage } from '@wms-backoffice/transit-recap-report'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreTransitRecapReportPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
