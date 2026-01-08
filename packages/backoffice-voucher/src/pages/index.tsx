import { FC, useMemo, useState, useCallback, useContext } from 'react'
import moment from 'moment'
import columns from './column'
import { IListVoucher } from '../types'
import { useRouter } from 'next/router'
import * as Utils from '@backoffice/utils'
import { ModalDuplicate } from 'src/components'
import MaterialReactTable from 'material-react-table'
import type { PaginationState } from '@tanstack/react-table'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { Refresh, FileUploadOutlined, Search } from '@mui/icons-material'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { EXPORT, useGetListTable, useGetDetailVoucher, useAddVoucher } from '../hook'
import {
  Box,
  Button,
  Card,
  MenuItem,
  Tooltip,
  IconButton,
  Menu,
  Divider,
  debounce,
  Grid,
  TextField
} from '@mui/material'

const MainPage: FC<{}> = () => {
  //QUERY AND MUTATION
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutation = useAddVoucher()
  const ability = useContext(AbilityContext)
  const mutationExportEVoucher = EXPORT.useVoucherCode()
  const mutationExport = EXPORT.useListTable({ voucherID: '' })

  //GET DETAIL VOUCHER
  const [voucherSelected, setVoucherSelected] = useState<string>('')
  const { data: dataDetailVoucher } = useGetDetailVoucher({ voucherID: voucherSelected })

  //STATE
  const [isDataSearch, setIsDataSearch] = useState<string>('')
  const [isDataSearchGo, setIsDataSearchGo] = useState<string>('')
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const [isModalDuplicateOpen, setIsModalDuplicateOpen] = useState<boolean>(false)
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  //GET LIST TABLE
  const dataTable = useGetListTable({
    globalFilter: isDataSearchGo,
    pagination
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  //FUNCTIONS
  const togleModalDuplicate = useCallback(() => {
    setIsModalDuplicateOpen(prev => !prev)
  }, [])

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const onClickCoinDetail = useCallback(
    (row: IListVoucher) => {
      router.push(`/voucher/detail/${row.id}/${row.status}`)
    },
    [router]
  )

  const onClickDuplicateData = useCallback(
    (row: IListVoucher) => {
      setVoucherSelected(row?.id)
      togleModalDuplicate()
    },
    [togleModalDuplicate]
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

  const onSubmitDuplicate = useCallback(
    (val: string) => {
      try {
        mutation.mutate(
          {
            ...dataDetailVoucher?.data,
            voucherId: val,
            voucherName: `Copy Of ${dataDetailVoucher?.data?.voucherName}`,
            status: 'DRAFT',
            validFrom: moment(dataDetailVoucher?.data?.validFrom).format('YYYY-MM-DDTHH:mm'),
            validTo: moment(dataDetailVoucher?.data?.validTo).format('YYYY-MM-DDTHH:mm'),
            notifications: dataDetailVoucher?.data?.notifications?.map((e: any) => ({ ...e, id: null })),
            //FILTER MULTIPLE ID
            brands: dataDetailVoucher?.data?.brands.map((e: any) => e?.brand),
            outlets: dataDetailVoucher?.data?.outlets?.map((e: any) => e?.outlet),
            categoryOutlets: dataDetailVoucher?.data?.categoryOutlets?.map((e: any) => e?.categoryOutlet),
            categoryGroups: dataDetailVoucher?.data?.categoryGroups?.map((e: any) => e?.categoryGroup),
            categoryGenerals: dataDetailVoucher?.data?.categoryGenerals?.map((e: any) => e?.categoryGeneral),
            products: dataDetailVoucher?.data?.products?.map((e: any) => e?.product),
            tiers: dataDetailVoucher?.data?.tiers.map((e: any) => e?.tier?.id),
            customerGroups: dataDetailVoucher?.data?.customerGroups.map((e: any) => e?.customerGroup),
            excludeCustomerGroups: dataDetailVoucher?.data?.excludeCustomerGroups?.map(
              (e: any) => e?.excludeCustomerGroup
            )
          },
          {
            onSuccess(data: any) {
              if (data) {
                refetch()
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Duplicate Voucher'
                  })
                )
                togleModalDuplicate()
              }
            },
            onError(err) {
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [dataDetailVoucher?.data, dispatch, mutation, refetch, togleModalDuplicate]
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
              const fileName = `voucher_list.${type === 'CSV' ? 'csv' : 'xlsx'}`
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
    [mutationExport, pagination.pageSize, pagination.pageIndex, globalFilter, dispatch]
  )

  const onExportFileEVoucher = useCallback(
    (row: IListVoucher) => {
      mutationExportEVoucher.mutate(
        {
          voucherID: row?.id,
          exportType: 'CSV',
          limit: pagination.pageSize,
          orderBy: 'createdAt',
          pageIndex: pagination.pageIndex,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          sortBy: 'desc'
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `evoucher_${row?.voucherName}.csv`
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
    [dispatch, globalFilter, mutationExportEVoucher, pagination.pageIndex, pagination.pageSize]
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
          {ability?.can('MANAGE', router.pathname) && (
            <>
              <Button
                disabled={mutationExport?.isLoading}
                color='secondary'
                startIcon={<FileUploadOutlined />}
                variant='outlined'
                onClick={e => setAnchorEl(e.currentTarget)}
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
          {ability?.can('MANAGE', router.pathname) && (
            <Button
              color='primary'
              onClick={() => {
                router.push(`/voucher/add`)
              }}
              variant='contained'
            >
              Add Voucher
            </Button>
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
  }, [ability, router, mutationExport?.isLoading, anchorEl, isDataSearch, refetch, onExportFile])

  const RenderMain = useMemo(() => {
    return (
      <Card>
        <MaterialReactTable
          columns={columns(
            onClickCoinDetail,
            onExportFileEVoucher,
            onClickDuplicateData,
            mutationExportEVoucher?.isLoading,
            ability?.can('MANAGE', router.pathname)
          )}
          data={data?.data ?? []} //data is undefined on first render
          enableRowNumbers
          rowNumberMode='static'
          initialState={{
            showColumnFilters: false,
            density: 'compact',
            columnVisibility: { duplicate: ability?.can('MANAGE', router.pathname) }
          }}
          manualPagination
          enableSorting={false}
          enableStickyHeader
          manualSorting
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
          enableHiding={false}
          enableDensityToggle={false}
          enableFullScreenToggle={false}
          enableGlobalFilter={false}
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
        <ModalDuplicate
          isModalDuplicateOpen={isModalDuplicateOpen}
          togleModalDuplicate={togleModalDuplicate}
          onSubmitDuplicate={onSubmitDuplicate}
        />
      </Card>
    )
  }, [
    onClickCoinDetail,
    onExportFileEVoucher,
    onClickDuplicateData,
    mutationExportEVoucher?.isLoading,
    data?.data,
    data?.total,
    ability,
    router.pathname,
    isError,
    renderToolbar,
    handleChangeSearch,
    handleChangePagination,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    isModalDuplicateOpen,
    togleModalDuplicate,
    onSubmitDuplicate
  ])

  return RenderMain
}

export default MainPage
