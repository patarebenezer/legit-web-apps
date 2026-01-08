import React, { useMemo } from 'react'
import { CoreCoinsAdjustmentPage } from '@backoffice/coinsadjustment'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreCoinsAdjustmentPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
