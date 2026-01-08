import React, { useMemo } from 'react'
import { CoreMoqMinimumOrder } from '@prpo/vendorconditional'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreMoqMinimumOrder />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
