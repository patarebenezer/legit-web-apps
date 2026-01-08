import React, { FC, useMemo } from 'react'
import { CoreStockAdjustmentPageDetail } from '@wms-backoffice/stock-adjustment'

type IProps = {
  inventoryAdjustmentId: string
}

const MainDetail: FC<IProps> = props => {
  const { inventoryAdjustmentId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreStockAdjustmentPageDetail inventoryAdjustmentId={inventoryAdjustmentId} />
      </>
    )
  }, [inventoryAdjustmentId])
  return RenderMain
}

export default MainDetail
