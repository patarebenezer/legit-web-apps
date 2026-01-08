import React, { useMemo } from 'react'
import { CoreAddPrinterKitchenDisplayPage } from '@backoffice/printer-kitchen-display-v2'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return <CoreAddPrinterKitchenDisplayPage />
  }, [])
  return RenderMain
}

export default MainDetail
