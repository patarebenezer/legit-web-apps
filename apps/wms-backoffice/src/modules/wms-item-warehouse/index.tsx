import React, { useMemo } from 'react'
import { CoreItemWarehousePage } from '@wms-backoffice/item-warehouse'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreItemWarehousePage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
