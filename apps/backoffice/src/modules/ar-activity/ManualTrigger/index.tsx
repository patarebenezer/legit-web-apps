import React, { FC, useMemo } from 'react'
import { CoreManualTriggerPage } from '@backoffice/ar-activity'

type IProps = {
  activityId: string
}

const MainDetail: FC<IProps> = props => {
  const { activityId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreManualTriggerPage activityId={activityId} />
      </>
    )
  }, [activityId])
  return RenderMain
}

export default MainDetail
