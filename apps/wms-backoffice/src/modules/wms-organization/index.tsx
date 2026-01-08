import React, { useMemo } from 'react'
import { CoreOrganizationPage } from '@wms-backoffice/organization'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreOrganizationPage />
  }, [])

  return RenderMain
}

export default MainComponent
