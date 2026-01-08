import React, { FC, useMemo } from 'react'
import { CoreSalesOrderEditPage } from '@wms-backoffice/sales-order'

type IProps = {
  salesOrderId: string
}

const MainEdit: FC<IProps> = props => {
  const { salesOrderId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreSalesOrderEditPage salesOrderId={salesOrderId} />
      </>
    )
  }, [salesOrderId])
  return RenderMain
}

export default MainEdit
