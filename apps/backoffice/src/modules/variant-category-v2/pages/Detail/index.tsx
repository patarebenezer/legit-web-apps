import React, { FC, useMemo } from 'react'
import { CoreEditVariantCategoryPage } from '@backoffice/variantcategoryv2'

type IProps = {
  variantCategoryId: number
}

const MainDetail: FC<IProps> = props => {
  const { variantCategoryId } = props

  const RenderMain = useMemo(() => {
    return <CoreEditVariantCategoryPage variantCategoryId={variantCategoryId} />
  }, [variantCategoryId])
  return RenderMain
}

export default MainDetail
