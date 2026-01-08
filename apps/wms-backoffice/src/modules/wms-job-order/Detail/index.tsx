import React, { FC, useMemo } from 'react'
import { CoreDetailJobOrderPage } from '@wms-backoffice/joborder'

type IProps = {
  jobOrderId: string
}

const MainDetail: FC<IProps> = props => {
  const { jobOrderId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDetailJobOrderPage jobOrderId={jobOrderId} />
      </>
    )
  }, [jobOrderId])
  return RenderMain
}

export default MainDetail
