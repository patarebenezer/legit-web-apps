import React, { useMemo, SyntheticEvent, useState, FC } from 'react'
import { CoreEditShortVideoPage, CoreHistoryShortVideoPage } from '@backoffice/short-video'
import Tab from '@mui/material/Tab'
import TabList from '@mui/lab/TabList'
import TabPanel from '@mui/lab/TabPanel'
import TabContext from '@mui/lab/TabContext'
import Typography from '@mui/material/Typography'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'

type IProps = {
  storyId: string
  status: string
  position: number
}

const MainDetail: FC<IProps> = props => {
  const { storyId, status, position } = props
  const [value, setValue] = useState<string>('1')
  const handleChange = (event: SyntheticEvent, newValue: string) => {
    setValue(newValue)
  }
  const RenderMain = useMemo(() => {
    return (
      <>
        <TabContext value={value}>
          <Breadcrumbs separator='›' aria-label='breadcrumb'>
            <Link underline='hover' color='inherit' href='/en'>
              Home
            </Link>
            <Link underline='hover' color='inherit' href='/en'>
              CMS
            </Link>
            <Link underline='hover' color='inherit' href='/en/short-video'>
              Short Video
            </Link>
            <Typography color='text.primary'>Short Video Detail</Typography>
          </Breadcrumbs>
          <TabList variant='scrollable' sx={{ mt: 2 }} onChange={handleChange} aria-label='forced scroll tabs example'>
            <Tab value='1' label='Short Video' />
            <Tab value='2' label='Insight' disabled={status === 'DRAFT' ? true : false} />
          </TabList>
          <TabPanel value='1'>
            <Typography>
              <CoreEditShortVideoPage storyId={storyId} status={status} position={position} />
            </Typography>
          </TabPanel>
          <TabPanel value='2'>
            <Typography>
              <CoreHistoryShortVideoPage storyId={storyId} status={status} position={position} />
            </Typography>
          </TabPanel>
        </TabContext>
      </>
    )
  }, [storyId, status, value, position])

  return RenderMain
}

export default MainDetail
