import React, { useMemo } from 'react'
import { CoreItemPricingPage } from '@wms-backoffice/item-pricing'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreItemPricingPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
