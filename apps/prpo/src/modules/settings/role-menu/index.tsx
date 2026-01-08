import React, { useMemo } from 'react'
import { CoreSettingRoleMenu } from '@prpo/settings'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreSettingRoleMenu />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
