import React, { useMemo } from 'react'
import { CoreVendorPage } from '@prpo/masterdata'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreVendorPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
