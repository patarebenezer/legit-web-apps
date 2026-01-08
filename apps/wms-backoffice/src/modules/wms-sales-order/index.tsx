import React, { useMemo } from 'react'
import { CoreSalesOrderPage } from '@wms-backoffice/sales-order'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreSalesOrderPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
