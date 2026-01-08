import React, { useMemo } from 'react'
import { CoreOutletV2Page } from '@backoffice/outletv2'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreOutletV2Page />
  }, [])
  return RenderMain
}

export default MainComponent
