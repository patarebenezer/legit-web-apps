import React, { useMemo, SyntheticEvent, useState, FC } from 'react'
import { CoreEditVoucherPage, CoreHistoryVoucherPage } from '@backoffice/voucher'
import Tab from '@mui/material/Tab'
import TabList from '@mui/lab/TabList'
import TabPanel from '@mui/lab/TabPanel'
import TabContext from '@mui/lab/TabContext'
import Typography from '@mui/material/Typography'
import { TicketConfirmationOutline, History } from 'mdi-material-ui'

type IProps = {
  voucherID: string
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
            <Tab value='1' label='Voucher' icon={<TicketConfirmationOutline />} iconPosition='start' />
            <Tab
              value='2'
              label='History'
              icon={<History />}
              iconPosition='start'
              disabled={props.status === 'DRAFT' ? true : false}
            />
          </TabList>
          <TabPanel value='1'>
            <Typography>
              <CoreEditVoucherPage voucherID={props.voucherID} />
            </Typography>
          </TabPanel>
          <TabPanel value='2'>
            <Typography>
              <CoreHistoryVoucherPage voucherID={props.voucherID} />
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
