import React, { useMemo } from 'react'
import { CoreAddPosUserRolePage } from '@backoffice/posuserrolev2'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreAddPosUserRolePage />
  }, [])
  return RenderMain
}

export default MainComponent
