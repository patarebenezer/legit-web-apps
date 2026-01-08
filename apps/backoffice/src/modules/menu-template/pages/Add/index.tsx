import React, { useMemo } from 'react'
import { CoreAddMenuCategoryPage } from '@backoffice/menutemplate'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreAddMenuCategoryPage />
  }, [])
  return RenderMain
}

export default MainComponent
