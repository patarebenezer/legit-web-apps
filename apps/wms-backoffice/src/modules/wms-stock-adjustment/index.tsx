import React, { useMemo } from 'react'
import { CoreStockAdjustmentPage } from '@wms-backoffice/stock-adjustment'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreStockAdjustmentPage />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
