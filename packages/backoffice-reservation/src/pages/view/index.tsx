import React, { FC, useMemo, useState, SyntheticEvent, useCallback, useContext, useEffect, ChangeEvent } from 'react'
import {
  Box,
  Breadcrumbs,
  Card,
  Grid,
  Typography,
  Tab,
  Button,
  IconButton,
  CircularProgress,
  Divider,
  LinearProgress,
  Pagination
} from '@mui/material'
import { useRouter } from 'next/router'
import Link from 'next/link'
import {
  AccessTimeOutlined,
  AccountCircle,
  Add,
  CalendarMonthOutlined,
  ChairAltOutlined,
  Check,
  Edit,
  HourglassEmpty,
  InsertDriveFile,
  LocalDining,
  ModeOutlined,
  NavigateNext,
  NearMe,
  Send,
  Storefront
} from '@mui/icons-material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import { startCase, camelCase, upperCase, isEmpty } from 'lodash'
import moment from 'moment'
import MaterialReactTable from 'material-react-table'
import columnWA from './column'
import { ModalDetail, ModalTimeAvailable, ModalViewImages, ModalVisitPurpose } from 'src/components'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import {
  useGetDetailCustomer,
  useGetDetailCustomerList,
  useGetDetailReservation,
  useGetListTransactionHistory,
  useGetMessage,
  useGetSendMessage,
  useReservationEsb
} from 'src/hooks'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { CoreUtilsNumbro } from '@backoffice/utils'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import ModalTableAvailable from 'src/components/ModalTableAvailable'

interface StatusStyles {
  [key: string]: React.CSSProperties // Add an index signature to describe the object properties
}
const toTitleCase = (str: any) => {
  return startCase(camelCase(str)).replace(/ /g, ' ')
}

interface AuditDataItem {
  createdAt: string | null
  status: string | null
  updateBy: string | null
  changedBy: string | null
  changed: {
    types: string | null
    content: string | null
    contentFrom: string | null
    contentTo: string | null
  }[]
  outletName: string | null
}

interface AuditData {
  data: AuditDataItem[]
  total: number
  pageIndex: number
  numberOfPages: number
}

interface RenderAuditProps {
  auditData: AuditData
}

// dummy data
const groups = Array.from({ length: 28 }, (_, index) => index + 1)
const groupsReservation = Array.from({ length: 28 }, (_, index) => index + 1)
const dataAudit = {
  data: [
    {
      createdAt: '2023-08-08T16:00:00',
      status: 'UPDATE',
      updateBy: 'TC MANAGER',
      changedBy: 'OG PP GR',
      changed: [
        {
          types: 'CHANGED',
          content: 'Gender',
          contentFrom: 'Male',
          contentTo: 'Female'
        }
      ],
      outletName: null
    },
    {
      createdAt: '2023-08-08T16:00:00',
      status: 'UPDATE',
      updateBy: 'TC MANAGER',
      changedBy: 'OG PP GR',
      changed: [
        {
          types: 'CHANGED',
          content: 'Gender',
          contentFrom: 'Unknown',
          contentTo: 'Male'
        },
        {
          types: 'ADDED',
          content: 'tags',
          contentFrom: 'Pizza, Soft Drink',
          contentTo: null
        }
      ],
      outletName: null
    }
  ],
  total: 2,
  pageIndex: 0,
  numberOfPages: 1
}
const dataAuditReservation = {
  data: [
    {
      createdAt: '2023-08-08T16:00:00',
      status: 'UPDATE',
      updateBy: 'TC MANAGER',
      changedBy: 'OG PP GR',
      changed: [
        {
          types: 'CHANGED',
          content: 'Gender',
          contentFrom: 'Male',
          contentTo: 'Female'
        }
      ],
      outletName: 'A/A Jakarta'
    },
    {
      createdAt: '2023-08-08T16:00:00',
      status: 'UPDATE',
      updateBy: 'TC MANAGER',
      changedBy: 'OG PP GR',
      changed: [
        {
          types: 'CHANGED',
          content: 'Gender',
          contentFrom: 'Unknown',
          contentTo: 'Male'
        },
        {
          types: 'ADDED',
          content: 'tags',
          contentFrom: 'Pizza, Soft Drink',
          contentTo: null
        }
      ],
      outletName: 'A/A Jakarta'
    },
    {
      createdAt: '2023-08-08T16:00:00',
      status: 'CREATE',
      updateBy: 'TC MANAGER',
      changedBy: 'OG PP GR',
      changed: [
        {
          types: 'CHANGED',
          content: 'Gender',
          contentFrom: 'Unknown',
          contentTo: 'Male'
        },
        {
          types: 'ADDED',
          content: 'tags',
          contentFrom: 'Pizza, Soft Drink',
          contentTo: null
        }
      ],
      outletName: 'A/A Jakarta'
    }
  ],
  total: 2,
  pageIndex: 0,
  numberOfPages: 1
}

const getStatusStylesReservation: StatusStyles = {
  SENT: {
    borderRadius: '16px',
    border: '1px solid #72E128',
    color: '#72E128',
    padding: '0.25rem',
    minWidth: '9ch',
    textAlign: 'center',
    alignItems: 'center'
  },
  FAILED: {
    borderRadius: '16px',
    border: '1px solid #FF4D49',
    color: '#FF4D49',
    minWidth: '9ch',
    padding: '0.25rem',
    textAlign: 'center',
    alignItems: 'center'
  },
  SENDING: {
    borderRadius: '16px',
    border: '1px solid #FDB528',
    color: '#FDB528',
    minWidth: '9ch',
    padding: '0.25rem',
    textAlign: 'center',
    alignItems: 'center'
  },
  DEFAULT: {
    borderRadius: '16px',
    border: '1px solid rgba(76, 78, 100, 0.22)',
    color: 'rgba(76, 78, 100, 0.87)',
    maxWidth: '9ch',
    padding: '0.25rem',
    textAlign: 'center',
    alignItems: 'center'
  }
}

const toPascalCase = (str: any) => {
  return startCase(camelCase(str)).replace(/ /g, ' ')
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Lifestyle CRM
    </Typography>
  </Link>,
  <Link passHref href='/reservation'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Reservation
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='500'>
    View Reservation
  </Typography>
]

const MainPage: FC<{ reservationId: string; customerId: string }> = props => {
  const { reservationId, customerId } = props
  const { data: detailCustomer } = useGetDetailCustomer({ customerId })
  const { data: detailReservation, refetch: refetchReservation } = useGetDetailReservation({ reservationId })
  const { data: detailMessage, refetch } = useGetMessage({ reservationId, customerId })
  const [typeMessage, setTypeMessage] = useState<string>('')
  const [isFetchingSendMessage, setIsFetchingSendMessage] = useState<boolean>(false)
  const { data: detailSendMessage, isFetching } = useGetSendMessage({
    reservationId,
    customerId,
    messageType: typeMessage
  })
  const { data: dataDetailCustomerList } = useGetDetailCustomerList({
    id: detailCustomer?.data?.data?.userId ? detailCustomer?.data?.data?.userId : null
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const dispatch = useAppDispatch()

  const dataTable = useGetListTransactionHistory({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    id: detailCustomer?.data?.data?.userId ? detailCustomer?.data?.data?.userId : null
  })
  const { data: dataTableTransaction } = dataTable

  const [expand1, setExpand1] = useState<boolean>(true)
  const [expand2, setExpand2] = useState<boolean>(false)
  const [expand3, setExpand3] = useState<boolean>(false)
  const router = useRouter()
  const mutation = useReservationEsb()
  const [value, setValueTab] = useState<string>('1')
  const [dataSelected, setDataSelected] = useState<any>()
  const [dataSelectedDetail, setDataSelectedDetail] = useState<any>()
  const [openModalVisit, setOpenModalVisit] = useState<boolean>(false)
  const [visitPurpose, setVisitPurpose] = useState<string>('')
  const [visitPurposeName, setVisitPurposeName] = useState<string>('')
  const toggleModalVisit = useCallback(() => {
    setOpenModalVisit(!openModalVisit)
  }, [openModalVisit])
  const [openModalTable, setOpenModalTable] = useState<boolean>(false)
  const [tableAvailable, setTableAvailable] = useState<string>('')
  const [tableAvailableName, setTableAvailableName] = useState<string>('')
  const toggleModalTable = useCallback(() => {
    setOpenModalTable(!openModalTable)
  }, [openModalTable])
  const [openModalTime, setOpenModalTime] = useState<boolean>(false)
  const [timeAvailable, setTimeAvailable] = useState<string>('')
  const toggleModalTime = useCallback(() => {
    setOpenModalTime(!openModalTime)
  }, [openModalTime])
  const ability = useContext(AbilityContext)
  const handleChange = (event: SyntheticEvent, newValue: string) => {
    setValueTab(newValue)
  }
  const [valueR, setValueTabR] = useState<string>('1')
  const handleChangeR = (event: SyntheticEvent, newValue: string) => {
    setValueTabR(newValue)
  }
  const [openModalViewImage, setOpenModalViewImage] = useState<boolean>(false)
  const [openModalViewDetail, setOpenModalViewDetail] = useState<boolean>(false)

  const handleChangesPagination = (event: ChangeEvent<unknown>, value: any) => {
    setPagination(prevPagination => ({
      ...prevPagination,
      pageIndex: value - 1 // Subtract 1 since pageIndex starts from 0
    }))
  }

  const toggleModalViewImage = useCallback(() => {
    setOpenModalViewImage(!openModalViewImage)
  }, [openModalViewImage])

  const toggleModalViewDetail = useCallback(() => {
    setOpenModalViewDetail(!openModalViewDetail)
  }, [openModalViewDetail])

  const toggleModalViewDetails = useCallback(
    (data: any) => {
      setDataSelectedDetail(data)
      toggleModalViewDetail()
    },
    [toggleModalViewDetail]
  )

  useEffect(() => {
    if (detailSendMessage?.data?.data) {
      const link = detailSendMessage.data?.data?.link
      if (link) {
        window.open(link, '_blank')
        setIsFetchingSendMessage(false)
        setTypeMessage('')
        refetch()
      }
    } else {
      setIsFetchingSendMessage(false)
    }
  }, [detailSendMessage?.data, isFetching, refetch])

  useEffect(() => {
    if (!isEmpty(detailReservation?.data?.data)) {
      setTimeAvailable(detailReservation?.data?.data?.esbReservationTime)
      setVisitPurpose(detailReservation?.data?.data?.esbVisitPurposeId)
      setVisitPurposeName(detailReservation?.data?.data?.esbVisiPurposeName)
      setTableAvailable(detailReservation?.data?.data?.esbTableId)
      setTableAvailableName(detailReservation?.data?.data?.esbTableName)
    }
  }, [detailReservation?.data?.data])

  useEffect(() => {
    if (detailMessage?.data?.data) {
      if (detailMessage?.data?.data?.[1]?.isResend) {
        setExpand1(false)
        setExpand2(false)
        setExpand3(true)
      } else if (detailMessage?.data?.data?.[0]?.isResend) {
        setExpand1(false)
        setExpand2(true)
        setExpand3(false)
      }
    }
  }, [detailMessage?.data?.data])

  const RenderTier = useCallback((params: any) => {
    const tier = params

    const cellStyles = {
      borderRadius: '16px',
      color: tier !== null ? '#fff' : 'rgba(76, 78, 100, 0.68)',
      maxWidth: tier === 'Black (Shareholder)' ? '17ch' : tier === 'Diamond' ? '9ch' : '7ch',
      padding: '0.25rem 0.75rem',
      fontWeight: '600',
      textAlign: 'center',
      justifyContent: 'center',
      alignItems: 'center',
      display: 'flex',
      backgroundImage:
        tier === 'Silver'
          ? 'linear-gradient(95.71deg, #7D7E81 21.14%, #FFFFFF 200.07%)'
          : tier === 'Diamond'
          ? 'linear-gradient(107deg, rgba(105,87,189,1) 33%, rgba(86,69,156,1) 52%, rgba(67,48,150,1) 100%)'
          : tier === 'Basic'
          ? 'linear-gradient(69.36deg, #239299 23.09%, #47CDA3 91.1%)'
          : tier === 'Gold'
          ? 'linear-gradient(72.44deg, #FF3452 -1.77%, #FFD600 100%)'
          : tier === 'Black (Shareholder)' || tier === 'Black'
          ? 'linear-gradient(82.4deg, #1C1D29 0%, #42455F 110.32%, #18181D 110.32%)'
          : 'none'
    }

    return <Box sx={cellStyles}>{tier === '-' || tier === null ? <span>-</span> : tier}</Box>
  }, [])

  const RenderDetail = useMemo(() => {
    if (!detailCustomer?.data?.data) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    }
    return (
      <>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Typography variant='h6'>{detailCustomer?.data?.data?.customerName ?? '-'}</Typography>
            {RenderTier(detailCustomer?.data?.data?.tierName ?? '-')}
          </Grid>
          {/* <Grid item xs={12} md={4}>
            <Box display='flex' justifyContent='flex-end' gap='3px'>
              <Star />
              <Flag />
              <SmokingRooms />
            </Box>
          </Grid> */}
        </Grid>
        <Card
          sx={{
            marginTop: 5,
            background: '#f5f5f7',
            borderColor: '#e4e4e7',
            borderWidth: '1px'
          }}
        >
          <Box p='20px' display='flex' flexDirection='column' gap='20px'>
            <Grid container spacing={5}>
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>
                  Tablecheck Member Code
                </Typography>
                <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                  {!detailCustomer?.data?.data?.tablecheckMemberCode
                    ? '-'
                    : detailCustomer?.data?.data?.tablecheckMemberCode}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Fooma Member Code</Typography>
                <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                  {!detailCustomer?.data?.data?.foomaMemberCode ? '-' : detailCustomer?.data?.data?.foomaMemberCode}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Phone Number</Typography>
                <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                  {detailCustomer?.data?.data?.phoneNumber ?? '-'}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Email</Typography>
                <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                  {!detailCustomer?.data?.data?.email ? '-' : detailCustomer?.data?.data?.email}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Company</Typography>
                <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                  {!detailCustomer?.data?.data?.company ? '-' : detailCustomer?.data?.data?.company}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Division</Typography>
                <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                  {!detailCustomer?.data?.data?.division ? '-' : detailCustomer?.data?.data?.division}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Title</Typography>
                <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                  {!detailCustomer?.data?.data?.title ? '-' : detailCustomer?.data?.data?.title}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Gender</Typography>
                <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                  {!detailCustomer?.data?.data?.gender ? '-' : toTitleCase(detailCustomer?.data?.data?.gender)}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Coin Balance</Typography>
                <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                  {!dataDetailCustomerList?.data?.data?.coinBalance
                    ? '-'
                    : CoreUtilsNumbro.default.formatCurrency(dataDetailCustomerList?.data?.data?.coinBalance)}
                </Typography>
              </Grid>
            </Grid>
          </Box>
        </Card>
        <Card
          sx={{
            marginTop: 5,
            background: '#f5f5f7',
            borderColor: '#e4e4e7',
            borderWidth: '1px'
          }}
        >
          <Box p='20px' display='flex' flexDirection='column' gap='20px'>
            <Grid container spacing={5}>
              {/* <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Total Visit</Typography>
                <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                  {detailCustomer?.data?.data?.totalVisit ?? '-'}
                </Typography>
              </Grid> */}
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Upcoming Reservation</Typography>
                <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                  {detailCustomer?.data?.data?.upComingReservation ?? '-'}
                </Typography>
              </Grid>
            </Grid>
          </Box>
        </Card>
        <Card
          sx={{
            marginTop: 5,
            background: '#f5f5f7',
            borderColor: '#e4e4e7',
            borderWidth: '1px'
          }}
        >
          <Box p='20px' display='flex' flexDirection='column' gap='20px'>
            <Grid container spacing={5}>
              {/* <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Tag</Typography>
                <Box display='flex' gap='5px' flexWrap='wrap'>
                  {detailCustomer?.data?.data?.tag?.length > 0 && detailCustomer?.data?.data?.tag?.[0] !== ''
                    ? detailCustomer?.data?.data?.tag?.map((item: any) => (
                        <Button sx={{ borderRadius: '21px' }} key={item} variant='outlined' color='secondary'>
                          {toTitleCase(item?.name)}
                        </Button>
                      ))
                    : '-'}
                </Box>
              </Grid> */}
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Dietary Restriction</Typography>
                <Box display='flex' gap='5px' flexWrap='wrap'>
                  {detailCustomer?.data?.data?.dietaries?.length > 0 &&
                  detailCustomer?.data?.data?.dietaries?.[0] !== ''
                    ? detailCustomer?.data?.data?.dietaries?.map((item: any) => (
                        <Button sx={{ borderRadius: '21px' }} key={item} variant='outlined' color='secondary'>
                          {toTitleCase(item)}
                        </Button>
                      ))
                    : '-'}
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Likes</Typography>
                <Box display='flex' gap='5px' flexWrap='wrap'>
                  {detailCustomer?.data?.data?.likes?.length > 0 && detailCustomer?.data?.data?.likes?.[0] !== ''
                    ? detailCustomer?.data?.data?.likes?.map((item: any) => (
                        <Button sx={{ borderRadius: '21px' }} key={item} variant='outlined' color='secondary'>
                          {toTitleCase(item)}
                        </Button>
                      ))
                    : '-'}
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Dislikes</Typography>
                <Box display='flex' gap='5px' flexWrap='wrap'>
                  {detailCustomer?.data?.data?.dislikes?.length > 0 && detailCustomer?.data?.data?.dislikes?.[0] !== ''
                    ? detailCustomer?.data?.data?.dislikes?.map((item: any) => (
                        <Button sx={{ borderRadius: '21px' }} key={item} variant='outlined' color='secondary'>
                          {toTitleCase(item)}
                        </Button>
                      ))
                    : '-'}
                </Box>
              </Grid>
            </Grid>
          </Box>
          {/* <Box display='flex' sx={{ mb: 5 }} justifyContent='center' flexWrap='wrap'>
            <Button variant='outlined' color='primary'>
              Print Cheat Seat
            </Button>
          </Box> */}
        </Card>
      </>
    )
  }, [RenderTier, dataDetailCustomerList?.data?.data?.coinBalance, detailCustomer?.data?.data])

  const RenderDetailTransaction = useMemo(() => {
    if (dataTableTransaction?.total === 0 || !detailCustomer?.data?.data?.userId) {
      return (
        <Box display='flex' flexDirection='column' alignItems='center' justifyContent='center'>
          <InsertDriveFile
            sx={{
              width: '100px',
              height: '100px',
              color: 'rgba(76, 78, 100, 0.54)'
            }}
          />
          <Typography
            sx={{
              mt: 8,
              mb: 12,
              color: 'rgba(76, 78, 100, 0.68)'
            }}
          >
            NO TRANSACTION HISTORY FOUND
          </Typography>
        </Box>
      )
    }
    if (!dataTableTransaction?.data) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    }
    return (
      <>
        {dataTableTransaction?.data.map((transaction: any, index: any) => (
          <>
            <Box
              key={index}
              p='20px'
              display='flex'
              flexDirection='column'
              gap='20px'
              sx={{
                borderColor: 'rgba(76, 78, 100, 0.12)',
                borderWidth: '1px',
                borderStyle: 'solid',
                borderRadius: '10px',
                background: '#f5f5f7',
                color: 'rgba(76, 78, 100, 0.68)',
                padding: '10px',
                mb: 5
              }}
              onClick={() => {
                toggleModalViewDetails(transaction)
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span style={{ color: 'rgba(102, 108, 255, 1)' }}>
                  {!transaction?.orderId ? '-' : transaction?.orderId}
                </span>
                <span style={{ color: 'rgba(76, 78, 100, 0.87)', marginLeft: 4 }}>
                  {'   '}
                  {!transaction?.orderDate ? '-' : moment(transaction?.orderDate).format('YYYY-MM-DD')}
                </span>
                <Box
                  sx={theme => ({
                    backgroundColor:
                      transaction?.status === 'COMPLETED'
                        ? '#e5f8fe'
                        : transaction?.status === 'FINISH_BY_OUTLET'
                        ? '#eefbe5'
                        : transaction?.status === 'WAITING'
                        ? '#f3eada'
                        : transaction?.status === 'SUBMITTED'
                        ? '#eefbe5'
                        : transaction?.status === 'CANCELLED'
                        ? theme.palette.error.main
                        : '#FFF',
                    borderRadius: '16px',
                    color:
                      transaction?.status === 'COMPLETED'
                        ? '#26c4f6'
                        : transaction?.status === 'FINISH_BY_OUTLET'
                        ? '#72e128'
                        : transaction?.status === 'WAITING'
                        ? '#fdb528'
                        : transaction?.status === 'SUBMITTED'
                        ? '#72e128'
                        : '#fff',
                    minWidth: '9ch',
                    p: '0.25rem',
                    textAlign: 'center',
                    alignItems: 'center',
                    marginLeft: '0.5rem' // Adding margin for spacing between the spans and the box
                  })}
                >
                  {transaction?.status ? (
                    transaction?.status === 'FINISH_BY_OUTLET' ? (
                      <span>Finished By Outlet</span>
                    ) : (
                      transaction?.status
                    )
                  ) : (
                    <span>-</span>
                  )}
                </Box>
              </div>

              <Typography
                variant='body1'
                component='div'
                sx={{ display: 'flex', alignItems: 'center', maxWidth: '100%' }}
              >
                <span
                  style={{
                    color: 'rgba(76, 78, 100, 0.87)'
                  }}
                >
                  {`${transaction?.menuName} | ${transaction?.outlet}`}
                </span>
              </Typography>
            </Box>
          </>
        ))}
        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
          <Pagination
            count={dataTableTransaction?.numberOfPages}
            page={dataTableTransaction?.pageIndex + 1}
            onChange={handleChangesPagination}
          />
        </div>
      </>
    )
  }, [
    dataTableTransaction?.data,
    dataTableTransaction?.numberOfPages,
    dataTableTransaction?.pageIndex,
    dataTableTransaction?.total,
    detailCustomer?.data?.data?.userId,
    toggleModalViewDetails
  ])

  const getStatusStyles = useCallback((status: any) => {
    const statusToBorderColor: Record<string, string> = {
      DP_DONE: '#72e128',
      ACCEPTED: '#839ef9',
      DELAY: '#d7e4fd',
      DEPARTED: '#c175b6',
      WAITING_LIST: '#f29865',
      CONFIRMED: '#566bc5',
      TENTATIVE: '#deacad',
      QUICK_DEPARTED: '#d27b76',
      WL_PHONE: '#d2b975',
      ARRIVED: '#a591c8',
      CANCELLED: '#d2d5d5',
      QUICK_TABLE: '#f9f3a2',
      CANCEL_WL: '#a8d9f4',
      SEATED: '#abdde4',
      NO_SHOW: '#6b6b6b',
      NO_ANSWER: 'rgba(156, 110, 58, 1)',
      LEFT_MESSAGE: '#a69379',
      CHECK_PAID: '#6d6d4e',
      DELETED: '#9ea3a4',
      WRONG_NUMBER: '#867760',
      NOSHOW: 'rgba(28, 29, 41, 1)'
    }

    const statusToTextColor: Record<string, string> = {
      DP_DONE: '#72e128',
      ACCEPTED: '#6f8ef8',
      DELAY: '#c8dbfb',
      DEPARTED: '#a22c90',
      WAITING_LIST: '#f08d57',
      CONFIRMED: '#566bc5',
      TENTATIVE: '#deacad',
      QUICK_DEPARTED: '#d27b76',
      WL_PHONE: '#d2b975',
      ARRIVED: '#a591c8',
      CANCELLED: '#d2d5d5',
      QUICK_TABLE: '#878997',
      CANCEL_WL: '#646679',
      SEATED: '#abdde4',
      NO_SHOW: '#6b6b6b',
      NO_ANSWER: 'rgba(156, 110, 58, 1)',
      LEFT_MESSAGE: '#a69379',
      CHECK_PAID: '#6d6d4e',
      DELETED: '#9ea3a4',
      WRONG_NUMBER: '#867760',
      NOSHOW: 'rgba(28, 29, 41, 1)'
    }

    return {
      borderRadius: '16px',
      border: `1px solid ${statusToBorderColor[status] || '#FDB528'}`,
      color: statusToTextColor[status] || '#fdb528',
      maxWidth: '17ch',
      p: '0.25rem',
      textAlign: 'center',
      alignItems: 'center'
    }
  }, [])

  const RenderDetailReservation = useMemo(() => {
    return (
      <>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={6}>
            <Card
              sx={{
                marginTop: 5,
                background: '#f5f5f7',
                borderColor: '#e4e4e7',
                borderWidth: '1px'
              }}
            >
              <Box p='20px' display='flex' flexDirection='column' gap='20px'>
                <Grid container spacing={0} alignItems='center' rowGap={2}>
                  <Grid item xs={12} sm={2}>
                    <LocalDining sx={{ fontSize: '20px' }} />
                  </Grid>
                  <Grid item xs={12} sm={10}>
                    {visitPurposeName ? (
                      <Typography
                        sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)', fontSize: '14px', display: 'flex' }}
                      >
                        {!visitPurposeName ? '-' : visitPurposeName}
                        <Edit
                          sx={{
                            fontSize: '20px',
                            ml: 3,
                            cursor: 'pointer'
                          }}
                          onClick={toggleModalVisit}
                        />
                      </Typography>
                    ) : (
                      <Typography
                        onClick={toggleModalVisit}
                        sx={{
                          borderRadius: '16px',
                          border: `1px solid rgb(111,142,248)`,
                          color: '#6f8ef8',
                          maxWidth: '22ch',
                          p: '0.25rem',
                          cursor: 'pointer',
                          textAlign: 'center',
                          alignItems: 'center',
                          marginButtom: 2
                        }}
                      >
                        Choose Visit Purpose
                      </Typography>
                    )}
                  </Grid>
                  <Grid item xs={12} sm={2}>
                    <CalendarMonthOutlined sx={{ fontSize: '20px' }} />
                  </Grid>
                  <Grid item xs={12} sm={10}>
                    <Typography
                      sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)', fontSize: '14px', display: 'flex' }}
                    >
                      {!detailReservation?.data?.data?.reservationDate
                        ? '-'
                        : moment(detailReservation?.data?.data?.reservationDate).format('ddd DD MMM YYYY')}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={2}>
                    <AccessTimeOutlined sx={{ fontSize: '20px' }} />
                  </Grid>
                  <Grid item xs={12} sm={10}>
                    {timeAvailable ? (
                      <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)', fontSize: '14px' }}>
                        {!timeAvailable ? '-' : timeAvailable}
                        <Edit sx={{ fontSize: '20px', ml: 3, cursor: 'pointer' }} onClick={toggleModalTime} />
                      </Typography>
                    ) : (
                      <Typography
                        sx={{
                          borderRadius: '16px',
                          border: `1px solid rgb(111,142,248)`,
                          color: '#6f8ef8',
                          maxWidth: '17ch',
                          p: '0.25rem',
                          cursor: 'pointer',
                          textAlign: 'center',
                          alignItems: 'center'
                        }}
                        onClick={toggleModalTime}
                      >
                        Choose Time
                      </Typography>
                    )}
                  </Grid>
                  <Grid item xs={12} sm={2}>
                    <ChairAltOutlined sx={{ fontSize: '20px' }} />
                  </Grid>
                  <Grid item xs={12} sm={10}>
                    {tableAvailableName ? (
                      <Typography
                        sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)', fontSize: '14px', display: 'flex' }}
                      >
                        {!tableAvailableName ? '-' : tableAvailableName}
                        <Edit
                          sx={{
                            fontSize: '20px',
                            ml: 3,
                            cursor: 'pointer'
                          }}
                          onClick={toggleModalTable}
                        />
                      </Typography>
                    ) : (
                      <Typography
                        sx={{
                          borderRadius: '16px',
                          border: `1px solid rgb(111,142,248)`,
                          color: '#6f8ef8',
                          maxWidth: '17ch',
                          p: '0.25rem',
                          cursor: 'pointer',
                          textAlign: 'center',
                          alignItems: 'center'
                        }}
                        onClick={toggleModalTable}
                      >
                        Choose Table
                      </Typography>
                    )}
                  </Grid>
                  <Grid item xs={12} sm={2}>
                    <HourglassEmpty sx={{ fontSize: '20px' }} />
                  </Grid>
                  <Grid item xs={12} sm={10}>
                    <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)', fontSize: '14px' }}>
                      {!detailReservation?.data?.data?.durationText
                        ? '-'
                        : detailReservation?.data?.data?.durationText + ' (Auto)'}
                    </Typography>
                  </Grid>
                </Grid>
              </Box>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <Card
              sx={{
                marginTop: 5,
                background: '#f5f5f7',
                borderColor: '#e4e4e7',
                borderWidth: '1px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
              }}
            >
              <Box p='0px' display='flex' justifyContent='center' flexDirection='column'>
                <Box p='0px' display='flex' marginTop='15px' flexDirection='column' gap='0px'>
                  <Grid container spacing={0}>
                    <Grid item xs={12} md={6} justifyContent='left'>
                      <Typography
                        sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)', fontSize: '13px', textAlign: 'left' }}
                      >
                        Reservation ID
                      </Typography>
                    </Grid>
                    <Grid item xs={12} md={6} justifyContent='right'>
                      <Typography
                        sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)', fontSize: '14px', textAlign: 'right' }}
                      >
                        {!detailReservation?.data?.data?.reff ? '-' : detailReservation?.data?.data?.reff}
                      </Typography>
                    </Grid>
                  </Grid>
                </Box>
                <Divider sx={{ marginTop: '6px', marginBottom: '2px' }} />
                <Box p='20px' display='flex' justifyContent='center' flexDirection='column'>
                  <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>Reservation Status</Typography>
                  <Typography
                    sx={{
                      fontWeight: 600,
                      ...getStatusStyles(upperCase(detailReservation?.data?.data?.status))
                    }}
                  >
                    {toPascalCase(detailReservation?.data?.data?.status)}
                  </Typography>
                </Box>
              </Box>
            </Card>
          </Grid>
        </Grid>
        <Grid container marginTop={2} spacing={2}>
          <Grid item xs={12} sm={4} md={4}>
            {detailMessage?.data?.data?.[0]?.isResend ? (
              <Button
                sx={{
                  background: 'rgba(114, 225, 40, 0.08)',
                  color: '#72E128',
                  width: '100%',
                  height: '100%',
                  fontSize: '14px', // Default font size
                  '@media (max-width: 1024px) and (max-height: 768px)': {
                    fontSize: '10px' // Adjusted font size for 1024x768
                  },
                  '&:disabled': {
                    color: '#72E128', // Set font color even when disabled
                    opacity: 0.6, // Optionally reduce opacity for disabled state
                    cursor: 'not-allowed' // Optionally change cursor on disabled state
                  }
                }}
                disabled={
                  detailMessage?.data?.data?.[0]?.isDisabled ||
                  !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                }
              >
                Confirmation Sent
                <Check
                  sx={{
                    fontSize: '24px',
                    color: '#72E128',
                    marginLeft: '8px'
                  }}
                />
              </Button>
            ) : (
              <Button
                sx={{
                  width: '100%',
                  height: '100%',
                  fontSize: '14px', // Default font size
                  '@media (max-width: 1024px) and (max-height: 768px)': {
                    fontSize: '10px' // Adjusted font size for 1024x768
                  }
                }}
                color='primary'
                variant='contained'
                disabled={
                  detailMessage?.data?.data?.[0]?.isDisabled ||
                  !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                }
                onClick={() => {
                  if (
                    (!isFetchingSendMessage && !detailMessage?.data?.data?.[0]?.isDisabled) ||
                    ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  ) {
                    setTypeMessage(detailMessage?.data?.data?.[0]?.messageType)
                    setIsFetchingSendMessage(true)
                    setExpand1(false)
                    setExpand2(true)
                    setExpand3(false)
                  }
                }}
              >
                Send confirmation
                {isFetchingSendMessage && <CircularProgress size={20} sx={{ color: '#FFF', ml: 3 }} />}
              </Button>
            )}
          </Grid>
          <Grid item xs={12} sm={4} md={4}>
            {detailMessage?.data?.data?.[1]?.isResend ? (
              <Button
                sx={{
                  background: 'rgba(114, 225, 40, 0.08)',
                  color: '#72E128',
                  width: '100%',
                  height: '100%',
                  fontSize: '14px', // Default font size
                  '@media (max-width: 1024px) and (max-height: 768px)': {
                    fontSize: '10px' // Adjusted font size for 1024x768
                  },
                  '&:disabled': {
                    color: '#72E128', // Set font color even when disabled
                    opacity: 0.6, // Optionally reduce opacity for disabled state
                    cursor: 'not-allowed' // Optionally change cursor on disabled state
                  }
                }}
              >
                Reminder Sent
                <Check
                  sx={{
                    fontSize: '24px',
                    color: '#72E128',
                    marginLeft: '8px'
                  }}
                />
              </Button>
            ) : (
              <Button
                sx={{
                  width: '100%',
                  height: '100%',
                  fontSize: '14px', // Default font size
                  '@media (max-width: 1024px) and (max-height: 768px)': {
                    fontSize: '10px' // Adjusted font size for 1024x768
                  }
                }}
                color='primary'
                variant='contained'
                onClick={() => {
                  if (
                    (!isFetchingSendMessage && !detailMessage?.data?.data?.[1]?.isDisabled) ||
                    ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  ) {
                    setTypeMessage(detailMessage?.data?.data?.[1]?.messageType)
                    setIsFetchingSendMessage(true)
                    setExpand1(false)
                    setExpand2(false)
                    setExpand3(true)
                  }
                }}
                disabled={
                  // !detailMessage?.data?.data?.[0]?.isResend ||
                  detailMessage?.data?.data?.[1]?.isDisabled ||
                  !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                }
              >
                Send reminder
                {isFetchingSendMessage && <CircularProgress size={20} sx={{ color: '#FFF', ml: 3 }} />}
              </Button>
            )}
          </Grid>
          <Grid item xs={12} sm={4} md={4}>
            {detailMessage?.data?.data?.[2]?.isResend ? (
              <Button
                sx={{
                  background: 'rgba(114, 225, 40, 0.08)',
                  color: '#72E128',
                  width: '100%',
                  height: '100%',
                  fontSize: '14px', // Default font size
                  '@media (max-width: 1024px) and (max-height: 768px)': {
                    fontSize: '10px' // Adjusted font size for 1024x768
                  },
                  '&:disabled': {
                    color: '#72E128', // Set font color even when disabled
                    opacity: 0.6, // Optionally reduce opacity for disabled state
                    cursor: 'not-allowed' // Optionally change cursor on disabled state
                  }
                }}
              >
                Thankyou message Sent
                <Check
                  sx={{
                    fontSize: '24px',
                    color: '#72E128',
                    marginLeft: '8px'
                  }}
                />
              </Button>
            ) : (
              <Button
                sx={{
                  width: '100%',
                  height: '100%',
                  fontSize: '14px', // Default font size
                  '@media (max-width: 1024px) and (max-height: 768px)': {
                    fontSize: '10px' // Adjusted font size for 1024x768
                  }
                }}
                color='primary'
                disabled={
                  // !detailMessage?.data?.data?.[1]?.isResend ||
                  detailMessage?.data?.data?.[1]?.isDisabled ||
                  !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                }
                variant='contained'
                onClick={() => {
                  if (
                    (!isFetchingSendMessage && !detailMessage?.data?.data?.[2]?.isDisabled) ||
                    ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  ) {
                    setTypeMessage(detailMessage?.data?.data?.[2]?.messageType)
                    setIsFetchingSendMessage(true)
                  }
                }}
              >
                send Thank you Message
                {isFetchingSendMessage && <CircularProgress size={20} sx={{ color: '#FFF', ml: 3 }} />}
              </Button>
            )}
          </Grid>
        </Grid>
        <Card
          sx={{
            marginTop: 5,
            background: '#f5f5f7',
            borderColor: '#e4e4e7',
            borderWidth: '1px'
          }}
        >
          <Box p='20px' display='flex' flexDirection='column' gap='20px'>
            <Grid container spacing={5}>
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Brand</Typography>
                <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                  {!detailReservation?.data?.data?.brandName ? '-' : detailReservation?.data?.data?.brandName}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Outlet</Typography>
                <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                  {!detailReservation?.data?.data?.outletName ? '-' : detailReservation?.data?.data?.outletName}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Number of Pax</Typography>
                <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                  {!detailReservation?.data?.data?.noPax ? '-' : detailReservation?.data?.data?.noPax}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Table</Typography>
                <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                  {!detailReservation?.data?.data?.table ? '-' : toPascalCase(detailReservation?.data?.data?.table)}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Party Name</Typography>
                <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                  {!detailReservation?.data?.data?.partyName ? '-' : detailReservation?.data?.data?.partyName}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                {/* <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Tag</Typography>
                <Box display='flex' gap='5px' flexWrap='wrap'>
                  {detailReservation?.data?.data?.tags?.length > 0
                    ? detailReservation?.data?.data?.tags?.map((item: any) => (
                        <Button sx={{ borderRadius: '21px' }} key={item} variant='outlined' color='secondary'>
                          {toTitleCase(item?.name)}
                        </Button>
                      ))
                    : '-'}
                </Box> */}
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Reservation Memo 1</Typography>
                <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                  {!detailReservation?.data?.data?.memo1 ? '-' : detailReservation?.data?.data?.memo1}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}></Grid>
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Reservation Memo 2</Typography>
                <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                  {!detailReservation?.data?.data?.memo2 ? '-' : detailReservation?.data?.data?.memo2}
                </Typography>
              </Grid>
              {/* <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Custom Request</Typography>
                <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                  {!detailReservation?.data?.data?.customRequest ? '-' : detailReservation?.data?.data?.customRequest}
                </Typography>
              </Grid> */}
              {/* <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Seat Preference</Typography>
                <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                  {!detailReservation?.data?.data?.seatType ? '-' : detailReservation?.data?.data?.seatType}
                </Typography>
              </Grid> */}
            </Grid>
          </Box>
        </Card>
        <Grid container marginTop={2} spacing={2}>
          <Grid item xs={12}>
            {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) &&
              (!detailReservation?.data?.data?.reserveToESB ? (
                <Button
                  color='primary'
                  variant='contained'
                  sx={{ width: '100%' }}
                  onClick={() => {
                    if (!timeAvailable && !tableAvailable && !visitPurpose) {
                      return dispatch(
                        Utils.utilActions.UtilsShowAlert({
                          type: 'error',
                          msg: 'Choose time, table, visit purpose'
                        })
                      )
                    }
                    mutation.mutate(
                      {
                        reservationId,
                        purpose: '',
                        visitPurposeId: visitPurpose,
                        tableId: tableAvailable,
                        timeAvailable: timeAvailable
                      },
                      {
                        onSuccess(data) {
                          if (data) {
                            refetch()
                            refetchReservation()
                            dispatch(
                              Utils.utilActions.UtilsShowAlert({
                                type: 'success',
                                msg: 'ESB table reservation succeed'
                              })
                            )
                          }
                        },
                        onError(err) {
                          console.log('err>>response>>submit', err)
                        }
                      }
                    )
                  }}
                >
                  Reserve table to esb
                  {mutation?.isLoading && <CircularProgress size={20} sx={{ color: '#FFF', ml: 3 }} />}
                </Button>
              ) : (
                <Button
                  sx={{
                    background: 'rgba(114, 225, 40, 0.08)',
                    color: '#72E128',
                    width: '100%',
                    height: '100%',
                    fontSize: '14px', // Default font size
                    '@media (max-width: 1024px) and (max-height: 768px)': {
                      fontSize: '10px' // Adjusted font size for 1024x768
                    },
                    '&:disabled': {
                      color: '#72E128', // Set font color even when disabled
                      opacity: 0.6, // Optionally reduce opacity for disabled state
                      cursor: 'not-allowed' // Optionally change cursor on disabled state
                    }
                  }}
                >
                  Reserve table to esb
                  <Check
                    sx={{
                      fontSize: '24px',
                      color: '#72E128',
                      marginLeft: '8px'
                    }}
                  />
                </Button>
              ))}
          </Grid>
        </Grid>
      </>
    )
  }, [
    visitPurposeName,
    toggleModalVisit,
    detailReservation?.data?.data?.reservationDate,
    detailReservation?.data?.data?.durationText,
    detailReservation?.data?.data?.reff,
    detailReservation?.data?.data?.status,
    detailReservation?.data?.data?.brandName,
    detailReservation?.data?.data?.outletName,
    detailReservation?.data?.data?.noPax,
    detailReservation?.data?.data?.table,
    detailReservation?.data?.data?.partyName,
    detailReservation?.data?.data?.memo1,
    detailReservation?.data?.data?.memo2,
    detailReservation?.data?.data?.reserveToESB,
    toggleModalTime,
    tableAvailableName,
    toggleModalTable,
    getStatusStyles,
    detailMessage?.data?.data,
    ability,
    router.pathname,
    isFetchingSendMessage,
    mutation,
    reservationId,
    visitPurpose,
    tableAvailable,
    timeAvailable,
    refetch,
    refetchReservation,
    dispatch
  ])

  const toggleModalViewImagesDetails = useCallback(
    (data: any) => {
      setDataSelected(data)
      toggleModalViewImage()
    },
    [toggleModalViewImage]
  )

  const RenderImages = useMemo(() => {
    return (
      <>
        <Box p='20px' display='flex' gap='20px' flexWrap='wrap'>
          {groups.map(item => (
            <Box
              key={item}
              width='113px'
              onClick={() => {
                toggleModalViewImagesDetails('https://assets.labstech.asia/files/0f3e67c1-2ad2-4cc0-bab7-8d930f6b25c0')
              }}
              height='113px'
              sx={{ background: 'grey' }}
              flex='none'
              borderRadius='20px'
            />
          ))}
        </Box>
      </>
    )
  }, [toggleModalViewImagesDetails])

  const RenderImagesReservation = useMemo(() => {
    return (
      <>
        <Box p='20px' display='flex' gap='20px' flexWrap='wrap'>
          {groupsReservation.map(item => (
            <Box
              key={item}
              onClick={() => {
                toggleModalViewImagesDetails('https://assets.labstech.asia/files/40761e8b-d218-4f4b-9359-0a3337b96e41')
              }}
              width='113px'
              height='113px'
              sx={{ background: 'grey' }}
              flex='none'
              borderRadius='20px'
            />
          ))}
        </Box>
      </>
    )
  }, [toggleModalViewImagesDetails])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const RenderAudit: React.FC<RenderAuditProps> = ({ auditData }) => {
    if (!auditData?.total) {
      return (
        <Box display='flex' flexDirection='column' alignItems='center' justifyContent='center'>
          <InsertDriveFile
            sx={{
              width: '100px',
              height: '100px',
              color: 'rgba(76, 78, 100, 0.54)'
            }}
          />
          <Typography
            sx={{
              mt: 8,
              mb: 12,
              color: 'rgba(76, 78, 100, 0.68)'
            }}
          >
            NO AUDIT TRAIL FOUND
          </Typography>
        </Box>
      )
    }
    return (
      <>
        {auditData?.data.map((auditItem, index) => (
          <Box
            key={index}
            p='20px'
            display='flex'
            flexDirection='column'
            gap='20px'
            sx={{
              borderColor: 'rgba(76, 78, 100, 0.12)',
              borderWidth: '1px',
              borderStyle: 'solid',
              borderRadius: '10px',
              color: 'rgba(76, 78, 100, 0.68)',
              padding: '10px',
              mb: 5
            }}
          >
            <Typography variant='body1' component='div'>
              <span style={{ color: 'rgba(207, 148, 33, 1)', fontWeight: 600 }}>{toTitleCase(auditItem?.status)}</span>
              <span style={{ color: 'rgba(76, 78, 100, 0.87)' }}>
                {' '}
                {moment(auditItem?.createdAt).format('YYYY-MM-DD hh:mm A')}
              </span>
              <span style={{ color: 'rgba(102, 108, 255, 1)', fontWeight: 600 }}> Customer</span>
            </Typography>
            <Typography variant='body1' component='div' sx={{ display: 'flex', alignItems: 'center' }}>
              {auditItem?.outletName && (
                <>
                  <Storefront sx={{ fontSize: '20px', marginRight: '5px' }} />
                  <span style={{ color: 'rgba(76, 78, 100, 0.87)', marginRight: '8px' }}>{auditItem?.outletName}</span>
                </>
              )}
              <Box
                sx={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '3px',
                  backgroundColor: 'rgba(76, 78, 100, 0.87)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '5px' // Jarak antara kotak dan teks
                }}
              >
                <NearMe sx={{ fontSize: '16px', color: '#FFF' }} />
              </Box>
              <span style={{ color: 'rgba(76, 78, 100, 0.87)', marginRight: '8px' }}>{auditItem?.updateBy}</span>
              <AccountCircle sx={{ fontSize: '20px', marginRight: '5px' }} />
              <span style={{ color: 'rgba(76, 78, 100, 0.87)' }}> {auditItem?.changedBy}</span>
            </Typography>
            {auditItem?.changed.map((changedItem, changedIndex) => (
              <Typography
                key={changedIndex}
                variant='body1'
                component='div'
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  paddingTop: changedIndex === 0 ? '10px' : '0',
                  borderTop: changedIndex === 0 ? '1px solid rgba(76, 78, 100, 0.12)' : 'none'
                }}
              >
                {changedItem?.types == 'CHANGED' ? (
                  <ModeOutlined sx={{ fontSize: '20px', marginRight: '5px', color: 'rgba(207, 148, 33, 1)' }} />
                ) : (
                  <Add sx={{ fontSize: '20px', marginRight: '5px', color: 'rgba(93, 185, 33, 1)' }} />
                )}
                <span style={{ color: 'rgba(76, 78, 100, 0.87)', marginRight: '5px' }}>
                  {toTitleCase(changedItem?.types)}
                </span>
                <span style={{ color: 'rgba(76, 78, 100, 0.87)', marginRight: '5px' }}>{changedItem?.content}</span>
                {changedItem?.types == 'CHANGED' ? (
                  <span style={{ color: 'rgba(76, 78, 100, 0.87)', marginRight: '5px' }}>from</span>
                ) : (
                  <span style={{ color: 'rgba(76, 78, 100, 0.87)', marginRight: '5px' }}>as</span>
                )}
                <span style={{ color: 'rgba(76, 78, 100, 0.87)', marginRight: '5px' }}>
                  {'"' + changedItem?.contentFrom + '"'}
                </span>
                {changedItem?.contentTo !== null && (
                  <>
                    <span style={{ color: 'rgba(76, 78, 100, 0.87)', marginRight: '5px' }}>to</span>
                    <span style={{ color: 'rgba(76, 78, 100, 0.87)', marginRight: '5px' }}>
                      {'"' + changedItem?.contentTo + '"'}
                    </span>
                  </>
                )}
              </Typography>
            ))}
          </Box>
        ))}
      </>
    )
  }

  const RenderWA = useMemo(() => {
    if (!detailMessage?.data?.data) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    }

    return (
      <>
        <MaterialReactTable
          columns={columnWA(detailMessage?.data?.data)}
          data={detailMessage?.data?.data || []}
          initialState={{
            showColumnFilters: false,
            density: 'compact',
            expanded: {
              0: expand1,
              1: expand2,
              3: expand3
            }
          }}
          manualPagination
          manualFiltering
          enableStickyHeader
          manualSorting
          enableSorting={false}
          enableDensityToggle={false}
          enableHiding={false}
          enableFullScreenToggle={false}
          enableStickyFooter
          muiTableBodyRowProps={() => ({
            sx: {
              backgroundColor: '#FFFFFF'
            }
          })}
          muiTableHeadRowProps={() => ({
            sx: {
              backgroundColor: '#F5F5F7'
            }
          })}
          enableRowSelection={false}
          enablePagination={false}
          enableColumnFilters={false}
          enableGlobalFilter={false}
          positionToolbarAlertBanner='bottom'
          rowCount={detailMessage?.data?.length ?? 0}
          muiTableContainerProps={{ sx: { maxHeight: '800px' } }}
          enableTopToolbar={false}
          enableBottomToolbar={false}
          enableFilters={false}
          enableColumnActions={false}
          renderDetailPanel={({ row }) => {
            // if (
            //   row.index !== 0 &&
            //   detailMessage?.data?.data?.[row.index]?.isResend === false &&
            //   detailMessage?.data?.data?.[row.index - 1]?.isResend === false
            // ) {
            //   return null
            // }
            return (
              <>
                <Card
                  sx={{
                    background: ` ${getStatusStylesReservation[
                      isFetchingSendMessage
                        ? 'SENDING'
                        : detailMessage?.data?.data?.[row.index]?.isResend === true
                        ? 'SENT'
                        : 'DEFAULT'
                    ]?.color}14`,
                    borderRadius: '8px 8px 0 0'
                  }}
                >
                  <Box p='20px' display='flex' flexDirection='column' gap='20px'>
                    <Grid container spacing={3}>
                      <Grid item xs={12} md={8} sm={8}>
                        <Typography variant='h6'>
                          {row.index === 0 ? 'Confirmation' : row.index === 1 ? 'Reminder' : 'Thank You'}
                        </Typography>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          <Box
                            sx={
                              getStatusStylesReservation[
                                isFetchingSendMessage
                                  ? 'SENDING'
                                  : detailMessage?.data?.data?.[row.index]?.isResend === true
                                  ? 'SENT'
                                  : 'DEFAULT'
                              ] || getStatusStylesReservation['DEFAULT']
                            }
                          >
                            {isFetchingSendMessage
                              ? 'SENDING'
                              : detailMessage?.data?.data?.[row.index]?.isResend
                              ? 'Sent'
                              : 'Unsent'}
                          </Box>
                          <span style={{ color: 'rgba(76, 78, 100, 0.68)', marginLeft: '3px' }}>
                            {detailMessage?.data?.data?.[row.index]?.lastSentDatetime
                              ? moment(detailMessage?.data?.data?.[row.index]?.lastSentDatetime).format(
                                  'DD-MM-YYYY HH:mm'
                                )
                              : null}
                          </span>
                        </div>
                      </Grid>
                      <Grid item xs={12} md={4} sm={4}>
                        {!ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ? null : detailMessage?.data
                            ?.data?.[row.index]?.isResend === true ? (
                          // <Box
                          //   sx={{
                          //     display: 'flex',
                          //     alignItems: 'end',
                          //     justifyContent: 'end'
                          //   }}
                          // >
                          //   <Box
                          //     sx={{
                          //       width: '20px',
                          //       height: '20px',
                          //       borderRadius: '100%',
                          //       backgroundColor: '#72E128',
                          //       alignItems: 'end',
                          //       justifyContent: 'end'
                          //     }}
                          //   >
                          //     <Check sx={{ fontSize: '20px', color: '#FFF' }} />
                          //   </Box>
                          // </Box>
                          <Box
                            sx={{
                              display: 'flex',
                              alignItems: 'end',
                              justifyContent: 'end'
                            }}
                          >
                            <Box
                              sx={theme => ({
                                backgroundColor: detailMessage?.data?.data?.[row.index]?.isDisabled
                                  ? '#e9e9ec'
                                  : theme.palette.primary.main,
                                borderRadius: '8px',
                                color: detailMessage?.data?.data?.[row.index]?.isDisabled ? '#c9cad1' : '#fff',
                                maxWidth: '177px',
                                paddingLeft: 2,
                                textAlign: 'center',
                                alignItems: 'center',
                                display: 'flex',
                                fontSize: '13px',
                                justifyContent: 'end'
                              })}
                              onClick={() => {
                                if (!isFetchingSendMessage && !detailMessage?.data?.data?.[row.index]?.isDisabled) {
                                  setTypeMessage(detailMessage?.data?.data?.[row.index]?.messageType)
                                  setIsFetchingSendMessage(true)
                                  if (row.index == 0) {
                                    setExpand1(false)
                                    setExpand2(true)
                                    setExpand3(false)
                                  } else if (row.index == 1) {
                                    setExpand1(false)
                                    setExpand2(false)
                                    setExpand3(true)
                                  }
                                }
                              }}
                            >
                              {isFetchingSendMessage
                                ? 'SENDING'
                                : detailMessage?.data?.data?.[row.index]?.isResend === true
                                ? 'RESEND'
                                : null}
                              <IconButton size='small' sx={{ color: 'inherit' }}>
                                {isFetchingSendMessage ? (
                                  <CircularProgress size={20} sx={{ color: '#FFF' }} />
                                ) : (
                                  <Send />
                                )}
                              </IconButton>
                            </Box>
                          </Box>
                        ) : (
                          <Box
                            sx={{
                              display: 'flex',
                              alignItems: 'end',
                              justifyContent: 'end'
                            }}
                          >
                            <Box
                              sx={theme => ({
                                backgroundColor: detailMessage?.data?.data?.[row.index]?.isDisabled
                                  ? '#e9e9ec'
                                  : theme.palette.primary.main,
                                borderRadius: '8px',
                                color: detailMessage?.data?.data?.[row.index]?.isDisabled ? '#c9cad1' : '#fff',
                                maxWidth: '177px',
                                paddingLeft: 2,
                                textAlign: 'center',
                                alignItems: 'center',
                                display: 'flex',
                                fontSize: '13px',
                                justifyContent: 'end'
                              })}
                              onClick={() => {
                                if (!isFetchingSendMessage && !detailMessage?.data?.data?.[row.index]?.isDisabled) {
                                  setTypeMessage(detailMessage?.data?.data?.[row.index]?.messageType)
                                  setIsFetchingSendMessage(true)
                                  if (row.index == 0) {
                                    setExpand1(false)
                                    setExpand2(true)
                                    setExpand3(false)
                                  } else if (row.index == 1) {
                                    setExpand1(false)
                                    setExpand2(false)
                                    setExpand3(true)
                                  }
                                }
                              }}
                            >
                              {isFetchingSendMessage
                                ? 'SENDING'
                                : detailMessage?.data?.data?.[row.index]?.isResend === false
                                ? 'SEND MESSAGE'
                                : null}
                              <IconButton size='small' sx={{ color: 'inherit' }}>
                                {isFetchingSendMessage ? (
                                  <CircularProgress size={20} sx={{ color: '#FFF' }} />
                                ) : detailMessage?.data?.data?.[row.index]?.isResend === true ? (
                                  <Check
                                    sx={{
                                      color: '#FFF'
                                    }}
                                  />
                                ) : (
                                  <Send />
                                )}
                              </IconButton>
                            </Box>
                          </Box>
                        )}
                      </Grid>
                    </Grid>
                  </Box>
                </Card>
                <Card sx={{ borderRadius: '0 0 8px 8px' }}>
                  <Box p='20px' display='flex' flexDirection='column' gap='20px'>
                    Message Content
                    <Box
                      sx={{
                        borderColor: 'rgba(76, 78, 100, 0.12)',
                        borderWidth: '1px',
                        borderStyle: 'solid',
                        color: 'rgba(76, 78, 100, 0.68)',
                        padding: '10px'
                      }}
                    >
                      {detailMessage?.data?.data?.[row.index]?.content
                        .split('\n')
                        .map((line: string, index: number) => (
                          <React.Fragment key={index}>
                            {line}
                            <br />
                          </React.Fragment>
                        ))}
                    </Box>
                  </Box>
                </Card>
              </>
            )
          }}
        />
      </>
    )
  }, [
    ability,
    detailMessage?.data?.data,
    detailMessage?.data?.length,
    expand1,
    expand2,
    expand3,
    isFetchingSendMessage,
    router.pathname
  ])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <Box p='20px' display='flex' flexDirection='column' gap='20px'>
                <Typography variant='h6'>Customer</Typography>
                <TabContext value={value}>
                  <TabList variant='scrollable' onChange={handleChange} aria-label='forced scroll tabs example'>
                    <Tab value='1' label='Detail' />
                    {/* <Tab value='2' label='Images' /> */}
                    {/* <Tab value='3' label='Audit Trail' /> */}
                    <Tab value='4' label='Transaction History' />
                  </TabList>
                  <TabPanel value='1'>
                    <Typography>{RenderDetail}</Typography>
                  </TabPanel>
                  <TabPanel value='2'>
                    <Typography>{RenderImages}</Typography>
                  </TabPanel>
                  <TabPanel value='3'>
                    <Typography>
                      <RenderAudit auditData={dataAudit} />
                    </Typography>
                  </TabPanel>
                  <TabPanel value='4'>
                    <Typography>{RenderDetailTransaction}</Typography>
                  </TabPanel>
                </TabContext>
              </Box>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <Box p='20px' display='flex' flexDirection='column' gap='20px'>
                <Typography variant='h6'>Reservation</Typography>
                <TabContext value={valueR}>
                  <TabList variant='scrollable' onChange={handleChangeR} aria-label='forced scroll tabs example'>
                    <Tab value='1' label='Detail' />
                    <Tab value='2' label='WA Message' />
                    {/* <Tab value='3' label='Images' /> */}
                    {/* <Tab value='4' label='Audit Trail' /> */}
                  </TabList>
                  <TabPanel value='1'>
                    <Typography>{RenderDetailReservation}</Typography>
                  </TabPanel>
                  <TabPanel value='2'>{RenderWA}</TabPanel>
                  <TabPanel value='3'>
                    <Typography>{RenderImagesReservation}</Typography>
                  </TabPanel>
                  <TabPanel value='4'>
                    <Typography>
                      <RenderAudit auditData={dataAuditReservation} />
                    </Typography>
                  </TabPanel>
                </TabContext>
              </Box>
            </Card>
          </Grid>
        </Grid>
        <ModalDetail openModal={openModalViewDetail} toggle={toggleModalViewDetail} data={dataSelectedDetail} />
        <ModalViewImages openModal={openModalViewImage} toggle={toggleModalViewImage} linkImages={dataSelected} />
        <ModalVisitPurpose
          openModal={openModalVisit}
          toggle={toggleModalVisit}
          setVisitPurpose={setVisitPurpose}
          setVisitPurposeName={setVisitPurposeName}
          visitPurpose={visitPurpose}
          outletCode={detailReservation?.data?.data?.outletCode}
        />
        <ModalTimeAvailable
          openModal={openModalTime}
          toggle={toggleModalTime}
          setTimeAvailable={setTimeAvailable}
          timeAvailable={timeAvailable}
          outletCode={detailReservation?.data?.data?.outletCode}
          reservationDate={moment(detailReservation?.data?.data?.reservationDate).format('YYYY-MM-DD')}
        />
        <ModalTableAvailable
          openModal={openModalTable}
          toggle={toggleModalTable}
          setTableAvailable={setTableAvailable}
          setTableAvailableName={setTableAvailableName}
          tableAvailable={tableAvailable}
          outletCode={detailReservation?.data?.data?.outletCode}
          reserVationTime={timeAvailable}
          reservationDate={moment(detailReservation?.data?.data?.reservationDate).format('YYYY-MM-DD')}
        />
      </>
    )
  }, [
    value,
    RenderDetail,
    RenderImages,
    RenderDetailTransaction,
    valueR,
    RenderDetailReservation,
    RenderWA,
    RenderImagesReservation,
    openModalViewDetail,
    toggleModalViewDetail,
    dataSelectedDetail,
    openModalViewImage,
    toggleModalViewImage,
    dataSelected,
    openModalVisit,
    toggleModalVisit,
    visitPurpose,
    detailReservation?.data?.data?.outletCode,
    detailReservation?.data?.data?.reservationDate,
    openModalTime,
    toggleModalTime,
    timeAvailable,
    openModalTable,
    toggleModalTable,
    tableAvailable
  ])

  return RenderMain
}

export default MainPage
