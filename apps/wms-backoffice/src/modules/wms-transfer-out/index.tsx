import React, { useMemo } from 'react'
import { CoreTransferOutPage } from '@wms-backoffice/transfer-out'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreTransferOutPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
