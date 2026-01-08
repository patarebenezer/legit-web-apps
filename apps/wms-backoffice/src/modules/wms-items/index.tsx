import React, { useMemo } from 'react'
import { CoreItemsPage } from '@wms-backoffice/items'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreItemsPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
