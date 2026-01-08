import React, {FC, useMemo } from 'react'
import { CoreShowDisbursementPage } from '@esbfinance/disbursement'

type IProps = {
    id: number;
  }

const AddForm: FC<IProps> = props => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreShowDisbursementPage id={props.id}/>
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default AddForm
