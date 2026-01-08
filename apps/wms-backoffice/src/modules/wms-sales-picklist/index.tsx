import React, { useMemo } from 'react'
import { CoreSalesOrderPicklistPage } from '@wms-backoffice/sales-picklist'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreSalesOrderPicklistPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
