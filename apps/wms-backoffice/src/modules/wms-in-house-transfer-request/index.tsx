import React, { useMemo } from 'react'
import { CoreInHouseTransferRequest } from '@wms-backoffice/in-house-transfer-request'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreInHouseTransferRequest />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
