import Lottie from 'react-lottie'
import * as animationData from './loading-fooma.json'
import * as COMPONENT from '@components/index'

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

const LoadingLifestyle = ({ width = 64, height = 64 }: IProps) => {
  return (
    <div
      style={{
        position: 'fixed', // Menggunakan 'fixed' agar komponen tetap di tempat saat scroll
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10000000
      }}
    >
      <COMPONENT.BaseContainer className='bg-scaffold-100 flex justify-center items-center'>
        <div className='h-full flex items-center justify-center p-5'>
          <COMPONENT.CardContainer
            className='p-5 w-full flex flex-col items-center text-center space-y-5'
            style={{ background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(32px)' }}
          >
            <Lottie options={defaultOptions} width={width} height={height} />
            <COMPONENT.TextLL variant='white/80' type='bold'>
              Loading
            </COMPONENT.TextLL>
            <COMPONENT.TextM variant='white/50' type='regular'>
              Please do not close or refresh this page
            </COMPONENT.TextM>
          </COMPONENT.CardContainer>
        </div>
      </COMPONENT.BaseContainer>
    </div>
  )
}

export default LoadingLifestyle
