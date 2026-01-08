import React, { FC, useMemo } from 'react'
import { CorePODetail } from '@odoo/purchase-order'

const MainDetail: FC = () => {
  const RenderMain = useMemo(() => {
    return <CorePODetail />
  }, [])
  return <>{RenderMain}</>
}

export default MainDetail
