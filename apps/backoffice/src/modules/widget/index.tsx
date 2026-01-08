import React, { useMemo } from 'react'
import { CoreWidgetPage } from '@backoffice/widget'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreWidgetPage />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
