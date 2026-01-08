import React, { FC, useMemo } from 'react'
import { CoreDetailTransferRequestPage } from '@wms-backoffice/transferrequest'

type IProps = {
  transferRequestId: string
}

const MainDetail: FC<IProps> = props => {
  const { transferRequestId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDetailTransferRequestPage transferRequestId={transferRequestId} />
      </>
    )
  }, [transferRequestId])
  return RenderMain
}

export default MainDetail
