import React, { useMemo } from 'react'
import { CoreSalesModePage } from '@backoffice/sales-mode-v2'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreSalesModePage />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
