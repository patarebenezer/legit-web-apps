import React, { FC, useMemo } from 'react'
import { CoreUpdateDepartementCategoryManagementPage } from '@wms-backoffice/departement-category-management'

type IProps = {
  id: string
}

const MainUpdate: FC<IProps> = props => {
  const { id } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreUpdateDepartementCategoryManagementPage id={id} />
      </>
    )
  }, [id])
  return RenderMain
}

export default MainUpdate
