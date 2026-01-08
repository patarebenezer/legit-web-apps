import React, { useMemo } from 'react'
import { CoreSalesOrderReturnPage } from '@wms-backoffice/sales-return'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreSalesOrderReturnPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
