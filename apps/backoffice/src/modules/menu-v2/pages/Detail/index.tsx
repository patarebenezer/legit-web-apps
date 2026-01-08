import React, { FC, useMemo } from 'react'
import { CoreEditProductPage } from '@backoffice/menu-v2'

const MainDetail: FC = () => {
  const RenderMain = useMemo(() => {
    return <CoreEditProductPage />
  }, [])
  return RenderMain
}

export default MainDetail
