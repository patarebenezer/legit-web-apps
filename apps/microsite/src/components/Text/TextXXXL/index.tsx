import React, { useMemo } from 'react'
import Fonts from '@configs/Fonts'
import IProps from '../type'

const Styles = {
  default: {
    fontFamily: Fonts.fontFamily.regular,
    fontStyle: 'normal',
    fontSize: Fonts.text.xxxl.fontSize,
    lineHeight: '34px'
  }
}

export function TextXXXL(props: IProps) {
  const { className, children, style } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <div className={className} style={{ ...Styles.default, ...style }}>
          {children}
        </div>
      </>
    )
  }, [children, className, style])

  return renderMain
}

export default TextXXXL
