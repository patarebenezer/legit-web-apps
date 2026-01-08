import React, { FC, useMemo } from 'react'
import { CorePOReturnDetail } from '@odoo/purchase-order'

const MainDetail: FC = () => {
  const RenderMain = useMemo(() => {
    return <CorePOReturnDetail />
  }, [])
  return <>{RenderMain}</>
}

export default MainDetail
