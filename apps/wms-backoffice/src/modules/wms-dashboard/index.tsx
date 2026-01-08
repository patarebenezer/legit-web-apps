import React, { useMemo } from 'react'
import { CoreDashboardStockPage } from '@wms-backoffice/dashboard'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDashboardStockPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
