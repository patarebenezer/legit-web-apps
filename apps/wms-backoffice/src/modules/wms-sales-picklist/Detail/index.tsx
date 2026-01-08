import React, { FC, useMemo } from 'react'
import { CoreSalesOrderPicklistDetailPage } from '@wms-backoffice/sales-picklist'

type IProps = {
  salesOrderId: string
}

const MainEdit: FC<IProps> = props => {
  const { salesOrderId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreSalesOrderPicklistDetailPage salesOrderId={salesOrderId} />
      </>
    )
  }, [salesOrderId])
  return RenderMain
}

export default MainEdit
