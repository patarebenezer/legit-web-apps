import React, { useMemo } from 'react'
import { CoreCategoryPage } from '@backoffice/category'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreCategoryPage />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
