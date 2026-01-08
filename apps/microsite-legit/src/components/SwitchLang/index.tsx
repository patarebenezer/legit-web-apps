import React, { useMemo, useCallback } from 'react'
import { useRouter } from 'next/router'
import classNames from 'classnames'
import { useTranslation } from 'next-i18next'

const MainComponent = () => {
  const router = useRouter()
  const { i18n } = useTranslation('')

  const onToggleLanguageClick = useCallback(
    (newLocale: string) => {
      const { pathname, asPath, query } = router
      router.push({ pathname, query }, asPath, { locale: newLocale })
    },
    [router]
  )
  console.log('i18n.language', i18n.language)
  const RenderMain = useMemo(() => {
    return (
      <>
        <div
          className={classNames('mr-0.5', {
            ' text-black-soft': i18n.language === 'en'
          })}
          onClick={() => onToggleLanguageClick('id')}
        >
          ID
        </div>
        <div className='mr-0.5'>|</div>
        <div
          className={classNames('mr-0.5', {
            ' text-black-soft': i18n.language === 'id'
          })}
          onClick={() => onToggleLanguageClick('en')}
        >
          EN
        </div>
      </>
    )
  }, [i18n.language, onToggleLanguageClick])

  return RenderMain
}

export default MainComponent
