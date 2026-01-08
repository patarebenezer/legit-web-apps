import React, { useMemo } from 'react'
import { CoreAddVariantCategoryPage } from '@backoffice/variantcategoryv2'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return <CoreAddVariantCategoryPage />
  }, [])
  return <>{RenderMain}</>
}

export default MainDetail
