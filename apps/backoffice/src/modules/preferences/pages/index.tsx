import React, { useMemo } from 'react'
import { CorePreferencesPage } from '@backoffice/preferences'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CorePreferencesPage />
  }, [])

  return RenderMain
}

export default MainComponent
