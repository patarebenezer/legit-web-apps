import React, { FC, useMemo, useState, SyntheticEvent } from 'react'
import { Card } from '@mui/material'
import {
  CoreTransactionCustomerPage,
  CoreProfileCustomerPage,
  CorePreferencesCustomerPage,
  CoreFavoriteCustomerPage,
  CoreDeliveryAddressCustomerPage,
  CoreCoinsHistoryCustomerPage,
  CoreTokenHistoryCustomerPage,
  CoreMenuRecomendationCustomerPage
} from '@backoffice/customerlist'
import { TabList, TabPanel, TabContext } from '@mui/lab'
import { Typography, Tab } from '@mui/material'
import { History, Database, MapMarkerOutline, BookmarkOutline } from 'mdi-material-ui'
import { FavoriteBorder } from '@mui/icons-material'
import FastfoodIcon from '@mui/icons-material/Fastfood'

type IProps = {
  id: string
}

const MainDetail: FC<IProps> = props => {
  const { id } = props
  const [value, setValue] = useState<string>('1')

  const handleChange = (event: SyntheticEvent, newValue: string) => {
    setValue(newValue)
  }
  const RenderTopContent = useMemo(() => {
    return (
      <>
        <CoreProfileCustomerPage id={id} />
        <Card sx={{ mt: '24px' }}>
          <TabContext value={value}>
            <TabList
              variant='scrollable'
              scrollButtons
              aria-label='scrollable prevent tabs example'
              onChange={handleChange}
            >
              <Tab value='1' label='Transaction History' icon={<History />} iconPosition='start' />
              <Tab value='2' label='Coins History' icon={<Database />} iconPosition='start' />
              <Tab value='3' label='Token History' icon={<History />} iconPosition='start' />
              <Tab value='4' label='Delivery Address' icon={<MapMarkerOutline />} iconPosition='start' />
              <Tab value='5' label='Preferences' icon={<BookmarkOutline />} iconPosition='start' />
              <Tab value='6' label='Favorite' icon={<FavoriteBorder />} iconPosition='start' />
              <Tab value='7' label='Menu Recommendation' icon={<FastfoodIcon />} iconPosition='start' />
              {/* <Tab value='6' label='Refferal' icon={<History />} iconPosition='start' /> */}
            </TabList>
            <TabPanel value='1'>
              <Typography>
                <CoreTransactionCustomerPage id={id} />
              </Typography>
            </TabPanel>
            <TabPanel value='2'>
              <Typography>
                <CoreCoinsHistoryCustomerPage id={id} />
              </Typography>
            </TabPanel>
            <TabPanel value='3'>
              <Typography>
                <CoreTokenHistoryCustomerPage id={id} />
              </Typography>
            </TabPanel>
            <TabPanel value='4'>
              <Typography>
                <CoreDeliveryAddressCustomerPage id={id} />
              </Typography>
            </TabPanel>
            <TabPanel value='5'>
              <Typography>
                <CorePreferencesCustomerPage id={id} />
              </Typography>
            </TabPanel>
            <TabPanel value='6'>
              <Typography>
                <CoreFavoriteCustomerPage id={id} />
              </Typography>
            </TabPanel>
            <TabPanel value='7'>
              <Typography>
                <CoreMenuRecomendationCustomerPage id={id} />
              </Typography>
            </TabPanel>
            {/* <TabPanel value='6'>
            <Typography>
              <CoreRefferalCustomerPage id={id} />
            </Typography>
          </TabPanel> */}
          </TabContext>
        </Card>
      </>
    )
  }, [value, id])

  const RenderMain = useMemo(() => {
    return <>{RenderTopContent}</>
  }, [RenderTopContent])
  return RenderMain
}

export default MainDetail
