import React, { useMemo } from 'react'
import { CoreAddArActivityPage } from '@backoffice/ar-activity'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddArActivityPage />
      </>
    )
  }, [])
  return RenderMain
}

export default MainDetail
