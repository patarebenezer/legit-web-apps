import React, { useMemo } from 'react'
import { CoreItemPage } from '@prpo/masterdata'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreItemPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
