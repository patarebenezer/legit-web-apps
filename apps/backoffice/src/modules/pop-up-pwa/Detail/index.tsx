import React, { useMemo, FC } from 'react'
import { CoreEditPopUpPWAPage } from '@backoffice/pop-up-pwa'

type IProps = {
  id: string
  status: string
}

const MainDetail: FC<IProps> = props => {
  const { id, status } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditPopUpPWAPage id={id} status={status} />
      </>
    )
  }, [id, status])
  return RenderMain
}

export default MainDetail
