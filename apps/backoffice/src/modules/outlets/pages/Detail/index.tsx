import React, { FC, useMemo, useState } from 'react'
import {
  CoreEditOutletPage,
  CoreEditProductPage,
  CoreEditBussinessHourPage,
  CoreEditPickupSchedulePage,
  CoreEditWhatsappMessage
} from '@backoffice/outlet'
import { Button, Box } from '@mui/material'

type IProps = {
  outletID: number
}

const MainDetail: FC<IProps> = props => {
  const [tabHeader, setTabHeader] = useState(0)

  const RenderTopContent = useMemo(() => {
    return (
      <>
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
          <Button
            variant={
              tabHeader === 1 || tabHeader === 2 || tabHeader === 3 || tabHeader === 4 ? 'outlined' : 'contained'
            }
            color='primary'
            onClick={() => {
              setTabHeader(0)
            }}
          >
            General Info
          </Button>
          <Button
            onClick={() => {
              setTabHeader(1)
            }}
            variant={
              tabHeader === 0 || tabHeader === 2 || tabHeader === 3 || tabHeader === 4 ? 'outlined' : 'contained'
            }
            color='primary'
          >
            Bussiness Hour
          </Button>
          <Button
            color='primary'
            variant={
              tabHeader === 1 || tabHeader === 0 || tabHeader === 3 || tabHeader === 4 ? 'outlined' : 'contained'
            }
            onClick={() => {
              setTabHeader(2)
            }}
          >
            Product
          </Button>
          <Button
            color='primary'
            variant={
              tabHeader === 1 || tabHeader === 0 || tabHeader === 2 || tabHeader === 4 ? 'outlined' : 'contained'
            }
            onClick={() => {
              setTabHeader(3)
            }}
          >
            Pick Up Schedule
          </Button>
          <Button
            color='primary'
            variant={
              tabHeader === 1 || tabHeader === 0 || tabHeader === 2 || tabHeader === 3 ? 'outlined' : 'contained'
            }
            onClick={() => {
              setTabHeader(4)
            }}
          >
            Whatsapp Message
          </Button>
        </Box>
      </>
    )
  }, [tabHeader])

  const RenderMain = useMemo(() => {
    return (
      <>
        {RenderTopContent}
        {tabHeader === 0 ? (
          <CoreEditOutletPage outletID={props.outletID} />
        ) : tabHeader === 1 ? (
          <CoreEditBussinessHourPage outletID={props.outletID} />
        ) : tabHeader === 2 ? (
          <CoreEditProductPage outletID={props.outletID} />
        ) : tabHeader === 3 ? (
          <CoreEditPickupSchedulePage outletID={props.outletID} />
        ) : (
          <CoreEditWhatsappMessage outletID={props.outletID} />
        )}
      </>
    )
  }, [RenderTopContent, tabHeader, props])
  return RenderMain
}

export default MainDetail
