import React, { useMemo } from 'react'
import { CoreAddTokenPage } from '@backoffice/token'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddTokenPage />
      </>
    )
  }, [])
  return RenderMain
}

export default MainDetail
