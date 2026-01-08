import React, { useMemo } from 'react'
import { CoreTransferRequestPage } from '@wms-backoffice/transferrequest'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreTransferRequestPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
