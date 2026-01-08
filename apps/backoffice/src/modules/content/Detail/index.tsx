import React, { FC, useMemo } from 'react'
import { CoreEditContentPage } from '@backoffice/content'

type IProps = {
  contentId: string
  status: string
}

const MainDetail: FC<IProps> = props => {
  const { contentId, status } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditContentPage contentId={contentId} status={status} />
      </>
    )
  }, [contentId, status])
  return RenderMain
}

export default MainDetail
