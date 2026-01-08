import React, { useMemo, SyntheticEvent, useState, useEffect } from 'react'
import { CoreNPSPage, CoreGeneralSurveyPage } from '@backoffice/nps'
import Tab from '@mui/material/Tab'
import TabList from '@mui/lab/TabList'
import TabPanel from '@mui/lab/TabPanel'
import TabContext from '@mui/lab/TabContext'
import Typography from '@mui/material/Typography'
import { Breadcrumbs, Link } from '@mui/material'
import { useRouter } from 'next/router'

const BreadCrumbs = () => (
  <Breadcrumbs separator='›' aria-label='breadcrumb' sx={{ marginBottom: 5 }}>
    <Link underline='hover' color='inherit' href='/en'>
      Home
    </Link>
    <Link underline='hover' color='inherit' href='/en'>
      CMS
    </Link>
    <Typography color='text.primary'>Survey</Typography>
  </Breadcrumbs>
)

const MainComponent = () => {
  const [value, setValue] = useState<any>('1')
  const router = useRouter()

  useEffect(() => {
    const { query } = router
    const valueFromQuery = query.value

    if (valueFromQuery) {
      setValue(valueFromQuery)
    }
  }, [router.query])

  const handleChange = (event: SyntheticEvent, newValue: string) => {
    setValue(newValue)
  }

  const RenderMain = useMemo(() => {
    return (
      <>
        <BreadCrumbs />
        <TabContext value={value}>
          <TabList variant='scrollable' onChange={handleChange} aria-label='forced scroll tabs example'>
            <Tab value='1' label='NPS Survey' />
            <Tab value='2' label='General Survey' />
          </TabList>
          <TabPanel value='1'>
            <Typography>
              <CoreNPSPage />
            </Typography>
          </TabPanel>
          <TabPanel value='2'>
            <Typography>
              <CoreGeneralSurveyPage />
            </Typography>
          </TabPanel>
        </TabContext>
      </>
    )
  }, [value])

  return <>{RenderMain}</>
}

export default MainComponent
