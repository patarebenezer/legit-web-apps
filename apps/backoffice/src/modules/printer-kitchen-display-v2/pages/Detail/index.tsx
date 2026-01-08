import React, { FC, useMemo } from 'react'
import { CoreEditPrinterKitchenDisplayPage } from '@backoffice/printer-kitchen-display-v2'

const MainDetail: FC = () => {
  const RenderMain = useMemo(() => {
    return <CoreEditPrinterKitchenDisplayPage />
  }, [])
  return RenderMain
}

export default MainDetail
