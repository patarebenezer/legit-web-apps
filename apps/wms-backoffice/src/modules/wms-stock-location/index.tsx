import React, { useMemo } from 'react'
import { CoreStockLocationPage } from '@wms-backoffice/stocklocation'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreStockLocationPage />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
