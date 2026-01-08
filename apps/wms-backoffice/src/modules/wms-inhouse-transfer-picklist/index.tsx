import React, { useMemo } from 'react'
import { CoreInHouseTransferPicklistPage } from '@wms-backoffice/inhouse-transfer-picklist'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreInHouseTransferPicklistPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
