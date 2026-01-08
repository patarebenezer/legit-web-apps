import React, { useMemo } from 'react'
import { CorePORecapReportPage } from '@wms-backoffice/po-recap-report'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CorePORecapReportPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
