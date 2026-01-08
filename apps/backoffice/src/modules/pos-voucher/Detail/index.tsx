import React, { useMemo, SyntheticEvent, useState, FC } from 'react'
import { CoreEditPOSVoucherPage, CoreInjectPOSVoucherPage, CoreHistoryPOSVoucherPage } from '@backoffice/pos-voucher'
import Tab from '@mui/material/Tab'
import TabList from '@mui/lab/TabList'
import TabPanel from '@mui/lab/TabPanel'
import TabContext from '@mui/lab/TabContext'
import Typography from '@mui/material/Typography'
import { TicketConfirmationOutline, History } from 'mdi-material-ui'
import { Breadcrumbs, Link } from '@mui/material'

type IProps = {
  id: string
  status: string
}

const BreadCrumbs = () => (
  <Breadcrumbs separator='›' aria-label='breadcrumb'>
    <Link underline='hover' color='inherit' href='/en'>
      Home
    </Link>
    <Link underline='hover' color='inherit' href='/en'>
      Loyalty Program
    </Link>
    <Link underline='hover' color='inherit' href='/en/pos-voucher'>
      POS Voucher
    </Link>
    <Typography color='text.primary'>View POS Voucher</Typography>
  </Breadcrumbs>
)

const MainDetail: FC<IProps> = props => {
  const { id, status } = props
  const [value, setValue] = useState<string>('1')

  const handleChange = (event: SyntheticEvent, newValue: string) => {
    setValue(newValue)
  }

  const RenderMain = useMemo(() => {
    return (
      <>
        <BreadCrumbs />
        <TabContext value={value}>
          <TabList variant='scrollable' onChange={handleChange} aria-label='forced scroll tabs example'>
            <Tab value='1' label='Voucher' icon={<TicketConfirmationOutline />} iconPosition='start' />
            <Tab value='2' label='Inject Voucher' icon={<TicketConfirmationOutline />} iconPosition='start' />
            <Tab
              value='3'
              label='History'
              icon={<History />}
              iconPosition='start'
              disabled={status === 'DRAFT' ? true : false}
            />
          </TabList>
          <TabPanel value='1'>
            <Typography>
              <CoreEditPOSVoucherPage id={id} status={status} />
            </Typography>
          </TabPanel>
          <TabPanel value='2'>
            <Typography>
              <CoreInjectPOSVoucherPage id={id} status={status} />
            </Typography>
          </TabPanel>
          <TabPanel value='3'>
            <Typography>
              <CoreHistoryPOSVoucherPage id={id} status={status} />
            </Typography>
          </TabPanel>
        </TabContext>
      </>
    )
  }, [id, status, value])
  return RenderMain
}

export default MainDetail
