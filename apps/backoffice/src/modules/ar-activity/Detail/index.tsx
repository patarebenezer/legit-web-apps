import React, { FC, useMemo } from 'react'
import { CoreEditArActivityPage } from '@backoffice/ar-activity'

type IProps = {
  activityId: string
}

const MainDetail: FC<IProps> = props => {
  const { activityId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditArActivityPage activityId={activityId} />
      </>
    )
  }, [activityId])
  return RenderMain
}

export default MainDetail
