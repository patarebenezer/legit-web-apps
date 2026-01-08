import React, { useMemo } from 'react'
import Back from '@assets/svgs/back.svg'
import Image from 'next/image'
interface IProps {
  className: string
  style: object
  onPress: () => void
}
export function BackButton(props: IProps) {
  const { className, style, onPress } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <div className={className} style={style} onClick={onPress}>
          <Image src={Back} alt='back' />
        </div>
      </>
    )
  }, [className, onPress, style])

  return renderMain
}

export default BackButton
