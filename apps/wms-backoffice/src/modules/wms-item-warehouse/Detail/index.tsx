import React, { FC, useMemo } from 'react'
import { CoreDetailItemWarehousePage } from '@wms-backoffice/item-warehouse'

type IProps = {
  productWhId: string
}

const MainAdd: FC<IProps> = props => {
  const { productWhId } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDetailItemWarehousePage productWhId={productWhId} />
      </>
    )
  }, [productWhId])
  return RenderMain
}

export default MainAdd
