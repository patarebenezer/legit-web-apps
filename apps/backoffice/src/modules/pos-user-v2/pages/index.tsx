import React, { useMemo } from 'react'
import { CorePosUserPage } from '@backoffice/posuserv2'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CorePosUserPage />
  }, [])
  return RenderMain
}

export default MainComponent
