import React, { FC, useMemo } from 'react'
import { CoreProcessJobResultPage } from '@wms-backoffice/job-result'

type IProps = {
  jobScalingId: string
}

const MainProcess: FC<IProps> = props => {
  const { jobScalingId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreProcessJobResultPage jobScalingId={jobScalingId} />
      </>
    )
  }, [jobScalingId])

  return RenderMain
}

export default MainProcess
