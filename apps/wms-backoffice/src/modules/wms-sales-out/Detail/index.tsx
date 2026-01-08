import React, { FC, useMemo } from 'react'
import { CoreSalesOrderOutDetailPage } from '@wms-backoffice/sales-out'

type IProps = {
  salesOrderOutId: string
}

const MainEdit: FC<IProps> = props => {
  const { salesOrderOutId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreSalesOrderOutDetailPage salesOrderOutId={salesOrderOutId} />
      </>
    )
  }, [salesOrderOutId])
  return RenderMain
}

export default MainEdit
