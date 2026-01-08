import React, { FC, useMemo } from 'react'
import { CoreProcessJobScalingPage } from '@wms-backoffice/job-scaling'

type IProps = {
  jobOrderId: string
}

const MainProcess: FC<IProps> = props => {
  const { jobOrderId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreProcessJobScalingPage jobOrderId={jobOrderId} />
      </>
    )
  }, [jobOrderId])
  return RenderMain
}

export default MainProcess
