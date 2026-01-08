import React, { FC, useMemo } from 'react'
import { SitesEditPage } from '@wms-backoffice/sites'

type IProps = {
  sitesId: string
}

const MainEdit: FC<IProps> = props => {
  const { sitesId } = props

  const RenderMain = useMemo(() => {
    return <SitesEditPage sitesId={sitesId} />
  }, [sitesId])
  return RenderMain
}

export default MainEdit
