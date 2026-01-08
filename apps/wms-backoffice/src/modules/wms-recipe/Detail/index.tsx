import React, { FC, useMemo } from 'react'
import { CoreRecipeEdit } from '@wms-backoffice/recipe'

type IProps = {
  recipeProductId: string
}

const MainDetail: FC<IProps> = props => {
  const { recipeProductId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreRecipeEdit recipeProductId={recipeProductId} />
      </>
    )
  }, [recipeProductId])
  return RenderMain
}

export default MainDetail
