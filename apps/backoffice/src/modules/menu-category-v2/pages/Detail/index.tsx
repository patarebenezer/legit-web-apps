import React, { FC, useMemo } from 'react'
import { CoreEditMenuCategoryPage } from '@backoffice/menucategoryv2'

type IProps = {
  menuCategoryId: any
}

const MainDetail: FC<IProps> = props => {
  const { menuCategoryId } = props

  const RenderMain = useMemo(() => {
    return <CoreEditMenuCategoryPage menuCategoryId={menuCategoryId} />
  }, [menuCategoryId])
  return RenderMain
}

export default MainDetail
