import React, { FC, useMemo } from 'react'
import { CoreInvoiceBillsDetail } from '@odoo/journal'

const MainDetail: FC = () => {
  const RenderMain = useMemo(() => {
    return <CoreInvoiceBillsDetail />
  }, [])
  return <>{RenderMain}</>
}

export default MainDetail
