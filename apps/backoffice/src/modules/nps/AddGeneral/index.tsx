import React, { useMemo } from 'react'
import { CoreAddGeneralSurveyPage } from '@backoffice/nps'
import { Breadcrumbs, Link } from '@mui/material'
import Typography from '@mui/material/Typography'

const BreadCrumbs = () => (
  <Breadcrumbs separator='›' aria-label='breadcrumb' sx={{ marginBottom: 5 }}>
    <Link underline='hover' color='inherit' href='/en'>
      Home
    </Link>
    <Link underline='hover' color='inherit' href='/en'>
      CMS
    </Link>
    <Link underline='hover' color='inherit' href='/en/nps'>
      Survey
    </Link>
    <Typography color='text.primary'>Add New Survey</Typography>
  </Breadcrumbs>
)

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <BreadCrumbs />
        <CoreAddGeneralSurveyPage />
      </>
    )
  }, [])
  return RenderMain
}

export default MainDetail
