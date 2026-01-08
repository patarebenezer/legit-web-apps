import React, { useMemo } from 'react'
import { CoreJobPickListPage } from '@wms-backoffice/jobpicklist'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreJobPickListPage />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
