import React, { useMemo } from 'react'
import { CoreProductPage } from '@backoffice/product'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreProductPage />
  }, [])
  return RenderMain
}

export default MainComponent
