import React, { useMemo } from 'react'
import { CoreGripUserRolePage } from '@wms-backoffice/grip-user-role'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreGripUserRolePage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
