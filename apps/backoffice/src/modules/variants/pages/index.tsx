import React, { useMemo } from 'react'
import { CoreVariantPage } from '@backoffice/variant'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreVariantPage />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
