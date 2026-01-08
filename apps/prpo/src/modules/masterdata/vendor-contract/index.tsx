import React, { useMemo } from 'react'
import { CoreVendorContractPage } from '@prpo/masterdata'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreVendorContractPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
