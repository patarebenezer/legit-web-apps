import React, { useMemo } from 'react'
import { CoreStockVariancePage } from '@wms-backoffice/stock-variance'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreStockVariancePage />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
