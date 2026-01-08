import React, { FC, useMemo } from 'react'
import { CoreDepartementCategoryManagementAddPage } from '@wms-backoffice/departement-category-management'

type IProps = {
  dynamicRoute: string
}

const MainComponent: FC<IProps> = props => {
  const { dynamicRoute } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDepartementCategoryManagementAddPage dynamicRoute={dynamicRoute} />
      </>
    )
  }, [dynamicRoute])

  return <>{RenderMain}</>
}

export default MainComponent
