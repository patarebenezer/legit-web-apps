import React, { useMemo } from 'react'
import { CoreInventoryAgingReportPage } from '@wms-backoffice/inventory-aging'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreInventoryAgingReportPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
