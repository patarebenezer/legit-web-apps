import React, { useMemo } from 'react'
import { CoreMenuCategoryPage } from '@backoffice/menutemplate'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreMenuCategoryPage />
  }, [])
  return RenderMain
}

export default MainComponent
