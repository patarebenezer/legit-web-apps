import React, { useMemo } from 'react'
import { CoreWarehousePage } from '@wms-backoffice/warehouse'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreWarehousePage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
