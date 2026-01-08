import React, { FC, useMemo } from 'react'
import { CoreStockAdjustmentPageEdit } from '@wms-backoffice/stock-adjustment'

type IProps = {
  inventoryAdjustmentId: string
}

const MainEdit: FC<IProps> = props => {
  const { inventoryAdjustmentId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreStockAdjustmentPageEdit inventoryAdjustmentId={inventoryAdjustmentId} />
      </>
    )
  }, [inventoryAdjustmentId])
  return RenderMain
}

export default MainEdit
