import { useMemo, useCallback, useState, useContext } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
//mui
import {
  Box,
  Card,
  Tooltip,
  CardHeader,
  IconButton,
  Typography,
  Breadcrumbs,
  debounce,
  Button,
  Dialog,
  DialogTitle,
  DialogActions,
  TextField,
  Autocomplete,
  Grid
} from '@mui/material'
import { Refresh, NavigateNext, Search } from '@mui/icons-material'
//third party
import MaterialReactTable from 'material-react-table'
//components
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import columnsWinner from './columnWinner'
import columnsCustomerWinner from './columnCustomerWinner'
import { ModalDelete, ModalImportFile } from 'src/components'
//hook
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useGetListCustomerCoupon, useGetListInputWinner, useImportInputWinner, useInputWinner } from '../hooks'
//types
import { IListCustomerCoupon } from 'src/types'
import type { PaginationState, ColumnFiltersState, SortingState } from '@tanstack/react-table'

import * as Utils from '@backoffice/utils'
import useDeleteWinner from 'src/hooks/useDeleteWinner'

type IProps = {
  tokenId: string
}

const WinnerPresale = (props: IProps) => {
  const { tokenId } = props

  const router = useRouter()
  const { presaleId } = router.query

  const mutationDelete = useDeleteWinner()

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

  const mutationSubmitFile = useImportInputWinner()
  const mutationInputWinner = useInputWinner()

  const [selectedCustomer, setSelectedCustomer] = useState<any>({})
  const [selectedCustomerRow, setSelectedCustomerRow] = useState<any>([])

  const [linkDocument, setLinkDocument] = useState<any>(null)

  const [openModalSelectCustomer, setOpenModalSelectCustomer] = useState(false)
  const handleOpenModalSelectCustomer = useCallback(() => setOpenModalSelectCustomer(true), [])
  const handleCloseModalSelectCustomer = useCallback(() => {
    setSelectedCustomerRow([])
    setOpenModalSelectCustomer(false)
    setSelectedCustomer({})
    setColumnFiltersCustomer([])
    setGlobalFilterCustomer('')
    setSortingCustomer([])
    setPaginationCustomer({
      pageIndex: 0,
      pageSize: 10
    })
  }, [])

  const [openModalConfirm, setOpenModalConfirm] = useState(false)
  const handleOpenModalConfirm = useCallback(() => setOpenModalConfirm(true), [])
  const handleCloseModalConfirm = useCallback(() => setOpenModalConfirm(false), [])

  const [openModalImport, setOpenModalImport] = useState(false)
  const toggleModalImport = useCallback(() => {
    setOpenModalImport((prev: boolean) => !prev)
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
              label: customer?.couponCode + ' - ' + customer?.memberName || '-',
              value: customer.id,
              couponCode: customer?.couponCode,
              memberCode: customer?.memberCode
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

  const dataTable = useGetListInputWinner({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    id: tokenId
  })

  const {
    data: dataTableData,
    isError: dataTableIsError,
    isFetching: dataTableIsFetching,
    isLoading: dataTableIsLoading,
    refetch: dataTableRefetch
  } = dataTable

  const customerCouponList = useGetListCustomerCoupon({
    columnFilters: columnFiltersCustomer,
    globalFilter: isDataSearchGo,
    pagination: paginationCustomer,
    sorting: sortingCustomer,
    id: tokenId
  })

  const {
    data: customerCouponListData,
    isError: customerCouponListIsError,
    isFetching: customerCouponListIsFetching,
    isLoading: customerCouponListIsLoading,
    refetch: customerCouponListRefetch
  } = customerCouponList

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
        setGlobalFilterCustomer(value)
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
          presaleProgramId: tokenId,
          idUrl: linkDocument?.data?.data?.id
        },
        {
          onSuccess(data: any) {
            if (data?.status === 200) {
              toggleModalImport()
              dataTableRefetch()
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
  }, [dispatch, mutationSubmitFile, tokenId, toggleModalImport, dataTableRefetch, linkDocument])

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

  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const [winnerSelected, setWinnerSelected] = useState<string>('')

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const toggleModalDeleteProduct = useCallback(
    (data: IListCustomerCoupon) => {
      setWinnerSelected(data?.id)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )

  const onDeleteData = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          winnerId: winnerSelected
        },
        {
          onSuccess(data) {
            if (data) {
              toggleModalDelete()
              dataTableRefetch()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete Winner'
                })
              )
            }
          },
          onError(err: any) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: err?.response?.data?.message ?? 'Failed Delete Winner'
              })
            )
          }
        }
      )
    } catch (err: any) {
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'error',
          msg: err?.response?.data?.message ?? 'Failed Delete Winner'
        })
      )
    }
  }, [dispatch, mutationDelete, toggleModalDelete, winnerSelected, dataTableRefetch])

  const renderToolbarCustomerCouponList = useCallback(() => {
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
          <IconButton onClick={() => customerCouponListRefetch()}>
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
  }, [customerCouponListRefetch, isDataSearch])

  const RenderTable = useMemo(() => {
    return (
      <>
        <Card sx={{ marginTop: 5 }}>
          <CardHeader
            title='Input Winner'
            subheader={
              <Typography variant='subtitle1' color='text.secondary'>
                Dine & Save
              </Typography>
            }
          />
          <MaterialReactTable
            columns={columnsWinner(toggleModalDeleteProduct, ability?.can('MANAGE', router.pathname))}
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
          <ModalDelete
            isModalDeleteOpen={openModalDelete}
            toggleModalDelete={toggleModalDelete}
            handleDeleteData={onDeleteData}
          />
        </Card>
      </>
    )
  }, [
    toggleModalDeleteProduct,
    ability,
    router.pathname,
    openModalDelete,
    toggleModalDelete,
    onDeleteData,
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

  const customerList = useMemo(() => {
    const customerIds = Object?.keys(selectedCustomer)
    const optionAdded = customerIds
      ?.map(customerId => {
        return customerCouponListData?.data?.map((customer: IListCustomerCoupon) => {
          if (customer?.id === customerId) {
            return {
              label: customer?.couponCode + ' - ' + customer?.memberName || '-',
              value: customer?.id || '-'
            }
          }
          return undefined
        })
      })
      ?.flat()
      ?.filter(item => item !== undefined)

    return optionAdded ?? []
  }, [selectedCustomer, customerCouponListData?.data])

  const handleInputWinner = useCallback(() => {
    const bodyPayload = selectedCustomerRow.map((row: any) => ({
      couponCode: row?.couponCode,
      memberCode: row?.memberCode
    }))

    try {
      mutationInputWinner.mutate(
        {
          id: tokenId,
          params: bodyPayload
        },
        {
          onSuccess(data: any) {
            if (data?.status === 200) {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Input Winner'
                })
              )
              dataTableRefetch()
              handleCloseModalConfirm()
              handleCloseModalSelectCustomer()
            }
          },
          onError(err: any) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: err?.response?.data?.message ?? 'Failed Input Winner'
              })
            )
          }
        }
      )
    } catch (error) {
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'error',
          msg: 'Failed Input Winner'
        })
      )
    }
  }, [
    selectedCustomerRow,
    mutationInputWinner,
    tokenId,
    dispatch,
    dataTableRefetch,
    handleCloseModalConfirm,
    handleCloseModalSelectCustomer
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
          Add Winner
        </Button>

        <Dialog open={openModalConfirm} onClose={handleCloseModalConfirm} fullWidth>
          <Box
            sx={{ padding: 8, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItem: 'center' }}
          >
            <h2 id='child-modal-title'>Input Winner to selected customers?</h2>
            <p id='child-modal-description'>
              If you select, the winner will be seen at Fooma from the program selected. You can remove it later.
            </p>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', mt: '1rem' }}>
              <Button variant='text' onClick={handleCloseModalConfirm} disabled={mutationInputWinner.isLoading}>
                Check Again
              </Button>
              <Button
                variant='contained'
                color='primary'
                onClick={handleInputWinner}
                disabled={mutationInputWinner?.isLoading}
              >
                Add Winner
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
    handleInputWinner,
    selectedCustomer,
    mutationInputWinner.isLoading
  ])

  const breadcrumbs = useMemo(() => {
    return [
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
      <Link passHref href={`/token/presale/${presaleId}`}>
        <Typography key='3' sx={{ cursor: 'pointer' }}>
          Presale
        </Typography>
      </Link>,
      <Typography key='4' fontWeight='500'>
        Winner
      </Typography>
    ]
  }, [presaleId])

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
            columns={columnsCustomerWinner}
            data={
              customerCouponListData?.data?.map((customer: IListCustomerCoupon) => ({
                ...customer,
                checked: !!selectedCustomer[customer.id as string]
              })) ?? []
            }
            manualFiltering
            muiTableBodyRowProps={({ row }) => ({
              selected: selectedCustomer[row.original.id as string],
              onClick: () => handleRowClick(row)
            })}
            getRowId={row => row?.id as string}
            enableRowNumbers
            renderTopToolbarCustomActions={renderToolbarCustomerCouponList}
            onRowSelectionChange={setSelectedCustomer}
            enableSorting={false}
            manualPagination
            manualSorting
            enableStickyHeader
            enableStickyFooter
            muiToolbarAlertBannerProps={
              customerCouponListIsError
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
            rowCount={customerCouponListData?.total ?? 0}
            state={{
              columnFilters: columnFiltersCustomer,
              globalFilter: globalFilterCustomer,
              pagination: paginationCustomer,
              isLoading: customerCouponListIsLoading,
              showAlertBanner: customerCouponListIsError,
              showProgressBars: customerCouponListIsFetching,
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
    columnFiltersCustomer,
    globalFilterCustomer,
    paginationCustomer,
    sortingCustomer,
    handleCloseModalSelectCustomer,
    renderToolbarCustomerCouponList,
    ConfirmDialogModal,
    customerCouponListIsLoading,
    openModalSelectCustomer,
    selectedCustomer,
    customerCouponListData?.data,
    customerCouponListData?.total,
    customerCouponListIsError,
    customerCouponListIsFetching,
    handleChangeColumnFilterCustomer,
    handleChangeSearchCustomer,
    handleChangePaginationCustomer
  ])

  const RenderModalUploadCustomer = useMemo(() => {
    return (
      <ModalImportFile
        openModal={openModalImport}
        toggle={toggleModalImport}
        linkDocument={linkDocument}
        setLinkDocument={setLinkDocument}
        submitFile={submitFile}
      />
    )
  }, [openModalImport, toggleModalImport, linkDocument, setLinkDocument, submitFile])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        {RenderTable}
        {RenderModalSelectCustomer}
        {RenderModalUploadCustomer}
      </>
    )
  }, [RenderTable, RenderModalSelectCustomer, RenderModalUploadCustomer])
  return RenderMain
}

export default WinnerPresale
