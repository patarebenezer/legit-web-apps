import React, { FC, useMemo } from 'react'
import { CoreEditMenuCategoryPage } from '@backoffice/menutemplate'

type IProps = {
  id: any
}

const MainDetail: FC<IProps> = props => {
  const { id } = props

  const RenderMain = useMemo(() => {
    return <CoreEditMenuCategoryPage id={id} />
  }, [id])
  return RenderMain
}

export default MainDetail
