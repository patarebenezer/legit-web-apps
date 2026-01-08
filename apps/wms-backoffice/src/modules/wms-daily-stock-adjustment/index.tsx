import React, { useMemo } from 'react'
import { CoreDailyStockAdjustmentPage } from '@wms-backoffice/daily-stock-adjustment'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreDailyStockAdjustmentPage />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
