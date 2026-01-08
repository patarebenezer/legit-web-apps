import React, { FC, useMemo } from 'react'
import { SitesDetailPage } from '@wms-backoffice/sites'

type IProps = {
  sitesId: string
}

const MainEdit: FC<IProps> = props => {
  const { sitesId } = props

  const RenderMain = useMemo(() => {
    return <SitesDetailPage sitesId={sitesId} />
  }, [sitesId])
  return RenderMain
}

export default MainEdit
