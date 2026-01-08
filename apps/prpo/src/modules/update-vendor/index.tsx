import React, { useMemo } from 'react'
import { CoreUpdateVendorPage } from '@prpo/inboxapproval'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreUpdateVendorPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
