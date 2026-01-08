import React, { FC, useMemo, useState } from 'react'
import {
  CoreEditOutletV2Page,
  CoreEditProductPageV2,
  CoreEditBussinessHourPageV2,
  CoreListVariantOutletV2Page
} from '@backoffice/outletv2'
import { Button, Box, Typography, Breadcrumbs } from '@mui/material'
import Link from 'next/link'
import { NavigateNext } from '@mui/icons-material'

type IProps = {
  outletID: number
}

const breadcrumbs = [
  <Link key='1' passHref href='/' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' passHref href='/' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Brand & Outlet</Typography>
  </Link>,
  <Link key='3' passHref href='/v2-outlets' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Outlet - POS Lite</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    View Outlet
  </Typography>
]

const MainDetail: FC<IProps> = props => {
  const [tabHeader, setTabHeader] = useState(0)

  const RenderTopContent = useMemo(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', mb: '1rem', flexWrap: 'wrap' }}>
        <Button variant={tabHeader === 0 ? 'contained' : 'outlined'} onClick={() => setTabHeader(0)}>
          General Info
        </Button>
        <Button variant={tabHeader === 1 ? 'contained' : 'outlined'} onClick={() => setTabHeader(1)}>
          Bussiness Hour
        </Button>
        <Button variant={tabHeader === 2 ? 'contained' : 'outlined'} onClick={() => setTabHeader(2)}>
          Menu
        </Button>
        <Button variant={tabHeader === 3 ? 'contained' : 'outlined'} onClick={() => setTabHeader(3)}>
          Variant
        </Button>
      </Box>
    )
  }, [tabHeader])

  const selectedTab = useMemo(() => {
    switch (tabHeader) {
      case 1:
        return <CoreEditBussinessHourPageV2 outletID={props.outletID} />
      case 2:
        return <CoreEditProductPageV2 outletID={props.outletID} />
      case 3:
        return <CoreListVariantOutletV2Page outletID={props.outletID} />
      default:
        return <CoreEditOutletV2Page outletID={props.outletID} />
    }
  }, [props.outletID, tabHeader])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        {RenderTopContent}
        {selectedTab}
      </>
    )
  }, [RenderTopContent, selectedTab])
  return RenderMain
}

export default MainDetail
