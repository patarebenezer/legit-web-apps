import React, { useMemo } from 'react'
import { BaseContainer } from '@components/index'
import Image from 'next/image'
import GooglePlayStore from '@assets/images/register/GooglePlay.png'
import AppStore from '@assets/images/register/AppStore.png'
import {
  ExistingMember144En,
  ExistingMember216En,
  ExistingMember216Id,
  ExistingMember288En,
  ExistingMember288Id,
  ExistingMember360En,
  ExistingMember360Id,
  NewMember144Id
} from '@configs/Images'
import { useAppSelector } from '@hooks/useStore'
import { useMount } from '@utils/commons'
import { isEmpty } from 'lodash'
import { useRouter } from 'next/router'
import { useTranslation } from 'next-i18next'
import Link from 'next/link'

export default function MainDashboard() {
  const router = useRouter()
  const { t, i18n } = useTranslation('')
  const { step2 } = useAppSelector(state => state.bootstrap)

  useMount(() => {
    if (isEmpty(step2.phoneNumber)) {
      router.replace('/')
    }
  })

  const RenderHeader = useMemo(() => {
    const child_thankyou = t('complete.download').split('\n')
    const child = t('complete.thankyou_new').split('\n')

    return (
      <div>
        <div className='relative p-4 -mt-6 bg-green-soft rounded-3xl'>
          <div className='container mt-6'>
            <div className='flex-1 mx-[4vw]'>
              <div className='font-Circular  font-semi-normal text-black-dark mb-[9px] text-xl text-center '>
                {child_thankyou[0]}
                <br />
                {child_thankyou[1]}
              </div>
              {/* <div className="font-Circular text-left font-semi-normal text-black-dark mb-[4px] text-sm">
                {t('complete.promo')}
              </div> */}
              {/* <div className="flex flex-row">
                <div className="text-sm text-left font-Circular font-semi-normal text-black-dark">
                  {t('complete.pin')}
                </div>
                <div className="font-Circular text-left font-semi-normal text-black-dark ml-2 mb-[23px] text-3xl">
                  {step4?.pin}
                </div>
              </div> */}
            </div>
            <div className='flex flex-row items-center justify-center max-w-xl mx-auto mt-4'>
              <div className='bg-gray-soft w-[32px] h-[2px]' />
              <div className='mx-2 text-[12px] font-Circular black-light font-semi-normal'>
                {child[0]}
                {child[1]}
              </div>
              <div className='bg-gray-soft w-[64px] h-[2px]' />
            </div>
            <Link href='https://app.member.design/openapp'>
              <a target='_blank' rel='noopener noreferrer' className='link-item'>
                <div className='flex flex-row items-center justify-center max-w-xl mx-auto'>
                  <figure className='mt-4 image'>
                    <picture>
                      <Image className='image' src={GooglePlayStore} alt='google-playstore' />
                    </picture>
                  </figure>
                  <figure className='mt-4 ml-6 image'>
                    <picture>
                      <Image className='image' src={AppStore} alt='apps-store' />
                    </picture>
                  </figure>
                </div>
              </a>
            </Link>
          </div>
        </div>
      </div>
    )
  }, [t])

  const RenderMain = useMemo(() => {
    return (
      <BaseContainer
        noTitle
        seoTitle='partnership success register'
        seoSlug='thankyou'
        seoDesc=''
        seoLang={i18n.language}
      >
        <div>
          <figure className='image'>
            <picture>
              <div className='sm:block md:hidden lg:hidden xl:hidden 2xl:hidden'>
                <Image
                  className='image'
                  src={i18n.language === 'en' ? ExistingMember360En : ExistingMember360Id}
                  alt='registration-sm'
                />
              </div>
              <div className='md:block xl:hidden 2xl:hidden lg:hidden xs:hidden sm:hidden'>
                <Image
                  className='image'
                  src={i18n.language === 'en' ? ExistingMember144En : NewMember144Id}
                  alt='registration-md'
                />
              </div>
              <div className='lg:block xl:hidden 2xl:hidden sm:hidden xs:hidden'>
                <Image
                  className='image'
                  src={i18n.language === 'en' ? ExistingMember216En : ExistingMember216Id}
                  alt='registration-lg'
                />
              </div>
              <div className='xl:block lg:hidden 2xl:hidden xs:hidden sm:hidden'>
                <Image
                  className='image'
                  src={i18n.language === 'en' ? ExistingMember288En : ExistingMember288Id}
                  alt='registration-xl'
                />
              </div>
              <div className='2xl:block xl:hidden md:hidden lg:hidden xs:hidden sm:hidden'>
                <Image
                  className='image'
                  src={i18n.language === 'en' ? ExistingMember360En : ExistingMember360Id}
                  alt='registration-2xl'
                />
              </div>
            </picture>
          </figure>
        </div>
        {/* <div className="flex flex-row items-center justify-center max-w-xl mx-auto mt-4">
            <div className="relative p-4 -mt-6 bg-white">
              <div className="container mt-6">
                <div className="flex-1 justify-center flex bg-gray-light h-[200px] w-[253px]">
                  <div className="mb-10 text-2xl text-center font-Circular font-semi-normal text-black-light">
                    illustration for good job at registration and you are all
                    set
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute right-0 top-4 pr-[16px] pt-[11px]">
              <figure className="image">
                <picture>
                  <Image
                    className="image"
                    src={Close}
                    alt="google-playstore"
                    onClick={() => router.replace('/')}
                  />
                </picture>
              </figure>
            </div>
          </div> */}
        {/* {RenderMainHeader}
          {RenderSubMainHeader} */}
        {RenderHeader}
      </BaseContainer>
    )
  }, [RenderHeader, i18n.language])

  return RenderMain
}
