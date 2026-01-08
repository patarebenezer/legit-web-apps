import React, { FC, useMemo } from 'react'
import { CoreRecomendationReservationPage } from '@backoffice/reservation'

type IProps = {
  reservationId: string
  customerId: string
}

const MainDetail: FC<IProps> = props => {
  const { reservationId, customerId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreRecomendationReservationPage reservationId={reservationId} customerId={customerId} />
      </>
    )
  }, [customerId, reservationId])
  return RenderMain
}

export default MainDetail
