import React, { FC, useMemo } from 'react'
import { CoreInHouseTransferRequestEdit } from '@wms-backoffice/in-house-transfer-request'

type IProps = {
  inHouseTransferReqId: string
}

const MainDetail: FC<IProps> = props => {
  const { inHouseTransferReqId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreInHouseTransferRequestEdit inHouseTransferReqId={inHouseTransferReqId} />
      </>
    )
  }, [inHouseTransferReqId])
  return RenderMain
}

export default MainDetail
