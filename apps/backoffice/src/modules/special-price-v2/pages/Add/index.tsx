import React, { useMemo } from 'react'
import { CoreAddSpecialPricePage } from '@backoffice/special-price-v2'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return <CoreAddSpecialPricePage />
  }, [])
  return RenderMain
}

export default MainDetail
