import React, { useMemo } from 'react'
import { CoreCustomerListPage } from '@backoffice/customerlist'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreCustomerListPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
