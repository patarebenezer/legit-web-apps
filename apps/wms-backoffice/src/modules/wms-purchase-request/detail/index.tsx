import React, { FC, useMemo } from 'react'
import { CoreDetailPurchaseRequestPage } from '@wms-backoffice/purchaserequest'

type IProps = {
  purchaseRequestId: string
}

const MainDetail: FC<IProps> = props => {
  const { purchaseRequestId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDetailPurchaseRequestPage purchaseRequestId={purchaseRequestId} />
      </>
    )
  }, [purchaseRequestId])
  return RenderMain
}

export default MainDetail
