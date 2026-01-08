import React, { FC, useMemo } from 'react'
import { CoreEditProductPage } from '@backoffice/product'

type IProps = {
  productId: string
}

const MainDetail: FC<IProps> = props => {
  const { productId } = props

  const RenderMain = useMemo(() => {
    return <CoreEditProductPage productId={productId} />
  }, [productId])
  return RenderMain
}

export default MainDetail
