import React, { FC, useMemo } from 'react'
import { CoreSODetail } from '@odoo/sales-order'

const MainDetail: FC = () => {
  const RenderMain = useMemo(() => {
    return <CoreSODetail />
  }, [])
  return <>{RenderMain}</>
}

export default MainDetail
