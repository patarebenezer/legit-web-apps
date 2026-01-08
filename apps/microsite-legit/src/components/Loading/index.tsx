import React, { useState, CSSProperties, useMemo } from 'react'
import ClipLoader from 'react-spinners/ClipLoader'

const override: CSSProperties = {
  display: 'block',
  margin: '0 auto',
  borderColor: 'rgba(117, 174, 169, 1)'
}

interface IProps {
  title: string
  visible: boolean
}
const Loading = (props: IProps) => {
  const { title, visible } = props

  let [loading] = useState(true)
  let [color] = useState('#ffffff')

  const RenderMain = useMemo(() => {
    if (!visible) {
      return null
    }
    return (
      <div
        className='fixed top-0 bottom-0 left-0 right-0 flex items-center justify-center w-screen h-screen '
        style={{
          zIndex: 1000,
          backgroundColor: 'rgba(56, 57, 61, 0.5)',
          background: 'rgba(0, 0, 0, 0.3)',
          backdropFilter: 'blur(2px)'
        }}
      >
        <div className='flex flex-col items-center text-xs font-bold'>
          <ClipLoader color={color} loading={loading} cssOverride={override} size={150} />
          <p className='mt-2'>{title ? title : 'Loading...'}</p>
        </div>
      </div>
    )
  }, [color, loading, title, visible])

  return RenderMain
}

export default Loading
