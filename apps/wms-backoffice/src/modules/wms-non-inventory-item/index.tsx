import React, { useMemo } from 'react'
import { NonInventoryItemPage } from '@wms-backoffice/non-inventory-item'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <NonInventoryItemPage />
  }, [])

  return RenderMain
}

export default MainComponent
