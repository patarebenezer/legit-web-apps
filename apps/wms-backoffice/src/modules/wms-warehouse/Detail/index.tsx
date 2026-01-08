import React, { FC, useMemo } from 'react'
import { CoreDetailWarehousePage } from '@wms-backoffice/warehouse'

type IProps = {
  masterWarehouseId: string
}

const MainDetail: FC<IProps> = props => {
  const { masterWarehouseId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDetailWarehousePage masterWarehouseId={masterWarehouseId} />
      </>
    )
  }, [masterWarehouseId])
  return RenderMain
}

export default MainDetail
