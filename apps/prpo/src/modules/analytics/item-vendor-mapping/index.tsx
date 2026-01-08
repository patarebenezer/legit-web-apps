import React, { useMemo } from 'react'
import { CoreItemVendorMappingPage } from '@prpo/dashboard'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreItemVendorMappingPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
