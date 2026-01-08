import React, { FC, useMemo } from 'react'
import { CoreEditSpecialPricePage } from '@backoffice/special-price-v2'

const MainDetail: FC = () => {
  const RenderMain = useMemo(() => {
    return <CoreEditSpecialPricePage />
  }, [])
  return RenderMain
}

export default MainDetail
