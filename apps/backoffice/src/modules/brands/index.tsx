import React, { useMemo } from 'react'
import { CoreBrandPage } from '@backoffice/brand'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreBrandPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
