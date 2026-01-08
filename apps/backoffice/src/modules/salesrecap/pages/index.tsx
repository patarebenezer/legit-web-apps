import React, { useMemo } from 'react'
import { CoreSalesRecapV2Page } from '@backoffice/salesrecap'

const SalesRecapModules = () => {
  const RenderMain = useMemo(() => {
    return <CoreSalesRecapV2Page />
  }, [])
  return RenderMain
}

export default SalesRecapModules
