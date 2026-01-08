import React, { FC, useMemo } from 'react'
import { SitesAddPage } from '@wms-backoffice/sites'

const MainComponent: FC = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <SitesAddPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
