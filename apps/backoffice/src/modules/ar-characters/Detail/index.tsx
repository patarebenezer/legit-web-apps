import React, { FC, useMemo } from 'react'
import { CoreEditARCharactersPage } from '@backoffice/ar-characters'

type IProps = {
  arId: string
  status: string
}

const MainDetail: FC<IProps> = props => {
  const { arId, status } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditARCharactersPage arId={arId} status={status} />
      </>
    )
  }, [arId, status])
  return RenderMain
}

export default MainDetail
