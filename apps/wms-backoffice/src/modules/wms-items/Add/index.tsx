import React, { useMemo } from 'react'
import { CoreAddItemsPage } from '@wms-backoffice/items'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddItemsPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
