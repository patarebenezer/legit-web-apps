import React, { FC, useMemo } from 'react'
import { CoreStockVarianceProcessPage } from '@wms-backoffice/stock-variance'

type IProps = {
  inventoryAdjustmentId: string
}

const MainProcess: FC<IProps> = props => {
  const { inventoryAdjustmentId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreStockVarianceProcessPage inventoryAdjustmentId={inventoryAdjustmentId} />
      </>
    )
  }, [inventoryAdjustmentId])
  return RenderMain
}

export default MainProcess
