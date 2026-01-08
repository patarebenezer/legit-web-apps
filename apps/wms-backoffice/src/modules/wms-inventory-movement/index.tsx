import React, { useMemo } from 'react'
import { CoreInventoryMovementPage } from '@wms-backoffice/inventory-movement'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreInventoryMovementPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
