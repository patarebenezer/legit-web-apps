import React, { useMemo } from 'react'
import { CoreGenerateTemplatePage } from '@esbfinance/generatetemplate'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreGenerateTemplatePage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
