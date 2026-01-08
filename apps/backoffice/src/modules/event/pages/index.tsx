import React, { useMemo } from 'react'
import { CoreEventPage } from '@backoffice/event'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreEventPage />
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
