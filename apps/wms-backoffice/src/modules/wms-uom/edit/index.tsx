import React, { FC, useMemo } from 'react'
import { CoreUomEditPage } from '@wms-backoffice/uom'

type IProps = {
  unitOfMeasureId: string
}

const MainUpate: FC<IProps> = props => {
  const { unitOfMeasureId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreUomEditPage unitOfMeasureId={unitOfMeasureId} />
      </>
    )
  }, [unitOfMeasureId])
  return RenderMain
}

export default MainUpate
