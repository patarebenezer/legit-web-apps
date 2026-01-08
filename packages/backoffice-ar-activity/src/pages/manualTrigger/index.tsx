import { useMemo, useCallback, useState, useEffect, SyntheticEvent, useContext } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
//HOOKS
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import {
  useExportHistory,
  useFindMemberByCode,
  useFindTokenBalance,
  useGetListHistory,
  useGetDetailManualTrigger,
  useAddManualTrigger,
  useGetDetailActivity,
  useDeactivateActivity
} from 'src/hooks'
//TYPES
import type { PaginationState } from '@tanstack/react-table'
import { IListMember } from 'src/types'
//MUI
import {
  Box,
  Card,
  Grid,
  Menu,
  Button,
  Tooltip,
  Divider,
  MenuItem,
  TextField,
  IconButton,
  CardHeader,
  Typography,
  CardContent,
  debounce,
  Breadcrumbs,
  InputAdornment
} from '@mui/material'
import MaterialReactTable from 'material-react-table'
import { NavigateNext, QrCode2, FileUploadOutlined, Refresh } from '@mui/icons-material'
//THIRD PARTY
import { startCase, lowerCase, camelCase, size } from 'lodash'
//COMPONENTS
import columns from './column'
import { ModalDeactivate } from 'src/components'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      CMS
    </Typography>
  </Link>,
  <Link passHref href='/ar-activity'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      AR Acticity
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='500'>
    Manual Trigger
  </Typography>
]

const statusColor = [
  { status: 'ACTIVE', color: '#72e128', bgColor: '#eefbe5' },
  { status: 'INACTIVE', color: '#616376', bgColor: '#EFEFF0' },
  { status: 'DRAFT', color: '#fdb528', bgColor: '#f3eada' }
]

const toTitleCase = (str: any) => {
  return startCase(lowerCase(startCase(camelCase(str)).replace(/ /g, '')))
}

const ManualTrigger = (props: { activityId: string }) => {
  const { activityId } = props
  //QUERY
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const mutation = useAddManualTrigger({ activityId })
  const mutationExport = useExportHistory({ activityId })
  const mutationDeactivate = useDeactivateActivity({ activityId })
  const { data: dataActivity } = useGetDetailManualTrigger({ activityId })
  const { data: detailActivity, refetch: refetchDetail } = useGetDetailActivity({ activityId })

  const [searchMember, setSearchMember] = useState<string>('')
  const { data: dataCustomer } = useFindMemberByCode({ search: searchMember })
  const { data: dataToken } = useFindTokenBalance({
    userId: dataCustomer?.data?.userId,
    eventId: dataActivity?.data?.eventId
  })

  //QUERY GET LIST TABLE
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const {
    data: dataHistory,
    isError,
    isFetching,
    isLoading,
    refetch
  } = useGetListHistory({
    globalFilter,
    pagination,
    activityId
  })

  //STATE
  const [userCode, setUserCode] = useState<string>('')
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const hasAccess = ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
  const [isModalDeactivateOpen, setIsModalDeactivateOpen] = useState<boolean>(false)
  const [dataMember, setDataMember] = useState<IListMember>({
    fullName: '',
    memberCode: '',
    totalPayment: 0,
    tokenBalance: null
  })

  //USE EFFECT
  useEffect(() => {
    if (dataCustomer?.data) {
      setDataMember((prev: IListMember) => ({
        ...prev,
        fullName: dataCustomer?.data?.name,
        memberCode: dataCustomer?.data?.memberCode,
        mobilePhoneNumber: dataCustomer?.data?.phoneNumber
      }))
    } else {
      setDataMember({
        fullName: '',
        memberCode: '',
        totalPayment: 0,
        tokenBalance: null
      })
    }
  }, [dataCustomer?.data, searchMember, dispatch])

  //FUNCTIONS
  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])

  const toggleModalDeactivate = useCallback(() => {
    setIsModalDeactivateOpen(!isModalDeactivateOpen)
  }, [isModalDeactivateOpen])

  const onClickModalDeactivate = useCallback(() => {
    toggleModalDeactivate()
  }, [toggleModalDeactivate])

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const handleChangeSearch = useCallback(
    (value: string) => {
      debouncedResults(() => {
        if (!value) {
          setPagination(cachePagination)
        } else {
          setPagination({
            pageIndex: 0,
            pageSize: cachePagination.pageSize
          })
        }
        setGlobalFilter(value)
      })
    },
    [debouncedResults, cachePagination]
  )

  const debouncedOnSearch = useCallback(
    (search: string) => {
      setUserCode(search)
      if (size(search) >= 5 && size(search) <= 25) {
        debouncedResults(() => {
          var mobPhone = search?.replace(/^0+/, '')
          setSearchMember(mobPhone.replace(/[-]/g, ''))
        })
      } else {
        debouncedResults(() => {
          setSearchMember('')
        })
        setDataMember({
          fullName: '',
          memberCode: '',
          totalPayment: 0,
          tokenBalance: null
        })
      }
    },
    [debouncedResults]
  )

  const onExportFile = useCallback(
    (type: string) => {
      setAnchorEl(null)
      mutationExport.mutate(
        {
          exportType: type,
          limit: pagination.pageSize,
          orderBy: 'createdAt',
          pageIndex: pagination.pageIndex,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          sortBy: 'desc'
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `History Activity ${dataActivity?.data?.name}.${type === 'CSV' ? 'csv' : 'xlsx'}`
              const url = window.URL.createObjectURL(new Blob([response?.data]))
              const link = document.createElement('a')
              link.href = url
              link.setAttribute('download', fileName)
              document.body.appendChild(link)
              link.click()
            } else {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Error Export'
                })
              )
            }
          }
        }
      )
    },
    [mutationExport, pagination.pageSize, pagination.pageIndex, globalFilter, dataActivity?.data?.name, dispatch]
  )

  const onConfirmDeactivate = useCallback(() => {
    mutationDeactivate.mutate(
      {},
      {
        onSuccess(data: any) {
          if (data) {
            refetchDetail()
            router.push(`/ar-activity`)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Deactivate Activity'
              })
            )
          }
        }
      }
    )
  }, [dispatch, mutationDeactivate, router, refetchDetail])

  const onSubmitManualTrigger = useCallback(() => {
    mutation.mutate(
      {
        ...dataCustomer?.data,
        memberName: dataCustomer?.data?.name
      },
      {
        onSuccess(data: any) {
          if (data) {
            refetch()
            setUserCode('')
            setSearchMember('')
            setDataMember({
              fullName: '',
              memberCode: '',
              totalPayment: 0,
              tokenBalance: null
            })
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Add User'
              })
            )
          }
        }
      }
    )
  }, [dataCustomer?.data, dispatch, mutation, refetch])

  //CONTENT
  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        <Button
          disabled={mutationExport?.isLoading}
          color='secondary'
          startIcon={<FileUploadOutlined />}
          variant='outlined'
          onClick={(e: SyntheticEvent) => setAnchorEl(e.currentTarget)}
        >
          Export
        </Button>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          sx={{ '& .MuiMenu-paper': { width: 230 } }}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left'
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'left'
          }}
        >
          <MenuItem onClick={() => onExportFile('EXCEL')} sx={{ py: 2 }}>
            Excel
          </MenuItem>
          <Divider sx={{ mt: 0, mb: 1 }} />
          <MenuItem onClick={() => onExportFile('CSV')} sx={{ py: 2 }}>
            CSV
          </MenuItem>
        </Menu>
      </Box>
    )
  }, [anchorEl, mutationExport?.isLoading, onExportFile, refetch])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card sx={{ mt: '24px' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pr: 7 }}>
            <CardHeader title='Manual Trigger' />
            <Box
              sx={{
                borderRadius: '16px',
                backgroundColor: statusColor.find((e: any) => detailActivity?.data?.status === e.status)?.bgColor,
                color: statusColor.find((e: any) => detailActivity?.data?.status === e.status)?.color,
                py: '0.25rem',
                px: '25px',
                width: 'min-content',
                textAlign: 'center',
                alignItems: 'center'
              }}
            >
              {toTitleCase(detailActivity?.data?.status)}
            </Box>
          </Box>
          <CardContent>
            <Grid container sx={{ pb: '20px', mb: '30px', borderBottom: '1px solid #D8D8DD' }}>
              <Grid item xs={4} sm={2.5} md={1.6} lg={1.5}>
                <Typography variant='subtitle1'>Activity Name</Typography>
              </Grid>
              <Grid item xs={8} sm={9.5} md={10.4} lg={10.5}>
                <Typography variant='subtitle1'>
                  : {dataActivity?.data?.name ? dataActivity?.data?.name : '-'}
                </Typography>
              </Grid>
              <Grid item xs={4} sm={2.5} md={1.6} lg={1.5}>
                <Typography variant='subtitle1'>AR Triggers</Typography>
              </Grid>
              <Grid item xs={8} sm={9.5} md={10.4} lg={10.5}>
                <Typography variant='subtitle1'>
                  : {toTitleCase(dataActivity?.data?.triggrerActivity ? dataActivity?.data?.triggrerActivity : '-')}
                </Typography>
              </Grid>
              <Grid item xs={4} sm={2.5} md={1.6} lg={1.5}>
                <Typography variant='subtitle1'>AR Character</Typography>
              </Grid>
              <Grid item xs={8} sm={9.5} md={10.4} lg={10.5}>
                <Typography variant='subtitle1'>
                  :{' '}
                  {dataActivity?.data?.arCharactersName?.length
                    ? dataActivity?.data?.arCharactersName?.toString()
                    : '-'}
                </Typography>
              </Grid>
            </Grid>
            <Grid container spacing={5}>
              <Grid item xs={12} md={6}>
                <TextField
                  size='small'
                  label='Phone Number Or Member Code'
                  placeholder='Enter Phone Number Or Member Code'
                  fullWidth
                  onChange={(e: any) => {
                    debouncedOnSearch(e?.target?.value)
                  }}
                  value={userCode}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position='end' style={{ pointerEvents: 'none' }}>
                        <IconButton>
                          <QrCode2 />
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                  color='error'
                />
              </Grid>
              <Grid item xs={0} md={6}></Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ backgroundColor: '#F7F7F9', display: 'flex', gap: '45px', p: '15px' }}>
                  <Box>
                    <Typography>Member Code:</Typography>
                    <Typography>{dataMember.memberCode === '' ? '-' : dataMember.memberCode}</Typography>
                  </Box>
                  <Box>
                    <Typography>Member Name:</Typography>
                    <Typography>{dataMember.fullName === '' ? '-' : dataMember.fullName}</Typography>
                  </Box>
                  <Box>
                    <Typography>Token Balance:</Typography>
                    <Typography>
                      {dataToken?.data?.balance
                        ? Utils.Commons.numberSeparator(dataToken?.data?.balance)
                        : dataMember?.fullName
                        ? 0
                        : '-'}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={6}></Grid>
              <Grid item xs={12}>
                <Button
                  size='medium'
                  color='primary'
                  variant='contained'
                  onClick={onSubmitManualTrigger}
                  disabled={
                    mutation?.isLoading ||
                    !dataCustomer?.data?.name ||
                    detailActivity?.data?.status === 'INACTIVE' ||
                    !hasAccess
                  }
                >
                  Submit
                </Button>
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', justifyContent: 'end', gap: 5 }}>
                  <>
                    <Button
                      size='medium'
                      color='secondary'
                      variant='outlined'
                      onClick={() => {
                        router.push(`/ar-activity`)
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      size='medium'
                      color='error'
                      variant='contained'
                      onClick={onClickModalDeactivate}
                      disabled={mutationDeactivate?.isLoading || detailActivity?.data?.status === 'INACTIVE'}
                    >
                      Deactivate
                    </Button>
                  </>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
        <Card sx={{ mt: '24px' }}>
          <CardHeader title='History' />
          <MaterialReactTable
            columns={columns}
            data={dataHistory?.data ?? []}
            enableRowNumbers
            rowNumberMode='static'
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
            manualFiltering
            enableStickyHeader
            manualSorting
            enableSorting={false}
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
            muiToolbarAlertBannerProps={
              isError
                ? {
                    color: 'error',
                    children: 'Error loading data'
                  }
                : undefined
            }
            renderTopToolbarCustomActions={renderToolbar}
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            positionToolbarAlertBanner='bottom'
            rowCount={dataHistory?.total ?? 0}
            state={{
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </Card>
        <ModalDeactivate
          isModalDeactivateOpen={isModalDeactivateOpen}
          toggleModalDeactivate={toggleModalDeactivate}
          onConfirmDeactivate={onConfirmDeactivate}
        />
      </>
    )
  }, [
    detailActivity?.data?.status,
    dataActivity?.data?.name,
    dataActivity?.data?.triggrerActivity,
    dataActivity?.data?.arCharactersName,
    userCode,
    dataMember.memberCode,
    dataMember.fullName,
    dataToken?.data?.balance,
    onSubmitManualTrigger,
    mutation?.isLoading,
    dataCustomer?.data?.name,
    hasAccess,
    onClickModalDeactivate,
    mutationDeactivate?.isLoading,
    dataHistory?.data,
    dataHistory?.total,
    isError,
    renderToolbar,
    handleChangeSearch,
    handleChangePagination,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    isModalDeactivateOpen,
    toggleModalDeactivate,
    onConfirmDeactivate,
    debouncedOnSearch,
    router
  ])

  return RenderMain
}

export default ManualTrigger
