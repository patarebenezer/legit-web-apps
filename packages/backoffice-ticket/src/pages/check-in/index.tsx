import { useMemo, FC, useCallback, useState, useEffect, useContext } from 'react'
import Link from 'next/link'
// hook
//mui
import {
  Box,
  Card,
  Grid,
  TextField,
  IconButton,
  CardHeader,
  Typography,
  CardContent,
  Breadcrumbs,
  InputAdornment,
  Tooltip,
  Button,
  Menu,
  MenuItem,
  Divider,
  debounce
} from '@mui/material'
import { FileUploadOutlined, NavigateNext, QrCode2, Refresh } from '@mui/icons-material'
import columns from './column'
import MaterialReactTable from 'material-react-table'
import { useRouter } from 'next/router'
import { useExportFileCheckIn, useGetDetailEvent, useGetListTableCheckIn, useScanQR } from 'src/hooks'
import type { PaginationState } from '@tanstack/react-table'
import { size } from 'lodash'
import { IListMember } from 'src/types'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { ModalScan } from 'src/components'

type IProps = {
  eventId: string
}

const MainDetail: FC<IProps> = props => {
  const { eventId } = props
  const ability = useContext(AbilityContext)
  const { data: dataDetail } = useGetDetailEvent({ eventId })
  const router = useRouter()
  const MutationScanQR = useScanQR({ eventId })
  const mutationExport = useExportFileCheckIn({ eventId })
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const handleDropdownOpen = (event: React.SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }
  const [dataMember, setDataMember] = useState<IListMember>({
    memberName: '-',
    memberCode: '-',
    totalTicket: '-'
  })
  const dispatch = useAppDispatch()
  const [isModalScanOpen, setIsModalScanOpen] = useState<boolean>(false)
  const [isExecuteQr, setIsExecuteQR] = useState<boolean>(false)
  const [qrString, setQrString] = useState<string>('')
  const handleDropdownClose = useCallback(
    (url?: string) => {
      if (url) {
        router.push(url)
      }
      setAnchorEl(null)
    },
    [router]
  )

  const toggleModalScan = useCallback(() => {
    setIsModalScanOpen(!isModalScanOpen)
  }, [isModalScanOpen])

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const { data, isError, isFetching, isLoading, refetch } = useGetListTableCheckIn({
    globalFilter,
    pagination,
    eventId
  })

  const debouncedOnScanQR = useCallback((qrString: string) => {
    if (size(qrString) > 200) {
      debouncedResults(() => {
        setIsExecuteQR(true)
      })
    } else {
      debouncedResults(() => {
        setIsExecuteQR(false)
      })
      setDataMember({
        memberName: '-',
        memberCode: '-',
        totalTicket: '-'
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onExportFile = useCallback(
    (type: string) => {
      setAnchorEl(null)
      mutationExport.mutate(
        {
          exportType: type,
          limit: pagination.pageSize,
          orderBy: 'createdAt',
          pageIndex: 0,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          sortBy: 'asc'
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `${dataDetail?.data?.data?.eventName}_Checkin.${type === 'CSV' ? 'csv' : 'xlsx'}`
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
    [mutationExport, pagination.pageSize, globalFilter, dataDetail?.data?.data?.eventName, dispatch]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Box
        sx={{
          display: 'flex',
          gap: '2rem',
          p: '0.5rem',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          width: '100%'
        }}
      >
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
          <Tooltip arrow title='Refresh Data'>
            <IconButton onClick={() => refetch()}>
              <Refresh />
            </IconButton>
          </Tooltip>
          {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
            <>
              <Button
                color='secondary'
                startIcon={<FileUploadOutlined />}
                variant='outlined'
                onClick={handleDropdownOpen}
              >
                Export
              </Button>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => handleDropdownClose()}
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
            </>
          )}
        </Box>
        <Grid item xs={12} md={3}></Grid>
      </Box>
    )
  }, [ability, anchorEl, handleDropdownClose, onExportFile, refetch, router.pathname])

  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])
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
    [cachePagination, debouncedResults]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  // useEffect(() => {
  //   if (isExecuteQr) {
  //     MutationScanQR.mutate(
  //       { qrString },
  //       {
  //         onSuccess({ data }) {
  //           setDataMember(prev => ({
  //             ...prev,
  //             memberName: data?.data?.memberName,
  //             memberCode: data?.data?.memberCode,
  //             totalTicket: data?.data?.totalTicket
  //           }))
  //           if (data?.data?.isCheckIn === true) {
  //             dispatch(
  //               Utils.utilActions.UtilsShowAlert({
  //                 type: 'success',
  //                 msg: 'Check-in Successfully'
  //               })
  //             )
  //           } else if (data?.data?.isCheckIn === false) {
  //             dispatch(
  //               Utils.utilActions.UtilsShowAlert({
  //                 type: 'warning',
  //                 msg: 'Check-out Successfully'
  //               })
  //             )
  //           }
  //         },
  //         onError(err: any) {
  //           console.log('error check-in:', err)
  //         }
  //       }
  //     )
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [dispatch, isExecuteQr, refetch])

  const handleScanData = useCallback(() => {
    toggleModalScan()
    refetch()
  }, [toggleModalScan, refetch])

  const RenderTopContent = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          <Link passHref href='/' color='error'>
            <Typography key='1' sx={{ cursor: 'pointer' }}>
              Home
            </Typography>
          </Link>
          ,
          <Link passHref href='/'>
            <Typography key='2' sx={{ cursor: 'pointer' }}>
              Event
            </Typography>
          </Link>
          ,
          <Link passHref href='/ticket'>
            <Typography key='3' sx={{ cursor: 'pointer' }}>
              {dataDetail?.data?.data?.eventName}
            </Typography>
          </Link>
          ,
          <Typography key='4' fontWeight='500'>
            Check-in
          </Typography>
        </Breadcrumbs>

        <Card sx={{ mt: '24px' }}>
          <CardHeader title={`Check-in`} />
          <CardContent>
            <Grid container spacing={5}>
              {/* <Grid item xs={12} sm={6}>
                <TextField
                  size='small'
                  label='Ticket QR Code'
                  placeholder='Enter Ticket QR Code'
                  fullWidth
                  onChange={e => {
                    debouncedOnScanQR(e?.target?.value)
                    setQrString(e?.target?.value)
                  }}
                  value={qrString}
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
              </Grid> */}

              <Grid item xs={12} sm={6}>
                <Box sx={{ display: 'flex', justifyContent: 'flex-start' }}>
                  <Button
                    onClick={() => {
                      toggleModalScan()
                      // setQrString('')
                      // debouncedOnScanQR('')
                      // setDataMember({
                      //   memberName: '-',
                      //   memberCode: '-',
                      //   totalTicket: '-'
                      // })
                      // refetch()
                      // setIsExecuteQR(false)
                    }}
                    sx={{ color: 'rgba(102, 108, 255, 1)' }}
                    size='medium'
                    color='secondary'
                    variant='outlined'
                  >
                    Scan
                  </Button>
                </Box>
              </Grid>

              {/* <Grid item xs={12} sm={6}>
                <Box sx={{ backgroundColor: '#F7F7F9', display: 'flex', gap: '45px', p: '15px' }}>
                  <Box>
                    <Typography>Member Code:</Typography>
                    <Typography>{dataMember?.memberCode ?? '-'}</Typography>
                  </Box>

                  <Box>
                    <Typography>Member Name:</Typography>
                    <Typography>{dataMember?.memberName}</Typography>
                  </Box>

                  <Box>
                    <Typography>Qty</Typography>
                    <Typography>{Utils.Commons.numberSeparator(dataMember?.totalTicket)}</Typography>
                  </Box>
                </Box>
              </Grid> */}
            </Grid>
          </CardContent>
        </Card>
        <Card sx={{ mt: 5 }}>
          <CardHeader title='Check-in' />
          <MaterialReactTable
            columns={columns}
            data={data?.data ?? []} //data is undefined on first render
            initialState={{
              showColumnFilters: false,
              density: 'compact'
            }}
            enableRowNumbers
            rowNumberMode='static'
            manualPagination
            manualSorting
            enableStickyHeader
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
            rowCount={data?.total ?? 0}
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
        <ModalScan
          isModalScanOpen={isModalScanOpen}
          toggleModalScan={toggleModalScan}
          handleScanData={handleScanData}
          eventId={eventId}
        />
      </>
    )
  }, [
    data?.data,
    data?.total,
    eventId,
    dataDetail?.data?.data?.eventName,
    dataMember?.memberCode,
    dataMember?.memberName,
    dataMember?.totalTicket,
    debouncedOnScanQR,
    toggleModalScan,
    globalFilter,
    handleChangePagination,
    handleChangeSearch,
    isError,
    isFetching,
    isLoading,
    pagination,
    qrString,
    renderToolbar
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderTopContent}</>
  }, [RenderTopContent])
  return RenderMain
}

export default MainDetail
