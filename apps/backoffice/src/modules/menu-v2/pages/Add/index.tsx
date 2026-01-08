import React, { useMemo } from 'react'
import { CoreAddProductPage } from '@backoffice/menu-v2'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return <CoreAddProductPage />
  }, [])
  return RenderMain
}

export default MainDetail
