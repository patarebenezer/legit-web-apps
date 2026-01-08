import React from 'react'
import { EditRoles } from '@wms-backoffice/usermanagement'

type IProps = {
  id: string
}

const MainComponent = (props: IProps) => {
  return <EditRoles id={props.id} />
}

export default MainComponent
