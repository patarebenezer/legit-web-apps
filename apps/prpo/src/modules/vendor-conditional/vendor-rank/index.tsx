import React, { useMemo } from 'react'
import { CoreVendorRank } from '@prpo/vendorconditional'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreVendorRank />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
