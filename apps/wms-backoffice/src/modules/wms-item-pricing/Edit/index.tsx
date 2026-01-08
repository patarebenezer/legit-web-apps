import React, { FC, useMemo } from 'react'
import { CoreEditItemPricingPage } from '@wms-backoffice/item-pricing'

type IProps = {
  productId: number
}

const MainUpate: FC<IProps> = props => {
  const { productId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditItemPricingPage productId={productId} />
      </>
    )
  }, [productId])
  return RenderMain
}

export default MainUpate
