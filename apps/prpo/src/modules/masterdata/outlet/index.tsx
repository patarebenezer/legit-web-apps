import React, { useMemo } from 'react'
import { CoreOutletPage } from '@prpo/masterdata'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreOutletPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
