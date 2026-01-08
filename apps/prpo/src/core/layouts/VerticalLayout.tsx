// ** React Imports
import { useEffect, useState } from 'react'

// ** MUI Imports
import Fab from '@mui/material/Fab'
import { styled } from '@mui/material/styles'
import Box, { BoxProps } from '@mui/material/Box'

// ** Icons Imports
import ArrowUp from 'mdi-material-ui/ArrowUp'

// ** Theme Config Import
import themeConfig from '@configs/themeConfig'

// ** Type Import
import { LayoutProps } from '@core/layouts/types'

// ** Components
import AppBar from './components/vertical/appBar'
import Customizer from '@core/components/customizer'
import Navigation from './components/vertical/navigation'
import Footer from './components/shared-components/footer'
import ScrollToTop from '@core/components/scroll-to-top'

// ** Styled Component
import DatePickerWrapper from '@core/styles/libs/react-datepicker'
import { Grid } from '@mui/material'
import { Clear } from '@mui/icons-material'
// import { right } from '@popperjs/core'
import Link from 'next/link'

import { CoreAuthActions } from '@prpo/auth'
import { useAppDispatch, useAppSelector } from '@hooks/useStore'
import { useRouter } from 'next/router'

const VerticalLayoutWrapper = styled('div')({
  height: '100%',
  display: 'flex'
})

const MainContentWrapper = styled(Box)<BoxProps>({
  flexGrow: 1,
  minWidth: 0,
  display: 'flex',
  minHeight: '100vh',
  flexDirection: 'column'
})

const ContentWrapper = styled('main')(({ theme }) => ({
  flexGrow: 1,
  width: '100%',
  padding: theme.spacing(6),
  transition: 'padding .25s ease-in-out',
  [theme.breakpoints.down('sm')]: {
    paddingLeft: theme.spacing(4),
    paddingRight: theme.spacing(4)
  }
}))

const VerticalLayout = (props: LayoutProps) => {
  // ** Props
  const { hidden, settings, children, scrollToTop } = props
  const router = useRouter()

  const dispatch = useAppDispatch()
  // ** Vars
  const { skin, navHidden, contentWidth } = settings
  const { navigationSize, disableCustomizer, collapsedNavigationSize } = themeConfig
  const navWidth = navigationSize
  const navigationBorderWidth = skin === 'bordered' ? 1 : 0
  const collapsedNavWidth = collapsedNavigationSize

  // ** States
  const [navHover, setNavHover] = useState<boolean>(false)
  const [navVisible, setNavVisible] = useState<boolean>(false)

  // ** Toggle Functions
  const toggleNavVisibility = () => setNavVisible(!navVisible)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  // const checkUrl2 = dataMultiTab.find((o: any) => o.title === `PR History ${router.query.req}`)

  useEffect(() => {
    let asPath = router.asPath

    if (router.asPath.includes('/rfq/generate/lines/')) {
      asPath = router.locale === 'en' ? '/en'.concat(router.asPath) : '/id'.concat(router.asPath)
    }

    const checkUrl = dataMultiTab.find((o: any) => o.link.replace(/\s/g, '%20') === asPath)
    const checkUrlPrHistory = dataMultiTab.find((o: any) => o.title === `PR History ${router.query.req}`)

    if (checkUrl === undefined) {
      if (checkUrlPrHistory) {
        let tempTab: any = []
        dataMultiTab.map((val: any) =>
          tempTab.push({
            id: val.id,
            title: val.title,
            active: checkUrlPrHistory.title == val.title ? true : false,
            link: val.link,
            payload: val.payload
          })
        )
        dispatch(CoreAuthActions.authSetMultiTab(tempTab))
        router.push(checkUrlPrHistory.link)
      } else {
        let tempTab: any = []
        dataMultiTab.map((val: any) =>
          tempTab.push({
            id: val.id,
            title: val.title,
            active: 'Home' == val.title ? true : false,
            link: val.link,
            payload: val.payload
          })
        )
        dispatch(CoreAuthActions.authSetMultiTab(tempTab))
        router.push('/home')
      }
    } else if (!checkUrl.active) {
      let tempTab: any = []
      dataMultiTab.map((val: any) =>
        tempTab.push({
          id: val.id,
          title: val.title,
          active: checkUrl.title == val.title ? true : false,
          link: val.link,
          payload: val.payload
        })
      )
      dispatch(CoreAuthActions.authSetMultiTab(tempTab))
      router.push(checkUrl.link)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router])

  return (
    <>
      <VerticalLayoutWrapper className='layout-wrapper'>
        {/* Navigation Menu */}
        {navHidden &&
        themeConfig.layout === 'vertical' &&
        !(navHidden && settings.lastLayout === 'horizontal') ? null : (
          <Navigation
            navWidth={navWidth}
            navHover={navHover}
            navVisible={navVisible}
            setNavHover={setNavHover}
            setNavVisible={setNavVisible}
            collapsedNavWidth={collapsedNavWidth}
            toggleNavVisibility={toggleNavVisibility}
            navigationBorderWidth={navigationBorderWidth}
            {...props}
          />
        )}
        <MainContentWrapper className='layout-content-wrapper'>
          {/* AppBar Component */}
          <AppBar toggleNavVisibility={toggleNavVisibility} {...props} />

          {/* Content */}
          <ContentWrapper
            className='layout-page-content'
            sx={{
              ...(contentWidth === 'boxed' && {
                mx: 'auto',
                '@media (min-width:1440px)': { maxWidth: 1440 },
                '@media (min-width:1200px)': { maxWidth: '100%' }
              })
            }}
          >
            <>
              <div className='card-wrap'>
                <div className='card-container'>
                  {dataMultiTab?.map((e: any, idx: number) => (
                    <Grid
                      key={idx}
                      item
                      className='card-item'
                      sx={{
                        borderRight: idx !== dataMultiTab.length - 1 ? '1px solid #e5c6c6' : '',
                        color: e.active ? '#666CFF' : '',
                        fontWeight: e.active ? '550' : '450'
                      }}
                    >
                      <Link passHref href={e.link === undefined ? '/' : `${e.link}`}>
                        <div
                          onClick={() => {
                            const dataPayload: any = document?.getElementById('tempState')
                            let dataTemp: any = JSON.parse(dataPayload?.value)

                            let tempTab: any = []
                            let obj = dataMultiTab.find((o: any) => o?.title === dataTemp.page)

                            dataMultiTab.map((val: any) =>
                              tempTab.push({
                                id: val.id,
                                title: val.title,
                                active: e.title == val.title ? true : false,
                                link: val.link,
                                payload: obj.title == val.title ? dataTemp : val.payload
                              })
                            )
                            dispatch(CoreAuthActions.authSetMultiTab(tempTab))
                          }}
                        >
                          {e?.title?.toUpperCase()}
                        </div>
                      </Link>
                      {e.title !== 'Home' && (
                        <Clear
                          className='card-item-remove'
                          onClick={() => {
                            const rfqNum = router.query.rfq
                            const index = dataMultiTab.findIndex((o: any) => {
                              return o.id === e.id
                            })
                            const indexOfTrue = dataMultiTab.findIndex((o: any) => {
                              return o.active === true
                            })
                            const menuAfterRfqLine = dataMultiTab.find((o: any) => {
                              return o.active === true
                            })

                            if (e.title.includes('RFQ Line -') && (indexOfTrue >= idx + 2 || indexOfTrue < idx)) {
                              dispatch(CoreAuthActions.authRemoveTab(e))
                            } else if (
                              e.title.includes('RFQ Line -') &&
                              rfqNum !== undefined &&
                              (indexOfTrue === idx ||
                                (indexOfTrue - 1 === idx && menuAfterRfqLine.title.includes('RFQ Vendor Selection -')))
                            ) {
                              const indexOfObject = dataMultiTab.find((o: any, idx: number) => {
                                return idx === index - 1
                              })
                              router.push(indexOfObject.link)
                              dispatch(CoreAuthActions.authRemoveTab(e))
                            } else {
                              const indexOfObject = dataMultiTab.find((o: any, idx: number) => {
                                return index !== dataMultiTab.length - 1 ? idx === index + 1 : idx === index - 1
                              })
                              router.push(indexOfObject.link)
                              dispatch(CoreAuthActions.authRemoveTab(e))
                            }
                          }}
                        />
                      )}
                      <div className='card-item-active' style={{ display: e.active ? 'block' : 'none' }}>
                        active
                      </div>
                    </Grid>
                  ))}
                </div>
              </div>
            </>
            {children}
          </ContentWrapper>

          {/* Footer Component */}
          <Footer {...props} />

          {/* Portal for React Datepicker */}
          <DatePickerWrapper sx={{ zIndex: 11 }}>
            <Box id='react-datepicker-portal'></Box>
          </DatePickerWrapper>
        </MainContentWrapper>
      </VerticalLayoutWrapper>

      {/* Customizer */}
      {disableCustomizer || hidden ? null : <Customizer />}

      {/* Scroll to top button */}
      {scrollToTop ? (
        scrollToTop(props)
      ) : (
        <ScrollToTop className='mui-fixed'>
          <Fab color='primary' size='small' aria-label='scroll back to top'>
            <ArrowUp />
          </Fab>
        </ScrollToTop>
      )}
    </>
  )
}

export default VerticalLayout
