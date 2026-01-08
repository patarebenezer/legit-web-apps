import React, { useMemo } from 'react'
import { CoreMenuCategoryPage } from '@backoffice/menucategoryv2'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreMenuCategoryPage />
  }, [])
  return RenderMain
}

export default MainComponent
