import Image from 'next/image'
import * as IMG from '@/configs/images'
import { SOCIAL_LIST, ONE_LINK_FOOMA } from '@/utils/constants'

type Iprops = {
  className?: string
}

function Footer({ className = '' }: Iprops) {
  const handleSocialClick = (url: string) => {
    if (typeof window !== 'undefined') {
      window.open(url, '_blank')
    }
  }

  return (
    <>
      <hr className='my-4 border-1 w-full border-gray-400' />
      <main
        className={`flex flex-col mt-8 mb-10 pb-5 justify-center items-center px-0 sm:px-4  ${className}
`}
      >
        <div className='mt-4 text-center'>
          <p className='text-base text-white-100 font-regular'>SIGN UP FOR FOOMA & GET REWARDS</p>
        </div>
        <div className='flex gap-2 items-center mt-5'>
          <Image
            src={IMG.AppStore}
            alt=''
            onClick={() => handleSocialClick(ONE_LINK_FOOMA)}
            className='object-contain w-[136px] sm:w-[156px]'
          />
          <Image
            src={IMG.GooglePlay}
            alt=''
            onClick={() => handleSocialClick(ONE_LINK_FOOMA)}
            className='object-contain w-[136px] sm:w-[156px]'
          />
        </div>
        <div className='flex justify-between items-center mt-5 gap-8'>
          {SOCIAL_LIST.map((sosmed, idx) => (
            <Image
              key={idx}
              src={sosmed.icon}
              alt={sosmed.title}
              className='cursor-pointer'
              onClick={() => handleSocialClick(sosmed.url)}
            />
          ))}
        </div>
      </main>
    </>
  )
}

export default Footer
