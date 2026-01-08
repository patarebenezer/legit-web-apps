import React, { FC, useMemo } from 'react'
import { CoreAddTransferRequestPage } from '@wms-backoffice/transferrequest'

type IProps = {
  dynamicRoute: string
}

const MainComponent: FC<IProps> = props => {
  const { dynamicRoute } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddTransferRequestPage dynamicRoute={dynamicRoute} />
      </>
    )
  }, [dynamicRoute])

  return <>{RenderMain}</>
}

export default MainComponent
