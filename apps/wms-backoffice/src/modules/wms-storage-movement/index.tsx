import React, { useMemo } from 'react'
import { CoreStorageMovementPage } from '@wms-backoffice/storage-movement'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreStorageMovementPage />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
