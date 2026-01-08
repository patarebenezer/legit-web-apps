import React, { useMemo } from 'react'
import { CoreEditGripUserPage } from '@wms-backoffice/grip-user'

type IProps = {
  userId: string
}
const MainComponent: React.FC<IProps> = props => {
  const { userId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditGripUserPage userId={userId} />
      </>
    )
  }, [userId])

  return <>{RenderMain}</>
}

export default MainComponent
