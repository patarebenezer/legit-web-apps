import React, { useMemo } from 'react'
import { CoreUomPage } from '@wms-backoffice/uom'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreUomPage />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
