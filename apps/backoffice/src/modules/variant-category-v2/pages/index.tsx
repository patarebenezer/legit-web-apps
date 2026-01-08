import React, { useMemo } from 'react'
import { CoreVariantCategoryPage } from '@backoffice/variantcategoryv2'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreVariantCategoryPage />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
