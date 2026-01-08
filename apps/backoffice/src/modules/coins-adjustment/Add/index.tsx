import React, { useMemo } from 'react'
import { CoreAddCoinsAdjustmentPage } from '@backoffice/coinsadjustment'

const MainAdd = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddCoinsAdjustmentPage />
      </>
    )
  }, [])
  return RenderMain
}

export default MainAdd
