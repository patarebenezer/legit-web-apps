/* React Imports */
import React, { useState } from 'react'

/* MUI Imports */
import { Typography, Breadcrumbs, Stack } from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import { ProcessFirstPage, ProcessSecondPage } from 'src/components'

interface IProps {
  jobScalingId: string
}

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/job-result' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Production</Typography>
  </Link>,
  <Link key='3' href='/wms/job-result' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Job Result</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Job Result Process
  </Typography>
]

const ProcessJobResult: React.FC<IProps> = props => {
  const { jobScalingId } = props

  /* States */
  const [toggle, setToggle] = useState<boolean>(false)

  /* Functions */
  const handleClickNext = () => {
    setToggle(!toggle)
  }

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      {toggle ? (
        <ProcessSecondPage jobScalingId={jobScalingId} onClickBtn={handleClickNext} />
      ) : (
        <ProcessFirstPage jobScalingId={jobScalingId} onClickBtn={handleClickNext} />
      )}
    </Stack>
  )
}

export default ProcessJobResult
