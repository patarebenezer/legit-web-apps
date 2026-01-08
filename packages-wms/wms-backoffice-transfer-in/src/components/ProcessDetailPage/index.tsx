/* React Imports */
import React from 'react'

/* Third Party Imports */
import { useTransferInContext } from 'src/hooks'
import { ProcessProductForm, ProcessProductFormWithAdjustableExpiredDate } from 'src/components'

const ProcessDetailPage: React.FC = () => {
  /* Hooks */
  const { transferInDetail } = useTransferInContext()

  /* Variables */
  const isOriginMaintainExpiredDate = !!transferInDetail?.data.originMasterWarehouse.isMaintainExpiredDate
  const isDestinationMaintainExpiredDate = !!transferInDetail?.data.destinationMasterWarehouse.isMaintainExpiredDate

  if (!isOriginMaintainExpiredDate && isDestinationMaintainExpiredDate) {
    return <ProcessProductFormWithAdjustableExpiredDate />
  }

  return <ProcessProductForm />
}

export default ProcessDetailPage
