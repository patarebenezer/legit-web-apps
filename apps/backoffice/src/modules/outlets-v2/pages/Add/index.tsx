import React, { useMemo } from 'react'
import { CoreAddOutletV2Page } from '@backoffice/outletv2'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return <CoreAddOutletV2Page />
  }, [])
  return RenderMain
}

export default MainDetail
