import React, { FC, useMemo } from 'react'
import { CorePurchaseRequestAddPage } from '@wms-backoffice/purchaserequest'

type IProps = {
  dynamicRoute: string
}

const MainComponent: FC<IProps> = props => {
  const { dynamicRoute } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CorePurchaseRequestAddPage dynamicRoute={dynamicRoute} />
      </>
    )
  }, [dynamicRoute])

  return <>{RenderMain}</>
}

export default MainComponent
