import React, { FC, useMemo } from 'react'
import { CoreProcessStep2JobResultPage } from '@wms-backoffice/job-result'

type IProps = {
  jobScalingId: string
}

const MainProcess: FC<IProps> = props => {
  const { jobScalingId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreProcessStep2JobResultPage jobScalingId={jobScalingId} />
      </>
    )
  }, [jobScalingId])

  return RenderMain
}

export default MainProcess
