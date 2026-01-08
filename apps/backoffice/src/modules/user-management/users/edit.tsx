import React from 'react'
import { EditUser } from '@backoffice/usermanagement'

type IProps = {
  id: string
}

const MainComponent = (props: IProps) => {
  return <EditUser id={props.id} />
}

export default MainComponent
