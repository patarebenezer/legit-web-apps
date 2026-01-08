import React, { useMemo, FC } from 'react'
import { CoreEditRafflesPage } from '@backoffice/raffles'

type IProps = {
  rafflesId: string
  status: string
}

const MainDetail: FC<IProps> = props => {
  const { rafflesId, status } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditRafflesPage rafflesId={rafflesId} status={status} />
      </>
    )
  }, [rafflesId, status])
  return RenderMain
}

export default MainDetail
