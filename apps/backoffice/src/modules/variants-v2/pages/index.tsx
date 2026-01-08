import React, { useMemo } from 'react'
import { CoreVariantPage } from '@backoffice/variant-v2'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreVariantPage />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
