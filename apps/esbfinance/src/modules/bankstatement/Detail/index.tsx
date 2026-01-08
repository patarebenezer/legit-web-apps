import React, { FC, useMemo } from 'react'
import * as CoreDetailBankStatement from '@esbfinance/bankstatement'

type IProps = {
  fileName: string
}

const MainComponent: FC<IProps> = props => {
  const { CoreDetailBankStatementPage } = CoreDetailBankStatement
  // console.log('props', props.fileName);

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDetailBankStatementPage fileName={props.fileName} />
      </>
    )
  }, [CoreDetailBankStatementPage, props])
  return RenderMain
}

export default MainComponent
