import React, { FC, useMemo } from 'react'
import { CoreUpdateTransferRequestPage } from '@wms-backoffice/transferrequest'

type IProps = {
  transferRequestId: string
}

const MainEdit: FC<IProps> = props => {
  const { transferRequestId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreUpdateTransferRequestPage transferRequestId={transferRequestId} />
      </>
    )
  }, [transferRequestId])
  return RenderMain
}

export default MainEdit
