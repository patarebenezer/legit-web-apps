import { useMemo, useCallback, useState, useContext } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
//mui
import {
  Box,
  Card,
  Menu,
  Tooltip,
  CardHeader,
  IconButton,
  Typography,
  Breadcrumbs,
  LinearProgress,
  debounce,
  MenuItem,
  Divider,
  Button
} from '@mui/material'
import { Refresh, NavigateNext, FileUploadOutlined } from '@mui/icons-material'
//third party
import MaterialReactTable from 'material-react-table'
import type { PaginationState, ColumnFiltersState } from '@tanstack/react-table'
//components
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
//hook
import { useExportFileHistoryPresale, useGetHistoryPresale, useExportFileHistoryPresaleVoucher } from '../hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
//types and utils
import columnHistoryVoucher from './columnHistoryVoucher'
import columnHistoryCoupon from './columnHistoryCoupon'
import * as Utils from '@backoffice/utils'
import columnHistoryScanQr from './columnHistoryScanQr'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Product
    </Typography>
  </Link>,
  <Link passHref href='/token'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Token
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='500'>
    Pre-Sale Token
  </Typography>
]

type IProps = {
  tokenId: string
}

const HistoryPresale = (props: IProps) => {
  const { tokenId: presaleProgramId } = props

  //QUERY
  const router = useRouter()
  const { type } = router.query

  const ability = useContext(AbilityContext)
  const dispatch = useAppDispatch()

  //FETCHING PAGINATION
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const dataTable = useGetHistoryPresale({
    presaleProgramId,
    globalFilter,
    pagination,
    columnFilters,
    type: type as string
  })
  const mutationExport = useExportFileHistoryPresale({ presaleProgramId })
  const mutationExportVoucher = useExportFileHistoryPresaleVoucher({ presaleProgramId })

  const { data: dataHistory, isError, isFetching, isLoading, refetch: refetchHistory } = dataTable

  //LOCAL STATE
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)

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
    [debouncedResults, cachePagination]
  )

  const handleChangeColumnFilter = useCallback(
    (value: any) => {
      debouncedResults(() => {
        setColumnFilters(value)
      })
    },
    [debouncedResults]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const handleDropdownOpen = (event: React.SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }

  const onExportFileVoucher = useCallback(
    (fileType: string) => {
      setAnchorEl(null)
      mutationExportVoucher.mutate(
        {
          exportType: fileType,
          limit: pagination.pageSize,
          orderBy: 'createdAt',
          pageIndex: 0,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          sortBy: 'desc'
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `history_voucher_presale_program.${fileType === 'CSV' ? 'csv' : 'xlsx'}`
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
    [mutationExportVoucher, pagination.pageSize, globalFilter, dispatch]
  )

  const onExportFileCouponScanQr = useCallback(
    (fileType: string) => {
      setAnchorEl(null)
      mutationExport.mutate(
        {
          exportType: fileType,
          limit: pagination.pageSize,
          orderBy: 'createdAt',
          pageIndex: 0,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          sortBy: 'desc',
          dataSourceType: type === 'COUPON' ? 'COUPON' : 'SCAN_QR'
        },
        {
          onSuccess(response: any) {
            if (response) {
              const prefix = type === 'COUPON' ? 'history_coupon_presale_program' : 'history_scan_qr_presale_program'
              const fileName = `${prefix}.${fileType === 'CSV' ? 'csv' : 'xlsx'}`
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
    [mutationExport, pagination.pageSize, globalFilter, dispatch, type]
  )

  const onExportFile = useCallback((fileType: string) => {
    switch (type) {
      case 'VOUCHER':
        onExportFileVoucher(fileType)
        break
      case 'COUPON':
        onExportFileCouponScanQr(fileType)
        break
      case 'SCAN_QR':
        onExportFileCouponScanQr(fileType)
        break

      default:
        break
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetchHistory()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
          <>
            <Button
              color='secondary'
              disabled={mutationExport?.isLoading}
              startIcon={<FileUploadOutlined />}
              variant='outlined'
              onClick={handleDropdownOpen}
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
          </>
        )}
      </Box>
    )
  }, [mutationExport?.isLoading, onExportFile, anchorEl, refetchHistory, ability, router.pathname])

  const RenderMain = useMemo(() => {
    if (isLoading) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    }
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card sx={{ mt: '24px' }}>
          <CardHeader title='View Program History' />
          <MaterialReactTable
            columns={
              type === 'VOUCHER'
                ? columnHistoryVoucher
                : type === 'COUPON'
                ? columnHistoryCoupon
                : type === 'SCAN_QR'
                ? columnHistoryScanQr
                : []
            }
            data={dataHistory?.data || []}
            enableRowNumbers
            rowNumberMode='static'
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
            manualSorting
            enableStickyHeader
            enableStickyFooter
            muiToolbarAlertBannerProps={
              isError
                ? {
                    color: 'error',
                    children: 'Error loading data'
                  }
                : undefined
            }
            renderTopToolbarCustomActions={renderToolbar}
            onColumnFiltersChange={handleChangeColumnFilter}
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            positionToolbarAlertBanner='bottom'
            rowCount={dataHistory?.total ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </Card>
      </>
    )
  }, [
    type,
    dataHistory,
    isError,
    renderToolbar,
    handleChangeColumnFilter,
    columnFilters,
    handleChangeSearch,
    handleChangePagination,
    globalFilter,
    isLoading,
    pagination,
    isFetching
  ])

  return RenderMain
}

export default HistoryPresale
