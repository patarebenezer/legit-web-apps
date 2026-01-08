import React, { useMemo } from 'react'
import { SitesPage } from '@wms-backoffice/sites'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <SitesPage />
  }, [])

  return RenderMain
}

export default MainComponent
