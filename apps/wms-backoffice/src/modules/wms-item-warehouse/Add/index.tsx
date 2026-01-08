import React, { FC, useMemo } from 'react'
import { CoreAddItemWarehousePage } from '@wms-backoffice/item-warehouse'

type IProps = {
  dynamicRoute: string
}

const MainAdd: FC<IProps> = props => {
  const { dynamicRoute } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddItemWarehousePage dynamicRoute={dynamicRoute} />
      </>
    )
  }, [dynamicRoute])
  return RenderMain
}

export default MainAdd
