import Image from 'next/image'

import { LandingLogo, FoomaApp, AppStore, GooglePlayStore, WhatsApp, Fooma } from '@/configs/Images'
import Button from '@/components/Button'
import { SOCIAL_LIST, ONE_LINK_FOOMA, WA_CS } from '@/constants'

import Container from '../Container'
import { useLandingPageContext } from '../LandingPageBase'
import styles from './style.module.css'

export default function Footer() {
  const { contactUsRef } = useLandingPageContext()

  const handleSocialClick = (url: string) => {
    if (typeof window !== 'undefined') {
      window.open(url, '_blank')
    }
  }

  const toWhatsApp = () => {
    if (typeof window !== 'undefined') {
      const message = 'Hello, how can I help you?'
      const url = `https://wa.me/${WA_CS}?text=${encodeURIComponent(message)}`
      window.open(url, '_blank')
    }
  }

  return (
    <footer
      className='mt-64'
      style={{
        background:
          'radial-gradient(45.68% 88.95% at 66.38% 44.58%, rgba(255, 10, 68, 0.4) 0%, rgba(255, 10, 68, 0) 100%)'
      }}
    >
      <div className={styles['running-image-container']}>
        <div className={styles['running-image-wrapper']}>
          {Array(10)
            .fill({})
            .map((_, idx: number) => (
              <div key={idx} className={styles['running-image']}>
                <Image src={Fooma} alt='Running Image' width={592} height={168} />
              </div>
            ))}
        </div>
      </div>

      <Container>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 py-24'>
          <div className='flex flex-col justify-center items-center sm:items-start'>
            <Image width={230} height={52} src={LandingLogo} alt='Fooma' />
            <h2 className='font-black text-5xl mt-8 text-center sm:text-start'>Join the Revolution</h2>
            <p className='font-medium text-3xl mt-3 text-center sm:text-start'>of personalised F&B discovery</p>
            <div className='flex sm:space-x-6 mt-8 space-x-1'>
              <Image
                alt='App Store'
                src={AppStore}
                className='w-1/2 sm:w-full cursor-pointer'
                onClick={() => handleSocialClick(ONE_LINK_FOOMA)}
              />
              <Image
                alt='Google Play Store'
                src={GooglePlayStore}
                className='w-1/2 sm:w-full cursor-pointer'
                onClick={() => handleSocialClick(ONE_LINK_FOOMA)}
              />
            </div>
          </div>
          <div className='flex justify-center items-center mt-4 sm:mt-0'>
            <Image src={FoomaApp} alt='Fooma App' />
          </div>
        </div>

        <div
          className='flex flex-col sm:flex-row justify-center items-center sm:space-x-16 space-y-8 sm:space-y-0 pb-24'
          ref={contactUsRef}
        >
          <Button
            onClick={toWhatsApp}
            className='flex space-x-4 justify-center items-center py-2 px-6 border border-white-100 rounded-full'
          >
            <Image src={WhatsApp} alt='Whatsapp' /> <span>Help Center</span>
          </Button>
          <div className='flex space-x-8'>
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
        </div>
      </Container>
    </footer>
  )
}
