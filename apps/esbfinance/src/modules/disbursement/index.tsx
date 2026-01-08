import React, { useMemo } from 'react'
import { CoreManageDisbursementPage } from '@esbfinance/disbursement'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreManageDisbursementPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
