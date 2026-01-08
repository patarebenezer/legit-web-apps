import React, { useMemo } from 'react'
import { CoreSettingsUserWarehouse } from '@prpo/settings'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreSettingsUserWarehouse />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
