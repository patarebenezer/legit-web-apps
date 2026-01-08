import React, { useMemo } from 'react'
import { CoreCoinsManagementPage } from '@backoffice/coinsmanagement'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreCoinsManagementPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
