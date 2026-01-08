import React, { FC, useMemo } from 'react'
import { CoreDetailCustomerPage } from '@wms-backoffice/customer'

type IProps = {
  customerId: string
}

const MainDetail: FC<IProps> = props => {
  const { customerId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDetailCustomerPage customerId={customerId} />
      </>
    )
  }, [customerId])
  return RenderMain
}

export default MainDetail
