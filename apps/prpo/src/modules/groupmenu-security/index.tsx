import React, { useMemo } from 'react'
import { CoreGroupMenuSecurityPage } from '@prpo/groupmenusecurity'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreGroupMenuSecurityPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
