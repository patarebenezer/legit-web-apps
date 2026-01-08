import React, { useMemo } from 'react'
import { CoreAddPartnershipPage } from '@backoffice/partnership'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddPartnershipPage />
      </>
    )
  }, [])
  return RenderMain
}

export default MainDetail
