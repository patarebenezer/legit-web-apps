import React, { FC, useMemo } from 'react'
import { CoreViewReservationPage } from '@backoffice/reservation'

type IProps = {
  reservationId: string
  customerId: string
}

const MainDetail: FC<IProps> = props => {
  const { reservationId, customerId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreViewReservationPage reservationId={reservationId} customerId={customerId} />
      </>
    )
  }, [customerId, reservationId])
  return RenderMain
}

export default MainDetail
