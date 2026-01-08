import React, { useMemo } from 'react'
import { CoreSalesOrderReportPage } from '@wms-backoffice/sales-order-report'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreSalesOrderReportPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
