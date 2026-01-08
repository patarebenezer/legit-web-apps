import React, { useMemo } from 'react'
import { CorePRHistoryPage } from '@prpo/purchasereq'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CorePRHistoryPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
