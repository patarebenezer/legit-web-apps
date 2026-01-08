import React, { useMemo } from 'react'
import { CorePRHeadPage } from '@prpo/purchasereq'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CorePRHeadPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
