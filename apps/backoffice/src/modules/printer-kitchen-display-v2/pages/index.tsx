import React, { useMemo } from 'react'
import { CorePrinterKitchenDisplayPage } from '@backoffice/printer-kitchen-display-v2'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CorePrinterKitchenDisplayPage />
  }, [])
  return RenderMain
}

export default MainComponent
