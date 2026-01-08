import React, { FC, useMemo } from 'react'
import { CoreDetailItemPricingPage } from '@wms-backoffice/item-pricing'

type IProps = {
  productId: number
}

const MainDetail: FC<IProps> = props => {
  const { productId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDetailItemPricingPage productId={productId} />
      </>
    )
  }, [productId])
  return RenderMain
}

export default MainDetail
