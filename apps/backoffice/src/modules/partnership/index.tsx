import React, { useMemo } from 'react'
import { CorePartnershipPage } from '@backoffice/partnership'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CorePartnershipPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
