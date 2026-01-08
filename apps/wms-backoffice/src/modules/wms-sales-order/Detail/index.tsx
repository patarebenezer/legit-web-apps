import React, { FC, useMemo } from 'react'
import { CoreSalesOrderDetailPage } from '@wms-backoffice/sales-order'

type IProps = {
  salesOrderId: string
}

const MainDetail: FC<IProps> = props => {
  const { salesOrderId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreSalesOrderDetailPage salesOrderId={salesOrderId} />
      </>
    )
  }, [salesOrderId])
  return RenderMain
}

export default MainDetail
