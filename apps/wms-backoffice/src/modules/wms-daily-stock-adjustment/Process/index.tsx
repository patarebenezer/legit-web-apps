import React, { FC, useMemo } from 'react'
import { CoreDailyStockAdjustmentPageProcess } from '@wms-backoffice/daily-stock-adjustment'

type IProps = {
  inventoryAdjustmentId: string
}

const MainDetail: FC<IProps> = props => {
  const { inventoryAdjustmentId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDailyStockAdjustmentPageProcess inventoryAdjustmentId={inventoryAdjustmentId} />
      </>
    )
  }, [inventoryAdjustmentId])
  return RenderMain
}

export default MainDetail
