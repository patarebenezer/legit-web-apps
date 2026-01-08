import React, { useMemo } from 'react'
import { CoreMatrixPage } from '@prpo/masterdata'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreMatrixPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
