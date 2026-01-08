import React, { useMemo } from 'react'
import { CoreMissingItemReportPage } from '@wms-backoffice/missing-item'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreMissingItemReportPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
