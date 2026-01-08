import React, { useMemo } from 'react'
import { CoreTransferPicklistPage } from '@wms-backoffice/transfer-picklist'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreTransferPicklistPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
