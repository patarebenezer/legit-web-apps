import React, { FC, useMemo } from 'react'
import { CoreAddProductCodePage } from '@wms-backoffice/productcode'

type IProps = {
  dynamicRoute: string
}

const MainAdd: FC<IProps> = props => {
  const { dynamicRoute } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddProductCodePage dynamicRoute={dynamicRoute} />
      </>
    )
  }, [dynamicRoute])
  return RenderMain
}

export default MainAdd
