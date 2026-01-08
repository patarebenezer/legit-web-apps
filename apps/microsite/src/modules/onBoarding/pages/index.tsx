import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { AlertToast, BaseContainer, Button, Loading } from '@components/index'
import Image from 'next/image'
import { actions as BootstrapActions } from '@bootstraps/stores'
import {
  LandingSmartfren1080En,
  LandingSmartfren1080En2,
  LandingSmartfren1080En3,
  LandingSmartfren1440En,
  LandingSmartfren1440En2,
  LandingSmartfren1440En3,
  LandingSmartfren1800En,
  LandingSmartfren1800En2,
  LandingSmartfren1800En3,
  LandingSmartfren720En,
  LandingSmartfren720En2,
  LandingSmartfren720En3,
  OnBoarding_1_1080Id,
  OnBoarding_1_1440Id,
  OnBoarding_1_1880Id,
  OnBoarding_1_720Id,
  OnBoarding_2_1080Id,
  OnBoarding_2_1440Id,
  OnBoarding_2_1880Id,
  OnBoarding_2_720Id,
  OnBoarding_3_1080Id,
  OnBoarding_3_1440Id,
  OnBoarding_3_1880Id
} from '@configs/Images'
import { useAppDispatch, useAppSelector } from '@hooks/useStore'
import { actions as AuthActions } from '@modules/onBoarding/stores'
import { useRouter } from 'next/router'
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3'
import { useTranslation } from 'next-i18next'
import { useMount, usePrevious } from '@utils/commons'
import 'react-responsive-carousel/lib/styles/carousel.min.css' // requires a loader
import { Carousel } from 'react-responsive-carousel'

interface IPropsAlert {
  open: boolean
  status: 'success' | 'info' | 'warning' | 'error'
  message: string
}

const MainComponent = () => {
  const [isSubmit, setSubmit] = useState<boolean>(false)
  const dispatch = useAppDispatch()
  const router = useRouter()
  const { executeRecaptcha } = useGoogleReCaptcha()
  const { t, i18n } = useTranslation('')
  const { action } = useAppSelector(state => state.auth)
  const pathName = router.pathname

  const [state, setState] = useState<IPropsAlert>({
    open: false,
    message: '',
    status: 'error'
  })
  const { status, open, message } = state

  const prevAction = usePrevious(action)

  useMount(() => {
    dispatch(BootstrapActions.BootstrapResetStep1())
    dispatch(BootstrapActions.BootstrapResetStep2())
    dispatch(BootstrapActions.BootstrapResetStep3())
    dispatch(BootstrapActions.BootstrapResetStep4())
    dispatch(BootstrapActions.BootstrapSetPartner(pathName.replace('/', '')))
  })

  const onActionChange = useCallback(
    (Action?: string) => {
      const Actions: any | 0 = {
        [AuthActions.AuthOnRequestTokenSucces.type]: () => {
          setSubmit(false)
          router.replace('/verify-number')
        },
        [AuthActions.AuthOnRequestTokenFailed.type]: () => {
          setState(prevState => ({
            ...prevState,
            status: 'error',
            vertical: 'top',
            open: true,
            horizontal: 'center',
            message: 'Please try again'
          }))
          setSubmit(false)
        },
        DEFAULT: () => {}
      }

      return (Actions[Action ?? 0] || Actions.DEFAULT)()
    },
    [router]
  )

  useEffect(() => {
    if (prevAction && prevAction !== action) {
      onActionChange(action)
    }
  }, [action, onActionChange, prevAction])

  const onSubmit = useCallback(async () => {
    if (!executeRecaptcha) {
      console.log('Execute recaptcha not yet available')
      return
    }

    if (!isSubmit) {
      setSubmit(true)
      const captcha = await executeRecaptcha('__EventRequestToken_Legit')
      dispatch(AuthActions.AuthOnRequestToken({ captcha }))
      // router.push('/verify-number');
    }
  }, [dispatch, executeRecaptcha, isSubmit])

  const renderBottomContainer = useMemo(() => {
    return (
      <div className='px-3 py-4 mb-4 text-center'>
        <Button disabled={false} onPress={onSubmit}>
          <div className='text-base font-Circular white-light font-semi-normal'>
            <div className='navbar-brand'>
              <a> {t('onboarding.quick_register')}</a>
            </div>
          </div>
        </Button>

        {/* <div className="flex flex-row items-center justify-center max-w-xl mx-auto mt-4">
          <div className="bg-gray-soft w-[128px] h-[2px]" />
          <div className="mx-6 text-base font-Circular font-black-light font-semi-normal">
            OR
          </div>
          <div className="bg-gray-soft w-[128px] h-[2px]" />
        </div>
        <div className="flex flex-row items-center justify-center max-w-xl mx-auto">
          <figure className="mt-4 image">
            <picture>
              <Image
                className="image"
                src={GooglePlayStore}
                alt="google-playstore"
              />
            </picture>
          </figure>
          <figure className="mt-4 ml-6 image">
            <picture>
              <Image className="image" src={AppStore} alt="apps-store" />
            </picture>
          </figure>
        </div> */}
      </div>
    )
  }, [onSubmit, t])

  const RenderHeader = useMemo(() => {
    // const head = t('onboarding.head_title').split('\n');
    const child = t('onboarding.header_title').split('\n')
    return (
      <div>
        <div className='relative p-4 mb-2 -mt-[150px] bg-white rounded-3xl'>
          <div className='container mt-6'>
            <div className='font-Circular text-left font-bold text-black-dark mb-[26px] text-6xl'>
              {t('onboarding.head_title')}
            </div>
            <div className='flex'>
              <div className='font-Circular text-left font-semi-normal  text-black-dark mb-[26px] text-lg'>
                {child[0]}
                <br />
                {child[1]}
                <br />
                {child[2]}
                <br />
                {child[3]}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }, [t])

  console.log('isSubmit', isSubmit)
  const RenderMain = useMemo(() => {
    return (
      <BaseContainer
        noTitle
        bottomContainer={renderBottomContainer}
        seoTitle='partnership'
        seoSlug='onboarding'
        seoDesc=''
        seoLang={i18n.language}
      >
        {isSubmit ? <Loading title='loading..' visible={true} /> : null}
        <Carousel
          showThumbs={false}
          showStatus={false}
          infiniteLoop
          emulateTouch
          autoPlay
          useKeyboardArrows
          transitionTime={1000}
          renderIndicator={(onClickHandler, isSelected, index, label) => {
            const defStyle = {
              marginLeft: 20,
              color: 'white',
              cursor: 'pointer'
            }
            const style = isSelected ? { ...defStyle, color: 'red' } : { ...defStyle }
            return (
              <span
                style={style}
                onClick={onClickHandler}
                onKeyDown={onClickHandler}
                // value={index}
                key={index}
                role='button'
                tabIndex={0}
                aria-label={`${label} ${index + 1}`}
              ></span>
            )
          }}
        >
          <div>
            <figure className='image'>
              <picture>
                <div className='sm:block md:hidden lg:hidden xl:hidden 2xl:hidden'>
                  <Image
                    className='image'
                    src={i18n.language === 'en' ? LandingSmartfren720En : OnBoarding_1_720Id}
                    alt='ads-banner-sm'
                  />
                </div>
                <div className='md:block xl:hidden 2xl:hidden lg:hidden xs:hidden sm:hidden'>
                  <Image
                    className='image'
                    src={i18n.language === 'en' ? LandingSmartfren720En : OnBoarding_1_720Id}
                    alt='ads-banner-md'
                  />
                </div>
                <div className='lg:block xl:hidden 2xl:hidden sm:hidden xs:hidden'>
                  <Image
                    className='image'
                    src={i18n.language === 'en' ? LandingSmartfren1080En : OnBoarding_1_1080Id}
                    alt='ads-banner-lg'
                  />
                </div>
                <div className='xl:block lg:hidden 2xl:hidden xs:hidden sm:hidden'>
                  <Image
                    className='image'
                    src={i18n.language === 'en' ? LandingSmartfren1440En : OnBoarding_1_1440Id}
                    alt='ads-banner-xl'
                  />
                </div>
                <div className='2xl:block xl:hidden md:hidden lg:hidden xs:hidden sm:hidden'>
                  <Image
                    className='image'
                    src={i18n.language === 'en' ? LandingSmartfren1800En : OnBoarding_1_1880Id}
                    alt='ads-banner-2xl'
                  />
                </div>
              </picture>
            </figure>
          </div>
          <div>
            <figure className='image'>
              <picture>
                <div className='sm:block md:hidden lg:hidden xl:hidden 2xl:hidden'>
                  <Image
                    className='image'
                    src={i18n.language === 'en' ? LandingSmartfren720En2 : OnBoarding_2_720Id}
                    alt='ads-banner-sm'
                  />
                </div>
                <div className='md:block xl:hidden 2xl:hidden lg:hidden xs:hidden sm:hidden'>
                  <Image
                    className='image'
                    src={i18n.language === 'en' ? LandingSmartfren720En2 : OnBoarding_2_720Id}
                    alt='ads-banner-md'
                  />
                </div>
                <div className='lg:block xl:hidden 2xl:hidden sm:hidden xs:hidden'>
                  <Image
                    className='image'
                    src={i18n.language === 'en' ? LandingSmartfren1080En2 : OnBoarding_2_1080Id}
                    alt='ads-banner-lg'
                  />
                </div>
                <div className='xl:block lg:hidden 2xl:hidden xs:hidden sm:hidden'>
                  <Image
                    className='image'
                    src={i18n.language === 'en' ? LandingSmartfren1440En2 : OnBoarding_2_1440Id}
                    alt='ads-banner-xl'
                  />
                </div>
                <div className='2xl:block xl:hidden md:hidden lg:hidden xs:hidden sm:hidden'>
                  <Image
                    className='image'
                    src={i18n.language === 'en' ? LandingSmartfren1800En2 : OnBoarding_2_1880Id}
                    alt='ads-banner-2xl'
                  />
                </div>
              </picture>
            </figure>
          </div>
          <div>
            <figure className='image'>
              <picture>
                <div className='sm:block md:hidden lg:hidden xl:hidden 2xl:hidden'>
                  <Image
                    className='image'
                    src={i18n.language === 'en' ? LandingSmartfren720En3 : OnBoarding_1_720Id}
                    alt='ads-banner-sm'
                  />
                </div>
                <div className='md:block xl:hidden 2xl:hidden lg:hidden xs:hidden sm:hidden'>
                  <Image
                    className='image'
                    src={i18n.language === 'en' ? LandingSmartfren720En3 : OnBoarding_1_720Id}
                    alt='ads-banner-md'
                  />
                </div>
                <div className='lg:block xl:hidden 2xl:hidden sm:hidden xs:hidden'>
                  <Image
                    className='image'
                    src={i18n.language === 'en' ? LandingSmartfren1080En3 : OnBoarding_3_1080Id}
                    alt='ads-banner-lg'
                  />
                </div>
                <div className='xl:block lg:hidden 2xl:hidden xs:hidden sm:hidden'>
                  <Image
                    className='image'
                    src={i18n.language === 'en' ? LandingSmartfren1440En3 : OnBoarding_3_1440Id}
                    alt='ads-banner-xl'
                  />
                </div>
                <div className='2xl:block xl:hidden md:hidden lg:hidden xs:hidden sm:hidden'>
                  <Image
                    className='image'
                    src={i18n.language === 'en' ? LandingSmartfren1800En3 : OnBoarding_3_1880Id}
                    alt='ads-banner-2xl'
                  />
                </div>
              </picture>
            </figure>
          </div>
          {/* <div>
            <figure className="image">
              <picture>
                <div className="sm:block md:hidden lg:hidden xl:hidden 2xl:hidden">
                  <Image
                    className="image"
                    src={
                      i18n.language === 'en'
                        ? LandingSmartfren360En4
                        : OnBoarding_4_360Id
                    }
                    alt="ads-banner-sm"
                  />
                </div>
                <div className="md:block xl:hidden 2xl:hidden lg:hidden xs:hidden sm:hidden">
                  <Image
                    className="image"
                    src={
                      i18n.language === 'en'
                        ? LandingSmartfren720En4
                        : OnBoarding_4_720Id
                    }
                    alt="ads-banner-md"
                  />
                </div>
                <div className="lg:block xl:hidden 2xl:hidden sm:hidden xs:hidden">
                  <Image
                    className="image"
                    src={
                      i18n.language === 'en'
                        ? LandingSmartfren1080En4
                        : OnBoarding_4_1080Id
                    }
                    alt="ads-banner-lg"
                  />
                </div>
                <div className="xl:block lg:hidden 2xl:hidden xs:hidden sm:hidden">
                  <Image
                    className="image"
                    src={
                      i18n.language === 'en'
                        ? LandingSmartfren1440En4
                        : OnBoarding_4_1440Id
                    }
                    alt="ads-banner-xl"
                  />
                </div>
                <div className="2xl:block xl:hidden md:hidden lg:hidden xs:hidden sm:hidden">
                  <Image
                    className="image"
                    src={
                      i18n.language === 'en'
                        ? LandingSmartfren1800En4
                        : OnBoarding_4_1880Id
                    }
                    alt="ads-banner-2xl"
                  />
                </div>
              </picture>
            </figure>
          </div> */}
        </Carousel>
        {RenderHeader}
        <AlertToast
          open={open}
          message={message}
          handleClose={() =>
            setState(prev => ({
              ...prev,
              open: !open
            }))
          }
          status={status}
        />
      </BaseContainer>
    )
  }, [RenderHeader, i18n.language, isSubmit, message, open, renderBottomContainer, status])

  return RenderMain
}

export default MainComponent
