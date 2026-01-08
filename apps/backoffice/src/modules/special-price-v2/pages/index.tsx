import React, { useMemo } from 'react'
import { CoreSpecialPricePage } from '@backoffice/special-price-v2'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreSpecialPricePage />
  }, [])
  return RenderMain
}

export default MainComponent
