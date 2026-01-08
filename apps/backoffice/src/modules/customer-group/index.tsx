import React, { useMemo } from 'react'
import { CoreCustomerGroupPage } from '@backoffice/customergroup'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreCustomerGroupPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
