import React, { FC, useMemo } from 'react'
import { CoreEditItemsPage } from '@wms-backoffice/items'

type IProps = {
  itemId: string
}

const MainComponent: FC<IProps> = props => {
  const { itemId } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditItemsPage itemId={itemId} />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
