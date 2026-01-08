import React, { useMemo, SyntheticEvent, useState, FC } from 'react'
import { CoreEditProgramCoinsManagementPage, CoreHistoryCoinsManagementPage } from '@backoffice/coinsmanagement'
import Tab from '@mui/material/Tab'
import TabList from '@mui/lab/TabList'
import TabPanel from '@mui/lab/TabPanel'
import TabContext from '@mui/lab/TabContext'
import Typography from '@mui/material/Typography'
import { Database, History as HistoryIcon } from 'mdi-material-ui'

type IProps = {
  coinID: string
  status: string
}

const MainDetail: FC<IProps> = props => {
  const [value, setValue] = useState<string>('1')

  const handleChange = (event: SyntheticEvent, newValue: string) => {
    setValue(newValue)
  }

  const RenderTopContent = useMemo(() => {
    return (
      <>
        <TabContext value={value}>
          <TabList variant='scrollable' onChange={handleChange} aria-label='forced scroll tabs example'>
            <Tab value='1' label='Program' icon={<Database />} iconPosition='start' />
            <Tab
              value='2'
              label='History'
              icon={<HistoryIcon />}
              iconPosition='start'
              disabled={props.status === 'draft' ? true : false}
            />
          </TabList>
          <TabPanel value='1'>
            <Typography>
              <CoreEditProgramCoinsManagementPage coinID={props.coinID} status={props.status} />
            </Typography>
          </TabPanel>
          <TabPanel value='2'>
            <Typography>
              <CoreHistoryCoinsManagementPage coinID={props.coinID} />
            </Typography>
          </TabPanel>
        </TabContext>
      </>
    )
  }, [props, value])

  const RenderMain = useMemo(() => {
    return <>{RenderTopContent}</>
  }, [RenderTopContent])
  return RenderMain
}

export default MainDetail
