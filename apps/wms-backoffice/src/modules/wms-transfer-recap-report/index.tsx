import React, { useMemo } from 'react'
import { CoreTransferRecapReportPage } from '@wms-backoffice/transfer-recap-report'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreTransferRecapReportPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
