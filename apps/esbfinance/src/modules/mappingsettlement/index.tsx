import React, { useMemo } from 'react'
import { CoreBrandPage } from '@esbfinance/mappingsettlement'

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
