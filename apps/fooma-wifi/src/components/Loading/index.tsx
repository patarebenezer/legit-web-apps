import Lottie from 'react-lottie'
import * as animationData from './loading-fooma.json'

const defaultOptions = {
  loop: true,
  autoplay: true,
  animationData: animationData,
  rendererSettings: {
    preserveAspectRatio: 'xMidYMid slice'
  }
}

type IProps = {
  width?: number
  height?: number
}

const LoadingLottie: React.FC<IProps> = ({ width = 311, height = 176 }) => {
  return (
    <div
      className='fixed inset-0 w-screen h-screen grid place-content-center'
      style={{
        zIndex: 1000,
        backgroundColor: 'rgba(56, 57, 61, 0.5)',
        background: 'rgba(0, 0, 0, 0.3)',
        backdropFilter: 'blur(2px)'
      }}
    >
      <Lottie options={defaultOptions} width={width} height={height} />
    </div>
  )
}

export default LoadingLottie
