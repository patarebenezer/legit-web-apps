import React, { useMemo } from 'react'
import { CoreBrandV2Page } from '@backoffice/brand-v2'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreBrandV2Page />
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
