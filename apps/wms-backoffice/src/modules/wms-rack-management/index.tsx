import React, { useMemo } from 'react'
import { CoreRackManagementPage } from '@wms-backoffice/rack-management'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreRackManagementPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
