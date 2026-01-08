import React, { useMemo } from 'react'
import { CoreItemGuarantee } from '@prpo/vendorconditional'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreItemGuarantee />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
