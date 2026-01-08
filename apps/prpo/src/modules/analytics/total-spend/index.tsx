import React, { useMemo } from 'react'
import { CoreTotalSpendPage } from '@prpo/dashboard'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreTotalSpendPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
