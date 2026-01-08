import React, { FC, useMemo } from 'react'
import { CoreDailyStockAdjustmentPageDetail } from '@wms-backoffice/daily-stock-adjustment'

type IProps = {
  inventoryAdjustmentId: string
}

const MainDetail: FC<IProps> = props => {
  const { inventoryAdjustmentId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDailyStockAdjustmentPageDetail inventoryAdjustmentId={inventoryAdjustmentId} />
      </>
    )
  }, [inventoryAdjustmentId])
  return RenderMain
}

export default MainDetail
