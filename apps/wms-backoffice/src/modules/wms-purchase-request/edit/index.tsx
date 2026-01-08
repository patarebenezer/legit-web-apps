import React, { FC, useMemo } from 'react'
import { CoreEditPurchaseRequest } from '@wms-backoffice/purchaserequest'

type IProps = {
  purchaseRequestId: string
}

const MainDetail: FC<IProps> = props => {
  const { purchaseRequestId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditPurchaseRequest purchaseRequestId={purchaseRequestId} />
      </>
    )
  }, [purchaseRequestId])
  return RenderMain
}

export default MainDetail
