import React, { useMemo } from 'react'
import { CoreAddProductPage } from '@backoffice/product'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return <CoreAddProductPage />
  }, [])
  return RenderMain
}

export default MainDetail
