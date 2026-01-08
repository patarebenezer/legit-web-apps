import React, { useMemo } from 'react'
import { CoreInventoryBalancePage } from '@wms-backoffice/inventory-balance'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreInventoryBalancePage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
