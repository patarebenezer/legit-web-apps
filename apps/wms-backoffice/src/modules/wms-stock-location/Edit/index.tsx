import React, { FC, useMemo } from 'react'
import { CoreUpdateStockLocationPage } from '@wms-backoffice/stocklocation'

type IProps = {
  warehouseTypeId: number
}

const MainUpdate: FC<IProps> = props => {
  const { warehouseTypeId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreUpdateStockLocationPage warehouseTypeId={warehouseTypeId} />
      </>
    )
  }, [warehouseTypeId])
  return RenderMain
}

export default MainUpdate
