import Image from 'next/image'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import { useRouter } from 'next/router'

const ResponseTimeout = () => {
  const router = useRouter()

  return (
    <COMPONENT.BaseContainer className='flex flex-col space-y-5 px-5 py-6'>
      <div className='flex flex-col space-y-12 items-center text-center mt-12 grow'>
        <div className='flex flex-col space-y-4 items-center'>
          <Image alt='payment-cashier' src={SVG.RequestTimeOut} />
          <div className='text-center'>
            <COMPONENT.TextLL variant='white/100' type='medium'>
              Oops! response time out
            </COMPONENT.TextLL>
          </div>
          <div className='space-y-1 text-center'>
            <COMPONENT.TextL variant='white/100' type='regular'>
              Your connection or the server has been slowly response. You can hit try again button or you can call our
              outlet staff
            </COMPONENT.TextL>
          </div>
          <div className='fixed bottom-0 z-50 w-full max-w-md bg-gradient-to-t from-[#060D2C]/100 via-[#060D2C]/100 to-[#060D2C]/0 py-6'>
            <div className='px-5'>
              <COMPONENT.Button iscentered='true' variant='primary' size='base' label='Try Again' />
            </div>
            <div
              className='mt-5 px-5'
              role='button'
              onClick={() => {
                router.back()
              }}
            >
              <COMPONENT.Button iscentered='true' variant='ghost' size='base' label='Back' />
            </div>
          </div>
        </div>
      </div>
    </COMPONENT.BaseContainer>
  )
}

export default ResponseTimeout
