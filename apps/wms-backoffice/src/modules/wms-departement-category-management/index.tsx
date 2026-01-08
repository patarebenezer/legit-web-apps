import React, { useMemo } from 'react'
import { CoreDepartementCategoryManagementPage } from '@wms-backoffice/departement-category-management'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDepartementCategoryManagementPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
