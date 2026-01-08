//*  React Import */
import { useMemo, useState, useCallback, useContext } from 'react'

//*  MUI Import */
import {
  Box,
  Card,
  CardHeader,
  Tooltip,
  IconButton,
  Button,
  debounce,
  Typography,
  Dialog,
  DialogTitle,
  DialogActions,
  Autocomplete,
  TextField,
  Grid
} from '@mui/material'
import { MaterialReactTable } from 'material-react-table'
import { Refresh, Search } from '@mui/icons-material'

//*  Local Import */
import { useRouter } from 'next/router'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './columnInject'
import columnsInjectForCust from './columnCustomerForInject'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { ModalImportFile } from 'src/components'
import { size } from 'lodash'
//*  Types Import */
import { IListCustomerList } from 'src/types'

//*  Hooks Import */
import {
  useGetDetailPOSVoucher,
  useGetListCustomer,
  useGetListInjectVoucher,
  useImportInjectVoucher,
  useManualInjectVoucher
} from '../hook'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'

type IProps = {
  id: string
  status: string
}

export function InjectVoucher(props: IProps) {
  const { id } = props

  const router = useRouter()
  const ability = useContext(AbilityContext)
  const dispatch = useAppDispatch()

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [isDataSearch, setIsDataSearch] = useState<string>('')
  const [isDataSearchGo, setIsDataSearchGo] = useState<string>('')
  const [columnFiltersCustomer, setColumnFiltersCustomer] = useState<ColumnFiltersState>([])
  const [globalFilterCustomer, setGlobalFilterCustomer] = useState<string>('')
  const [sortingCustomer, setSortingCustomer] = useState<SortingState>([])

  const [linkDocument, setLinkDocument] = useState<any>(null)

  const mutationSubmitFile = useImportInjectVoucher()
  const mutationManualInject = useManualInjectVoucher()
  const { data: dataDetail } = useGetDetailPOSVoucher({ id })

  const [selectedCustomer, setSelectedCustomer] = useState<any>({})
  const [selectedCustomerRow, setSelectedCustomerRow] = useState<any>([])

  const [openModalSelectCustomer, setOpenModalSelectCustomer] = useState(false)
  const handleOpenModalSelectCustomer = useCallback(() => setOpenModalSelectCustomer(true), [])
  const handleCloseModalSelectCustomer = useCallback(() => {
    setSelectedCustomerRow([])
    setOpenModalSelectCustomer(false)
    setSelectedCustomer({})
    setColumnFiltersCustomer([])
    setGlobalFilterCustomer('')
    setSortingCustomer([])
  }, [])

  const [openModalConfirm, setOpenModalConfirm] = useState(false)
  const handleOpenModalConfirm = useCallback(() => setOpenModalConfirm(true), [])
  const handleCloseModalConfirm = useCallback(() => setOpenModalConfirm(false), [])

  const [openModalImport, setOpenModalImport] = useState(false)

  const toggleModalImport = useCallback(() => {
    setOpenModalImport(prev => !prev)
    setLinkDocument(null)
  }, [])

  const handleRowClick = useCallback(
    (row: any) => {
      const customer = row.original
      const isRowSelected = selectedCustomer[customer.id]
      setSelectedCustomerRow((prev: any) => {
        if (isRowSelected) {
          return prev.filter((item: any) => item.value !== customer.id)
        } else {
          return [
            ...prev,
            {
              label: customer?.memberCode + ' - ' + customer?.name || '-',
              value: customer.id
            }
          ]
        }
      })
      setSelectedCustomer((prev: any) => ({
        ...prev,
        [customer.id]: !isRowSelected
      }))
    },
    [selectedCustomer]
  )

  const defaultPagination = {
    pageIndex: 0,
    pageSize: 10
  }

  const [pagination, setPagination] = useState<PaginationState>(defaultPagination)
  const [cachePagination, setCachePagination] = useState<PaginationState>(defaultPagination)

  const [paginationCustomer, setPaginationCustomer] = useState<PaginationState>(defaultPagination)
  const [cachePaginationCustomer, setCachePaginationCustomer] = useState<PaginationState>(defaultPagination)

  const dataTable = useGetListInjectVoucher({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    id
  })

  const {
    data: dataTableData,
    isError: dataTableIsError,
    isFetching: dataTableIsFetching,
    isLoading: dataTableIsLoading,
    refetch: dataTableRefetch
  } = dataTable

  const customerListInjectVoucher = useGetListCustomer({
    columnFilters: columnFiltersCustomer,
    globalFilter: isDataSearchGo,
    pagination: paginationCustomer,
    sorting: sortingCustomer
  })

  const {
    data: customerListData,
    isError: customerListIsError,
    isFetching: customerListIsFetching,
    isLoading: customerListIsLoading,
    refetch: customerListRefetch
  } = customerListInjectVoucher

  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const handleChangePaginationCustomer = useCallback((value: any) => {
    setPaginationCustomer(value)
    setCachePaginationCustomer(value)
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

  const handleChangeColumnFilter = useCallback(
    (value: any) => {
      debouncedResults(() => {
        setColumnFilters(value)
      })
    },
    [debouncedResults]
  )

  const handleChangeSearchCustomer = useCallback(
    (value: string) => {
      debouncedResults(() => {
        if (!value) {
          setPaginationCustomer(cachePaginationCustomer)
        } else {
          setPaginationCustomer({
            pageIndex: 0,
            pageSize: cachePaginationCustomer.pageSize
          })
        }
        var mobPhone = size(value) > 2 ? value?.replace(/^0+/, '') : ''
        setGlobalFilterCustomer(mobPhone.replace(/[-]/g, ''))
      })
    },
    [debouncedResults, cachePaginationCustomer]
  )

  const handleChangeColumnFilterCustomer = useCallback(
    (value: any) => {
      debouncedResults(() => {
        setColumnFiltersCustomer(value)
      })
    },
    [debouncedResults]
  )

  const submitFile = useCallback(() => {
    try {
      mutationSubmitFile.mutate(
        {
          posVoucherId: dataDetail?.data?.id,
          eventId: dataDetail?.data?.eventId,
          idUrl: linkDocument?.data?.data?.id
        },
        {
          onSuccess(data: any) {
            if (data?.status === 200) {
              dataTableRefetch()
              toggleModalImport()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Upload File'
                })
              )
            }
          },
          onError() {
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Failed Upload File'
            })
          }
        }
      )
    } catch (error) {
      Utils.utilActions.UtilsShowAlert({
        type: 'error',
        msg: 'Failed Upload File'
      })
    }
  }, [
    dataTableRefetch,
    toggleModalImport,
    dataDetail?.data?.id,
    dataDetail?.data?.eventId,
    linkDocument?.data?.data?.id,
    dispatch,
    mutationSubmitFile
  ])

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => dataTableRefetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
          <Button color='primary' onClick={handleOpenModalSelectCustomer} variant='contained'>
            Add Customer
          </Button>
        )}
        {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
          <Button color='secondary' variant='outlined' onClick={toggleModalImport}>
            Upload Customer
          </Button>
        )}
      </Box>
    )
  }, [handleOpenModalSelectCustomer, ability, router.pathname, dataTableRefetch, toggleModalImport])

  const renderToolbarCustomerList = useCallback(() => {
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
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => customerListRefetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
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
  }, [customerListRefetch, isDataSearch])

  const RenderTable = useMemo(() => {
    return (
      <>
        <Card sx={{ marginTop: 5 }}>
          <CardHeader
            title='Inject Voucher'
            subheader={
              <Typography variant='subtitle1' color='text.secondary'>
                Voucher First Transaction 2023
              </Typography>
            }
          />
          <MaterialReactTable
            columns={columns}
            data={dataTableData?.data ?? []}
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            enableRowNumbers
            enableSorting={false}
            manualPagination
            manualSorting
            enableStickyHeader
            enableStickyFooter
            muiToolbarAlertBannerProps={
              dataTableIsError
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
            onSortingChange={setSorting}
            positionToolbarAlertBanner='bottom'
            rowCount={dataTableData?.total ?? 0}
            state={{
              columnFilters,
              globalFilter,
              pagination,
              isLoading: dataTableIsLoading,
              showAlertBanner: dataTableIsError,
              showProgressBars: dataTableIsFetching,
              sorting
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </Card>
      </>
    )
  }, [
    dataTableIsLoading,
    dataTableData?.data,
    dataTableData?.total,
    dataTableIsError,
    handleChangeSearch,
    handleChangeColumnFilter,
    handleChangePagination,
    columnFilters,
    globalFilter,
    pagination,
    dataTableIsFetching,
    sorting,
    renderToolbar
  ])

  const handleInjectVoucher = useCallback(() => {
    const customerIds = Object.keys(selectedCustomer)

    try {
      mutationManualInject.mutate(
        {
          posVoucherId: dataDetail?.data?.id,
          userIds: customerIds,
          eventId: dataDetail?.data?.eventId
        },
        {
          onSuccess(data: any) {
            if (data?.status === 200) {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Inject Voucher'
                })
              )
              dataTableRefetch()
              handleCloseModalConfirm()
              handleCloseModalSelectCustomer()
            }
          },
          onError(error: any) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: error?.response?.data?.message ?? 'Failed Inject Voucher'
              })
            )
          }
        }
      )
    } catch (error) {
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'error',
          msg: 'Failed Inject Voucher'
        })
      )
    }
  }, [
    handleCloseModalConfirm,
    handleCloseModalSelectCustomer,
    dispatch,
    dataDetail?.data?.id,
    dataDetail?.data?.eventId,
    selectedCustomer,
    mutationManualInject,
    dataTableRefetch
  ])

  const ConfirmDialogModal = useMemo(() => {
    return (
      <>
        <Button
          variant='contained'
          color='primary'
          onClick={handleOpenModalConfirm}
          disabled={Object.keys(selectedCustomer).length === 0}
        >
          Inject
        </Button>

        <Dialog open={openModalConfirm} onClose={handleCloseModalConfirm} fullWidth>
          <Box
            sx={{ padding: 8, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItem: 'center' }}
          >
            <h2 id='child-modal-title'>Inject voucher to selected customers?</h2>
            <p id='child-modal-description'>
              If you inject, the voucher will be added to the customer’s account. You can remove it later.
            </p>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', mt: '1rem' }}>
              <Button variant='text' onClick={handleCloseModalConfirm} disabled={mutationManualInject.isLoading}>
                Check Again
              </Button>
              <Button
                variant='contained'
                color='primary'
                onClick={handleInjectVoucher}
                disabled={mutationManualInject?.isLoading}
              >
                Inject
              </Button>
            </Box>
          </Box>
        </Dialog>
      </>
    )
  }, [
    handleOpenModalConfirm,
    handleCloseModalConfirm,
    openModalConfirm,
    handleInjectVoucher,
    selectedCustomer,
    mutationManualInject.isLoading
  ])

  const RenderModalSelectCustomer = useMemo(() => {
    return (
      <Dialog open={openModalSelectCustomer} onClose={handleCloseModalSelectCustomer} maxWidth='lg' fullWidth>
        <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
          <Typography variant='h6' component='span'>
            Select Customer
          </Typography>
        </DialogTitle>
        <Box
          sx={{
            display: 'flex',
            paddingX: '2rem',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItem: 'center',
            rowGap: '1rem'
          }}
        >
          <MaterialReactTable
            columns={columnsInjectForCust}
            data={
              customerListData?.data?.map((customer: IListCustomerList) => ({
                ...customer,
                checked: !!selectedCustomer[customer.id as string]
              })) || []
            }
            manualFiltering
            muiTableBodyRowProps={({ row }) => ({
              selected: selectedCustomer[row.original.id as string],
              onClick: () => handleRowClick(row)
            })}
            enableRowNumbers
            renderTopToolbarCustomActions={renderToolbarCustomerList}
            enableSorting={false}
            manualPagination
            manualSorting
            enableStickyHeader
            enableStickyFooter
            muiToolbarAlertBannerProps={
              customerListIsError
                ? {
                    color: 'error',
                    children: 'Error loading data'
                  }
                : undefined
            }
            onColumnFiltersChange={handleChangeColumnFilterCustomer}
            onGlobalFilterChange={handleChangeSearchCustomer}
            onPaginationChange={handleChangePaginationCustomer}
            onSortingChange={setSortingCustomer}
            positionToolbarAlertBanner='bottom'
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableGlobalFilter={false}
            rowCount={customerListData?.total ?? 0}
            state={{
              columnFilters: columnFiltersCustomer,
              globalFilter: globalFilterCustomer,
              pagination: paginationCustomer,
              isLoading: customerListIsLoading,
              showAlertBanner: customerListIsError,
              showProgressBars: customerListIsFetching,
              sorting: sortingCustomer,
              rowSelection: selectedCustomer
            }}
            muiTableContainerProps={{ sx: { maxHeight: '80vh' } }}
          />
          <Autocomplete
            multiple
            fullWidth
            id='combo-box-demo'
            options={[]}
            disabled={selectedCustomerRow?.length === 0}
            onChange={(_, newValue: any) => {
              setSelectedCustomerRow(newValue)
              let _value = newValue?.map((item: any) => item?.value)
              let obj: any = {}
              _value.forEach((element: string) => {
                obj[element] = true
              })
              setSelectedCustomer(obj)
            }}
            noOptionsText=''
            value={selectedCustomerRow as any[]}
            getOptionLabel={(options: any) => options?.label}
            renderInput={params => (
              <TextField
                {...params}
                className='form-control'
                placeholder='Added customer'
                size='small'
                label='Added customer'
              />
            )}
          />
        </Box>
        <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: '1rem', mt: '1rem' }}>
            <Button variant='text' onClick={handleCloseModalSelectCustomer}>
              Close
            </Button>
            {ConfirmDialogModal}
          </Box>
        </DialogActions>
      </Dialog>
    )
  }, [
    handleRowClick,
    selectedCustomerRow,
    handleCloseModalSelectCustomer,
    columnFiltersCustomer,
    globalFilterCustomer,
    paginationCustomer,
    sortingCustomer,
    renderToolbarCustomerList,
    ConfirmDialogModal,
    customerListIsLoading,
    openModalSelectCustomer,
    selectedCustomer,
    customerListData?.data,
    customerListData?.total,
    customerListIsError,
    customerListIsFetching,
    handleChangeColumnFilterCustomer,
    handleChangeSearchCustomer,
    handleChangePaginationCustomer
  ])

  const RenderModalUploadCustomer = useMemo(() => {
    return (
      <ModalImportFile
        openModal={openModalImport}
        toggle={toggleModalImport}
        setLinkDocument={setLinkDocument}
        linkDocument={linkDocument}
        submitFile={submitFile}
      />
    )
  }, [submitFile, openModalImport, toggleModalImport, linkDocument, setLinkDocument])

  const RenderMain = useMemo(() => {
    return (
      <>
        {RenderTable}
        {RenderModalSelectCustomer}
        {RenderModalUploadCustomer}
      </>
    )
  }, [RenderTable, RenderModalSelectCustomer, RenderModalUploadCustomer])
  return RenderMain
}

export default InjectVoucher
