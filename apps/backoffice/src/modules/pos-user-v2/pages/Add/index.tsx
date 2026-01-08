import React, { useMemo } from 'react'
import { CoreAddPosUserPage } from '@backoffice/posuserv2'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreAddPosUserPage />
  }, [])
  return RenderMain
}

export default MainComponent
