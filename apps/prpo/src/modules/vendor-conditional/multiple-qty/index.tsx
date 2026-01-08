import React, { useMemo } from 'react'
import { CoreMultipleQuantityPage } from '@prpo/vendorconditional'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreMultipleQuantityPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
