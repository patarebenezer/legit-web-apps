import React, { useMemo } from 'react'
import { CoreReceiveDisbursementPage } from '@esbfinance/disbursement'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreReceiveDisbursementPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
