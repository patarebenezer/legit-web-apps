import React, { useMemo } from 'react'
import { CoreEditReturnInPage } from '@wms-backoffice/return-in'

type IProps = {
  transferReturnId: string
}

const MainComponent: React.FC<IProps> = props => {
  const { transferReturnId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditReturnInPage transferReturnId={transferReturnId} />
      </>
    )
  }, [transferReturnId])

  return <>{RenderMain}</>
}

export default MainComponent
