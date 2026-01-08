import React, { useMemo } from 'react'
import { CoreAddContentPage } from '@backoffice/content'

const MainAdd = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddContentPage />
      </>
    )
  }, [])
  return RenderMain
}

export default MainAdd
