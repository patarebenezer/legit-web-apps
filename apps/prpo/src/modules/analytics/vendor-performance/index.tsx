import React, { useMemo } from 'react'
import { CoreVendorPerformancePage } from '@prpo/dashboard'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreVendorPerformancePage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
