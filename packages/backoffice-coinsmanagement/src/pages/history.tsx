import { useMemo, useState, useCallback, useContext } from 'react'
import {
  Box,
  Card,
  CardHeader,
  Grid,
  Typography,
  Tooltip,
  IconButton,
  Button,
  Menu,
  MenuItem,
  Divider,
  debounce,
  TextField
} from '@mui/material'
import MaterialReactTable from 'material-react-table'
import { PersonOutline, AttachMoney, Redeem, HourglassDisabled, Search } from '@mui/icons-material'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './columnTable'
import { useRouter } from 'next/router'
import { useGetCoinSummary, useGetListHistory, useGetDetailCoin, useExportFile } from '../hook'
import { Refresh, FileUploadOutlined } from '@mui/icons-material'
import { CoreUtilsNumbro } from '@backoffice/utils'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

type IProps = {
  coinID: string
}

export function History(props: IProps) {
  //props
  const { coinID } = props

  //query & mutation
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutationExport = useExportFile({ coinID })
  const { data: listCoinSummary } = useGetCoinSummary({ coinID })
  const ability = useContext(AbilityContext)

  //pagination
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [isDataSearch, setIsDataSearch] = useState<string>('')
  const [isDataSearchGo, setIsDataSearchGo] = useState<string>('')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const dataTable = useGetListHistory({
    columnFilters,
    globalFilter: isDataSearchGo,
    pagination,
    sorting,
    coinID
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable
  const { data: dataDetailCoin } = useGetDetailCoin({
    coinID: coinID
  })

  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const handleDropdownOpen = (event: React.SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }

  const handleDropdownClose = useCallback(
    (url?: string) => {
      if (url) {
        router.push(url)
      }
      setAnchorEl(null)
    },
    [router]
  )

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
              const fileName = `${dataDetailCoin?.data?.name}_coin_history.${type === 'CSV' ? 'csv' : 'xlsx'}`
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
    [mutationExport, pagination.pageSize, pagination.pageIndex, globalFilter, dataDetailCoin?.data?.name, dispatch]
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
                disabled={mutationExport?.isLoading}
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
        <Grid item xs={12} md={3}>
          <Box display='flex' alignItems='center' gap='1rem'>
            <TextField
              size='small'
              className='form-control'
              label='Search'
              fullWidth
              id='outlined-search'
              placeholder='Enter Search'
              onChange={e => {
                setIsDataSearch(e?.target?.value)
                if (!e?.target?.value) {
                  setIsDataSearchGo('')
                }
              }}
              value={isDataSearch}
            />
            <Button
              color='primary'
              sx={{ w: '40px', h: '40px' }}
              onClick={() => {
                setIsDataSearchGo(isDataSearch)
              }}
              startIcon={<Search />}
              variant='contained'
            ></Button>
          </Box>
        </Grid>
      </Box>
    )
  }, [
    ability,
    router.pathname,
    mutationExport?.isLoading,
    anchorEl,
    isDataSearch,
    refetch,
    handleDropdownClose,
    onExportFile
  ])

  const RenderBoxInfo = useMemo(() => {
    return (
      <>
        <Grid container spacing={5}>
          <Grid item xs={6} md={3}>
            <Card sx={{ p: '20px' }}>
              <Box
                sx={{
                  backgroundColor: '#ededff',
                  borderRadius: '8px',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <PersonOutline sx={{ color: '#666CFF' }} />
              </Box>
              <Typography variant='h6' sx={{ fontWeight: 500, mt: '24px' }}>
                {`${listCoinSummary?.data?.totalCustomer ?? 0}`}
              </Typography>
              <Typography variant='body2' sx={{ fontWeight: 500, mt: '4px', mb: '18px' }}>
                Total Customer
              </Typography>
              <Typography
                variant='caption'
                sx={{
                  fontWeight: 500,
                  fontSize: 12,
                  backgroundColor: '#edeff1',
                  borderRadius: 64,
                  py: 1,
                  px: 2,
                  marginTop: 10
                }}
              >
                Last 4 Month
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={6} md={3}>
            <Card sx={{ p: '20px' }}>
              <Box
                sx={{
                  backgroundColor: '#eefbe5',
                  borderRadius: '8px',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <AttachMoney sx={{ color: '#72E128' }} />
              </Box>
              <Typography variant='h6' sx={{ fontWeight: 500, mt: '24px' }}>
                {`${CoreUtilsNumbro.default.formatCurrency(listCoinSummary?.data?.totalEarning ?? 0)} Coins`}
              </Typography>
              <Typography variant='body2' sx={{ fontWeight: 500, mt: '4px', mb: '18px' }}>
                Total Earning
              </Typography>
              <Typography
                variant='caption'
                sx={{
                  fontWeight: 500,
                  fontSize: 12,
                  backgroundColor: '#edeff1',
                  borderRadius: 64,
                  py: 1,
                  px: 2,
                  marginTop: 10
                }}
              >
                Last 4 Month
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={6} md={3}>
            <Card sx={{ p: '20px' }}>
              <Box
                sx={{
                  backgroundColor: '#fff6e5',
                  borderRadius: '8px',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <Redeem sx={{ color: '#FDB528' }} />
              </Box>
              <Typography variant='h6' sx={{ fontWeight: 500, mt: '24px' }}>
                {`${CoreUtilsNumbro.default.formatCurrency(listCoinSummary?.data?.totalRedeem ?? 0)} Coins`}
              </Typography>
              <Typography variant='body2' sx={{ fontWeight: 500, mt: '4px', mb: '18px' }}>
                Total Redeem
              </Typography>
              <Typography
                variant='caption'
                sx={{
                  fontWeight: 500,
                  fontSize: 12,
                  backgroundColor: '#edeff1',
                  borderRadius: 64,
                  py: 1,
                  px: 2,
                  marginTop: 10
                }}
              >
                Last 4 Month
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={6} md={3}>
            <Card sx={{ p: '20px' }}>
              <Box
                sx={{
                  backgroundColor: '#ffeae9',
                  borderRadius: '8px',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <HourglassDisabled sx={{ color: '#FF4D49' }} />
              </Box>
              <Typography variant='h6' sx={{ fontWeight: 500, mt: '24px' }}>
                {`${listCoinSummary?.data?.totalExpired ?? 0} Coins`}
              </Typography>
              <Typography variant='body2' sx={{ fontWeight: 500, mt: '4px', mb: '18px' }}>
                Total Expired
              </Typography>
              <Typography
                variant='caption'
                sx={{
                  fontWeight: 500,
                  fontSize: 12,
                  backgroundColor: '#edeff1',
                  borderRadius: 64,
                  py: 1,
                  px: 2,
                  marginTop: 10
                }}
              >
                Last 4 Month
              </Typography>
            </Card>
          </Grid>
        </Grid>
      </>
    )
  }, [listCoinSummary?.data])

  const RenderTable = useMemo(() => {
    return (
      <>
        <Card sx={{ mt: '24px' }}>
          <CardHeader title='Details History' />
          <MaterialReactTable
            columns={columns}
            data={data?.data ?? []}
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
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
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            onSortingChange={setSorting}
            positionToolbarAlertBanner='bottom'
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableGlobalFilter={false}
            rowCount={data?.total ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </Card>
      </>
    )
  }, [
    isLoading,
    handleChangeSearch,
    handleChangePagination,
    data,
    isError,
    columnFilters,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    renderToolbar
  ])

  const RenderMain = useMemo(() => {
    return (
      <>
        {RenderBoxInfo}
        {RenderTable}
      </>
    )
  }, [RenderBoxInfo, RenderTable])
  return RenderMain
}

export default History
