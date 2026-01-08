import React, { useMemo } from 'react'
import { CoreSalesOrderOutPage } from '@wms-backoffice/sales-out'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreSalesOrderOutPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
