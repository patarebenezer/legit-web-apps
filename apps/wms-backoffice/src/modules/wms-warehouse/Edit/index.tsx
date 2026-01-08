import React, { FC, useMemo } from 'react'
import { CoreUpdateWarehousePage } from '@wms-backoffice/warehouse'

type IProps = {
  masterWarehouseId: string
}

const MainUpdate: FC<IProps> = props => {
  const { masterWarehouseId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreUpdateWarehousePage masterWarehouseId={masterWarehouseId} />
      </>
    )
  }, [masterWarehouseId])
  return RenderMain
}

export default MainUpdate
