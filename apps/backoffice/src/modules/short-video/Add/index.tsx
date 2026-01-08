import React, { useMemo } from 'react'
import { CoreAddShortVideoPage } from '@backoffice/short-video'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddShortVideoPage />
      </>
    )
  }, [])
  return RenderMain
}

export default MainDetail
