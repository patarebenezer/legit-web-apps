import React, { useMemo } from 'react'
import { CoreMaterialTransactionPage } from '@wms-backoffice/material-transaction'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreMaterialTransactionPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
