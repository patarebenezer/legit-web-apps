import React, { FC, useMemo } from 'react'
import { CoreEditEventPage } from '@backoffice/event'

type IProps = {
  ID: string
}

const MainDetail: FC<IProps> = props => {
  const { ID } = props

  const RenderMain = useMemo(() => {
    return <CoreEditEventPage ID={ID} />
  }, [ID])
  return RenderMain
}

export default MainDetail
