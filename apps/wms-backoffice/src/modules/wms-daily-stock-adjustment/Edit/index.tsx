import React, { FC, useMemo } from 'react'
import { CoreDailyStockAdjustmentPageEdit } from '@wms-backoffice/daily-stock-adjustment'

type IProps = {
  inventoryAdjustmentId: string
}

const MainEdit: FC<IProps> = props => {
  const { inventoryAdjustmentId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDailyStockAdjustmentPageEdit inventoryAdjustmentId={inventoryAdjustmentId} />
      </>
    )
  }, [inventoryAdjustmentId])
  return RenderMain
}

export default MainEdit
