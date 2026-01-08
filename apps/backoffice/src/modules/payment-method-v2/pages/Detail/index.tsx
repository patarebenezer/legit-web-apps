import React, { FC, useMemo } from 'react'
import { CoreEditPaymentMethodPage } from '@backoffice/paymentmethodv2'

type IProps = {
  paymentMethodId: string
}

const MainDetail: FC<IProps> = props => {
  const { paymentMethodId } = props

  const RenderMain = useMemo(() => {
    return <CoreEditPaymentMethodPage paymentMethodId={paymentMethodId} />
  }, [paymentMethodId])
  return RenderMain
}

export default MainDetail
