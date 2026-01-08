import React from 'react'
import { EditAccess } from '@backoffice/usermanagement'

type IProps = {
  id: string
}

const MainComponent = (props: IProps) => {
  return <EditAccess id={props.id} />
}

export default MainComponent
