import React, { FC, useMemo } from 'react'
import { CoreInHouseTransferRequestDetail } from '@wms-backoffice/in-house-transfer-request'

type IProps = {
  inHouseTransferReqId: string
}

const MainDetail: FC<IProps> = props => {
  const { inHouseTransferReqId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreInHouseTransferRequestDetail inHouseTransferReqId={inHouseTransferReqId} />
      </>
    )
  }, [inHouseTransferReqId])
  return RenderMain
}

export default MainDetail
