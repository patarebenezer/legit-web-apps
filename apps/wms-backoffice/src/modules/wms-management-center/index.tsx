import React, { useMemo } from 'react'
import { CoreManagementCenterPage } from '@wms-backoffice/management-center'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreManagementCenterPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
