import React, { FC, useMemo } from 'react'
import { CoreDetailMenuTemplatePage } from '@backoffice/menutemplate'

type IProps = {
  id: any
}

const MainDetail: FC<IProps> = props => {
  const { id } = props

  const RenderMain = useMemo(() => {
    return <CoreDetailMenuTemplatePage id={id} />
  }, [id])
  return RenderMain
}

export default MainDetail
