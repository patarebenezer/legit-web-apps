import React, { useMemo } from 'react'
import { CoreFocPage } from '@prpo/vendorconditional'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreFocPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
