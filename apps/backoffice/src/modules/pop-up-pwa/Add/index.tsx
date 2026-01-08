import React, { useMemo } from 'react'
import { CoreAddPopUpPWAPage } from '@backoffice/pop-up-pwa'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddPopUpPWAPage />
      </>
    )
  }, [])
  return RenderMain
}

export default MainDetail
