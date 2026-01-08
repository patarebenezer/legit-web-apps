import React, { useMemo } from 'react'
import { CoreGripUserPage } from '@wms-backoffice/grip-user'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreGripUserPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
