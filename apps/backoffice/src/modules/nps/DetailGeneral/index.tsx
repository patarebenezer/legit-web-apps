import React, { useMemo, FC } from 'react'
import { CoreViewGeneralSurveyPage } from '@backoffice/nps'
import Typography from '@mui/material/Typography'
import { Breadcrumbs, Link } from '@mui/material'
const BreadCrumbs = () => (
  <Breadcrumbs separator='›' aria-label='breadcrumb'>
    <Link underline='hover' color='inherit' href='/en'>
      Home
    </Link>
    <Link underline='hover' color='inherit' href='/en'>
      CMS
    </Link>
    <Link underline='hover' color='inherit' href='/en/nps'>
      Survey
    </Link>
    <Typography color='text.primary'>Loyality Program Survey</Typography>
  </Breadcrumbs>
)

type IProps = {
  surveyId: string
  surveyStatus: string
}

const MainDetail: FC<IProps> = props => {
  const { surveyId, surveyStatus } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <BreadCrumbs />
        <CoreViewGeneralSurveyPage surveyId={surveyId} surveyStatus={surveyStatus} />
      </>
    )
  }, [surveyId, surveyStatus])
  return RenderMain
}

export default MainDetail
