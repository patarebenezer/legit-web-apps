import React, { FC, useMemo } from 'react'
import { CoreDetailMiscOutPage } from '@wms-backoffice/misc-out'

interface IProps {
  miscOutId: string
}

const MainDetail: FC<IProps> = props => {
  const { miscOutId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDetailMiscOutPage miscOutId={miscOutId} />
      </>
    )
  }, [miscOutId])

  return RenderMain
}

export default MainDetail
