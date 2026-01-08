import React, { useMemo } from 'react'
import { CoreProductPage } from '@backoffice/menu-v2'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreProductPage />
  }, [])
  return RenderMain
}

export default MainComponent
