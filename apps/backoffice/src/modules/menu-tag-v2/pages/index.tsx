import React, { useMemo } from 'react'
import { CoreMenuTagPage } from '@backoffice/menutagv2'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreMenuTagPage />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
