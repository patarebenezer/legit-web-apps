import React, { FC, useMemo } from 'react'
import { CoreUpdateCustomerPage } from '@wms-backoffice/customer'

type IProps = {
  customerId: string
}

const MainUpate: FC<IProps> = props => {
  const { customerId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreUpdateCustomerPage customerId={customerId} />
      </>
    )
  }, [customerId])
  return RenderMain
}

export default MainUpate
