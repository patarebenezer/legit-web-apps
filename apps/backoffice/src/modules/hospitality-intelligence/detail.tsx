import React, { FC } from 'react'
import { DetailHI } from '@backoffice/hospitalityintelligence'

type IProps = {
  visitorID: string
  status: string
}

const MainComponent: FC<IProps> = props => {
  return <DetailHI {...props} />
}

export default MainComponent
