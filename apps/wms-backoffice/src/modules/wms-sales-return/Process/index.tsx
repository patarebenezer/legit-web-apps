import React, { FC, useMemo } from 'react'
import { CoreSalesOrderReturnProcessPage } from '@wms-backoffice/sales-return'

type IProps = {
  salesOrderOutId: string
}

const MainEdit: FC<IProps> = props => {
  const { salesOrderOutId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreSalesOrderReturnProcessPage salesOrderOutId={salesOrderOutId} />
      </>
    )
  }, [salesOrderOutId])
  return RenderMain
}

export default MainEdit
