/* React Imports */
import React from 'react'

/* Third Party Imports */
import { ProcessProductForm, ProcessProductFormWithDropdownExpiredDate } from 'src/components'
import { useReturnInContext } from 'src/hooks'

const ProcessDetailPage: React.FC = () => {
  /* Hooks */
  const { returnInDetail } = useReturnInContext()

  /* Variables */
  const isOriginMaintainExpiredDate = !!returnInDetail?.data.originMasterWarehouse.isMaintainExpiredDate
  const isDestinationMaintainExpiredDate = !!returnInDetail?.data.destinationMasterWarehouse.isMaintainExpiredDate

  if (isOriginMaintainExpiredDate && !isDestinationMaintainExpiredDate) {
    return <ProcessProductFormWithDropdownExpiredDate />
  }

  return <ProcessProductForm />
}

export default ProcessDetailPage
