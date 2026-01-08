import React, { FC, useMemo } from 'react'
import { CoreAddItemPricingPage } from '@wms-backoffice/item-pricing'

type IProps = {
  dynamicRoute: string
}

const MainComponent: FC<IProps> = props => {
  const { dynamicRoute } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddItemPricingPage dynamicRoute={dynamicRoute} />
      </>
    )
  }, [dynamicRoute])
  return RenderMain
}

export default MainComponent
