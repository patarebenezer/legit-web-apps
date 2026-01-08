import React, { useMemo } from 'react'
import { CoreMoqItemQtyPage } from '@prpo/vendorconditional'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreMoqItemQtyPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
