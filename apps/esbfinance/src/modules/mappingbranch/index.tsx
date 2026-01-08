import React, { useMemo } from 'react'
import { CoreMappingBranchPage } from '@esbfinance/mappingbranch'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreMappingBranchPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
