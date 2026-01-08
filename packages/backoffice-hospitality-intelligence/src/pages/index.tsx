import React, { useState } from 'react'
import { useRouter } from 'next/router'

import { Box, Card, Breadcrumbs, Link, Typography, Grid, Tabs, Tab, Divider, Button } from '@mui/material'
import TablePagination from '@mui/material/TablePagination'
import { DeleteOutlineOutlined } from '@mui/icons-material'

import { DiscardPopUp } from 'src/components'

type TVisitor = {
  id: string
  status: string
  capturedTime: Date
  lastVisit: Date
  frequency: number
  name: string
}

const MOCK_DATA: TVisitor[] = [
  {
    id: '1',
    status: 'new',
    capturedTime: new Date(),
    lastVisit: new Date(),
    frequency: 10,
    name: 'Guest 12345'
  },
  {
    id: '2',
    status: 'new',
    capturedTime: new Date(),
    lastVisit: new Date(),
    frequency: 10,
    name: 'Guest 12346'
  },
  {
    id: '3',
    status: 'new',
    capturedTime: new Date(),
    lastVisit: new Date(),
    frequency: 10,
    name: 'Guest 12347'
  },
  {
    id: '4',
    status: 'new',
    capturedTime: new Date(),
    lastVisit: new Date(),
    frequency: 10,
    name: 'Guest 12348'
  }
]

interface TabPanelProps {
  children?: React.ReactNode
  index: number
  value: number
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props

  return (
    <div
      role='tabpanel'
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  )
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`
  }
}

type VisitorProps = TVisitor & {
  onClick: () => void
  onDiscard: (_event: React.MouseEvent<SVGSVGElement, MouseEvent>) => void
}

function VisitorCard(props: VisitorProps) {
  return (
    <Card sx={{ padding: 4, cursor: 'pointer' }} onClick={props.onClick}>
      <div style={{ width: '100%', height: '252px', background: 'grey' }} />
      <Typography variant='body2'>Captured time - {props.capturedTime.toDateString()}</Typography>
      <Divider />
      <Typography>{props.name}</Typography>
      <Box
        sx={{
          borderRadius: '4px',
          border: '1px solid var(--other-divider, rgba(76, 78, 100, 0.12))',
          padding: '4px 12px',
          marginBlock: '8px'
        }}
      >
        <Typography variant='body2'>Last visit: {props.lastVisit.toDateString()}</Typography>
        <Typography variant='body2'>Frequency: {props.frequency}</Typography>
      </Box>
      <Box sx={{ flexGrow: 1 }}>
        <Grid container spacing={2} justifyContent='space-between'>
          <Grid
            item
            xs={4}
            sx={{
              p: 1,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%'
            }}
          >
            <DeleteOutlineOutlined color='error' onClick={props.onDiscard} />
          </Grid>
          <Grid item xs={8}>
            <Button color='primary' fullWidth onClick={() => {}} variant='contained'>
              Edit
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Card>
  )
}

export default function HIPage() {
  const router = useRouter()
  const [tabValue, setTabValue] = useState(0)
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(8)
  const [isDiscardDialogVisible, setIsDiscardDialogVisible] = useState(false)

  const handleChangePage = (event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  const onChangeTab = (_: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue)
  }

  const toVisitorDetail = (visitorID: string, status: string) => {
    router.push(`/hospitality-intelligence/detail/${visitorID}/${status}`)
  }

  const onSubmitDiscard = () => {
    setIsDiscardDialogVisible(prev => !prev)
  }

  const onCancelDiscard = () => {
    setIsDiscardDialogVisible(prev => !prev)
  }

  const openDiscardDialog = (event: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
    event.stopPropagation()
    setIsDiscardDialogVisible(true)
  }

  return (
    <>
      <DiscardPopUp onCancel={onCancelDiscard} isOpen={isDiscardDialogVisible}>
        <Box p={8} textAlign='center' display='flex' flexDirection='column' gap={4} alignItems='center'>
          <DeleteOutlineOutlined color='error' fontSize='large' />
          <Typography variant='h5'>
            Are you sure you want to <br /> discard guest 12345?
          </Typography>
          <Typography variant='body2'>You will not able to restore preferences</Typography>
          <Box display='flex' gap='4px' justifyContent='center'>
            <Button autoFocus onClick={onSubmitDiscard} color='error' variant='contained'>
              YES, DISCARD
            </Button>
            <Button onClick={onCancelDiscard} color='secondary' variant='text'>
              Cancel
            </Button>
          </Box>
        </Box>
      </DiscardPopUp>
      <Breadcrumbs separator='›' aria-label='breadcrumb'>
        <Link underline='hover' color='inherit' href='/en'>
          Home
        </Link>
        <Link underline='hover' color='inherit' href='/en'>
          Customer
        </Link>
        <Typography color='text.primary'>Hospitality Intelligence</Typography>
      </Breadcrumbs>
      <Card sx={{ marginTop: 5, padding: '16px' }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={8}>
            <Typography variant='h6'>Djournal Coffee Gandaria City</Typography>
            <Typography variant='subtitle2'>Guest List</Typography>
          </Grid>
        </Grid>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', marginTop: 4 }}>
          <Tabs value={tabValue} onChange={onChangeTab} aria-label='basic tabs example'>
            <Tab label='Visitor' {...a11yProps(0)} />
            <Tab label='Identified' {...a11yProps(1)} />
            <Tab label='Unidentified' {...a11yProps(2)} />
            <Tab label='Discarded' {...a11yProps(3)} />
          </Tabs>
        </Box>
        <TabPanel value={tabValue} index={0}>
          <Grid container spacing={2}>
            {MOCK_DATA.map(v => (
              <Grid id={v.id} item xs={12} sm={3}>
                <VisitorCard {...v} onClick={() => toVisitorDetail(v.id, v.status)} onDiscard={openDiscardDialog} />
              </Grid>
            ))}
          </Grid>
        </TabPanel>
        <TabPanel value={tabValue} index={1}>
          <Grid container spacing={2}>
            {MOCK_DATA.map(v => (
              <Grid id={v.id} item xs={12} sm={3}>
                <VisitorCard {...v} onClick={() => toVisitorDetail(v.id, v.status)} onDiscard={openDiscardDialog} />
              </Grid>
            ))}
          </Grid>{' '}
        </TabPanel>
        <TabPanel value={tabValue} index={2}>
          <Grid container spacing={2}>
            {MOCK_DATA.map(v => (
              <Grid id={v.id} item xs={12} sm={3}>
                <VisitorCard {...v} onClick={() => toVisitorDetail(v.id, v.status)} onDiscard={openDiscardDialog} />
              </Grid>
            ))}
          </Grid>{' '}
        </TabPanel>
        <TabPanel value={tabValue} index={3}>
          <Grid container spacing={2}>
            {MOCK_DATA.map(v => (
              <Grid id={v.id} item xs={12} sm={3}>
                <VisitorCard {...v} onClick={() => toVisitorDetail(v.id, v.status)} onDiscard={openDiscardDialog} />
              </Grid>
            ))}
          </Grid>{' '}
        </TabPanel>

        <TablePagination
          component='div'
          count={MOCK_DATA.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Card>
    </>
  )
}
