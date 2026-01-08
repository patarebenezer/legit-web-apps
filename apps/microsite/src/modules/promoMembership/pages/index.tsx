import React, { useMemo } from 'react'
import { BaseContainer } from '@components/index'
import Image from 'next/image'
import { BannerPromoMembership } from '@configs/Images'
import { useTranslation } from 'next-i18next'

type props = {
  slug?: string
}

export default function MainDashboard({ slug }: props) {
  const { t, i18n } = useTranslation('')

  const RenderHeader = useMemo(() => {
    const child_term = t(
      slug === 'smartfren' ? 'promo-membership-smartfren.term-list' : 'promo-membership-kawan-lama.term-list'
    ).split('\n')
    const child_how = t(
      slug === 'smartfren' ? 'promo-membership-smartfren.how-list' : 'promo-membership-kawan-lama.how-list'
    ).split('\n')
    return (
      <div>
        <div className='relative p-4 mt-4 bg-white rounded-3xl'>
          <div className='container mt-6'>
            <div className='flex flex-col'>
              <div className='font-Circular font-bold text-black-dark mb-[9px] text-md text-left '>
                {t(slug === 'smartfren' ? 'promo-membership-smartfren.term' : 'promo-membership-kawan-lama.term')}
              </div>
              <div className='font-Circular font-semi-bold text-black-dark mb-[9px] text-sm text-left '>
                {child_term[0]}
                <br />
                {child_term[1]}
                <br />
                {child_term[2]}
                <br />
                {child_term[3]}
                <br />
                {child_term[4]}
                <br />
                {child_term[5]}
                <br />
                {child_term[6]}
              </div>
              <div className='font-Circular font-bold text-black-dark mb-[9px] text-md text-left '>
                {t(
                  slug === 'smartfren'
                    ? 'promo-membership-smartfren.how-title'
                    : 'promo-membership-kawan-lama.how-title'
                )}
              </div>
              <div className='font-Circular font-semi-bold text-black-dark mb-[9px] text-sm text-left '>
                {child_how[0]}
                <br />
                {child_how[1]}
                <br />
                {child_how[2]}
                <br />
                {child_how[3]}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }, [t])

  const RenderMain = useMemo(
    () => (
      <BaseContainer
        noTitle
        seoTitle='partnership success register'
        seoSlug='thankyou'
        seoDesc=''
        seoLang={i18n.language}
      >
        <figure className='image'>
          <picture>
            <div>
              <Image className='image' src={BannerPromoMembership} alt='promo-banner' />
            </div>
          </picture>
        </figure>
        {RenderHeader}
      </BaseContainer>
    ),
    [RenderHeader, i18n.language]
  )

  return RenderMain
}
