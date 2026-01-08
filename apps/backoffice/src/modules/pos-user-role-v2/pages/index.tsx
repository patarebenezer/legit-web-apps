import React, { useMemo } from 'react'
import { CorePosUserRolePage } from '@backoffice/posuserrolev2'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CorePosUserRolePage />
  }, [])
  return RenderMain
}

export default MainComponent
