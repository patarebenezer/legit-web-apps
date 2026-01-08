import React, { useMemo } from 'react'
import { CoreCustomerPage } from '@wms-backoffice/customer'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreCustomerPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
