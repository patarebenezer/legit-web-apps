import React, { FC, useMemo } from 'react'
import { CoreUpdateProductCodePage } from '@wms-backoffice/productcode'

type IProps = {
  masterProductCodeId: string
}

const MainUpate: FC<IProps> = props => {
  const { masterProductCodeId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreUpdateProductCodePage masterProductCodeId={masterProductCodeId} />
      </>
    )
  }, [masterProductCodeId])
  return RenderMain
}

export default MainUpate
