import React, { useMemo } from 'react'
import { CoreWarehouseTypePage } from '@wms-backoffice/warehouse-type'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreWarehouseTypePage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
