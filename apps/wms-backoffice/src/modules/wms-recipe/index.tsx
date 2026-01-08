import React, { useMemo } from 'react'
import { CoreRecipePage } from '@wms-backoffice/recipe'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreRecipePage />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
