import React, { useMemo } from 'react'
import { CoreAddMissionPage } from '@backoffice/mission'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddMissionPage />
      </>
    )
  }, [])
  return RenderMain
}

export default MainDetail
