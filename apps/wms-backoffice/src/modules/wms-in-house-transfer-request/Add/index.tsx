import React, { FC, useMemo } from 'react'
import { CoreInHouseTransferRequestAdd } from '@wms-backoffice/in-house-transfer-request'

type IProps = {
  dynamicRoute: string
}

const MainComponent: FC<IProps> = props => {
  const { dynamicRoute } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreInHouseTransferRequestAdd dynamicRoute={dynamicRoute} />
      </>
    )
  }, [dynamicRoute])
  return RenderMain
}

export default MainComponent
