import React, { useMemo } from 'react'
import { CoreEditGripUserRolePage } from '@wms-backoffice/grip-user-role'

type IProps = {
  userRoleId: string
}

const MainComponent: React.FC<IProps> = props => {
  const { userRoleId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditGripUserRolePage userRoleId={userRoleId} />
      </>
    )
  }, [userRoleId])

  return <>{RenderMain}</>
}

export default MainComponent
