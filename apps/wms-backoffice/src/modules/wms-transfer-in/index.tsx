import React, { useMemo } from 'react'
import { CoreTransferInPage } from '@wms-backoffice/transfer-in'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreTransferInPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
