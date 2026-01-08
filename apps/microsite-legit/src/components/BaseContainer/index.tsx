import React from 'react'
import { BackButton, TextXL } from '@components/index'
import SEO from '@components/Seo'

interface IProps {
  bottomContainer?: React.ReactNode
  children: React.ReactNode
  noTitle?: boolean | false
  onBackPress?: () => void
  title?: string
  headerTitle?: string
  maxWidth?: string
  maxHeight?: string

  seoTitle: string
  seoDesc: string
  seoSlug: string
  seoCoverImage?: string
  seoLang: string
}

export function BaseContainer(props: IProps) {
  const {
    bottomContainer,
    children,
    noTitle,
    onBackPress,
    title,
    headerTitle,
    maxWidth = 'auto',
    maxHeight = 'auto',
    seoTitle,
    seoDesc,
    seoSlug,
    seoCoverImage,
    seoLang
  } = props

  return (
    <>
      <div
        className={'flex flex-col items-center max-w-xl mx-auto'}
        style={{
          // height: isFacebookApp() ? 'calc(100vh)' : 'calc(100vh - 56px)',
          height: 'calc(100vh)',
          backgroundColor: '#fff',
          borderRadius: '16px',
          maxWidth,
          maxHeight
        }}
      >
        <SEO seoTitle={seoTitle} seoDesc={seoDesc} seoSlug={seoSlug} seoCoverImage={seoCoverImage} seoLang={seoLang} />
        {noTitle ? null : (
          <div
            className='flex'
            style={{
              padding: '0px 40px',
              position: 'absolute',
              justifyContent: 'space-between'
            }}
          >
            {onBackPress != null ? (
              <BackButton
                className='self-center xl:left-[-210px] md:left-[-230px] xs:left-[-140px]'
                style={{
                  padding: '16px',
                  position: 'absolute',
                  top: '0px',
                  zIndex: 1
                }}
                onPress={onBackPress}
              />
            ) : null}
            {title ? (
              <TextXL
                className='self-center text-center flex-grow-1'
                style={{
                  fontWeight: 900,
                  color: 'rgba(47, 60, 101, 0.8)',
                  textOverflow: 'ellipsis',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap'
                }}
              >
                {headerTitle ?? title}
              </TextXL>
            ) : onBackPress != null ? (
              <TextXL className='self-center text-center flex-grow-1'>&nbsp;</TextXL>
            ) : null}
          </div>
        )}
        <div className='flex-grow-1' style={{ overflow: 'scroll' }}>
          <div>{children}</div>
        </div>
        {bottomContainer ? <div className='items-center justify-center w-screen'>{bottomContainer}</div> : null}
      </div>
    </>
  )
}

export default BaseContainer
