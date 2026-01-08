import React, { useMemo, FC } from 'react'
import { CoreEditDisbursementPage } from '@esbfinance/disbursement'
type IProps = {
  id: number;
}
const EditForm: FC<IProps> = props => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditDisbursementPage id={props.id} />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default EditForm
