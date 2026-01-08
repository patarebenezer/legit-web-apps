import React, { useMemo } from 'react'
import * as TYPE from './type'
import cx from 'classnames'

const Component: React.FC<TYPE.IProps> = props => {
  const RenderMain = useMemo(() => {
    return <div className={cx('relative w-full max-w-md min-h-screen mx-auto', props.className)}>{props.children}</div>
  }, [props.children, props.className])

  return RenderMain
}

export default Component
