import React, { useMemo } from 'react'
import { CoreBrandPage } from '@esbfinance/bankstatement'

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
