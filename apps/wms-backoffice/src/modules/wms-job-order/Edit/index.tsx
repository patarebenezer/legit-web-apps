import React, { FC, useMemo } from 'react'
import { CoreUpdateJobOrderPage } from '@wms-backoffice/joborder'

type IProps = {
  jobOrderId: string
}

const MainUpdate: FC<IProps> = props => {
  const { jobOrderId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreUpdateJobOrderPage jobOrderId={jobOrderId} />
      </>
    )
  }, [jobOrderId])
  return RenderMain
}

export default MainUpdate
