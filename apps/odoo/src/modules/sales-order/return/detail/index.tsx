import React, { FC, useMemo } from 'react'
import { CoreSOReturnDetail } from '@odoo/sales-order'

const MainDetail: FC = () => {
  const RenderMain = useMemo(() => {
    return <CoreSOReturnDetail />
  }, [])
  return RenderMain
}

export default MainDetail
