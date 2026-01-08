/* React Imports */
import React, { FC, useEffect, useState, useCallback } from 'react'

/* MUI Imports */
import { Breadcrumbs, Typography, Card, CardHeader, Stack, Grid, Box, Chip, CardContent } from '@mui/material'
import { NavigateNext, FileUploadOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */
import MaterialReactTable from 'material-react-table'
import { useGetDetail, usePutAuthorized, usePutWithdraw, useGetExportData, usePostPickIdDetailTable } from 'src/hooks'
import { useForm } from 'react-hook-form'
import dayjs from 'dayjs'
import { CoreUtilsNumbro } from '@backoffice/utils'
import columnInventories from 'src/helpers/columnInventories'
import { ModalSubmit } from 'src/components'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'

/* NEXT Imports */
import Link from 'next/link'
import { useRouter } from 'next/router'

/* Types Import */
import type { PaginationState, SortingState, ColumnFiltersState, RowSelectionState } from '@tanstack/react-table'
import { ITypeInventoriesDetail } from 'src/types'

interface IProps {
  inventoryAdjustmentId: string
}

interface IForm {
  productList: ITypeInventoriesDetail[]
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/stock-variance' color='error'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Inventory Adjustment
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Stock Variance
  </Typography>
]

type StateModalAuthorize = {
  title: string
  variantBtn: 'outlined' | 'contained'
  variantBtnRight: 'outlined' | 'contained'
  rightBtn: string
  onClickMain: () => void
  openModal: boolean
}

const ProcessPage: FC<IProps> = props => {
  /* Params */
  const { inventoryAdjustmentId } = props

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()

  /* States */
  const [isAuthorized, setAuthorized] = useState<boolean>(false)
  const [isWithdraw, setWithdraw] = useState<boolean>(false)
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
  const [modalState, setModalState] = useState<StateModalAuthorize>({
    openModal: false,
    title: '',
    variantBtn: 'outlined',
    variantBtnRight: 'outlined',
    rightBtn: '',
    onClickMain() {}
  })

  /* Stores */
  const { setValue } = useForm<IForm>({
    defaultValues: {
      productList: []
    }
  })

  /* Queries */
  const dataTable = useGetDetail({ inventoryAdjustmentId, columnFilters, pagination, sorting })
  const { data, isSuccess, isError, isLoading, refetch } = dataTable

  /* Mutations */
  const { mutate: mutationAuthorized, isLoading: loadingAuthorized } = usePutAuthorized()
  const { mutate: mutationWithdraw, isLoading: loadingWithdraw } = usePutWithdraw()
  const { mutate: mutationExport, isLoading: loadingExportData } = useGetExportData()
  const { mutateAsync: mutationPick, isLoading: isLoadingPick } = usePostPickIdDetailTable({
    columnFilters,
    inventoryAdjustmentId
  })

  /** Vars */
  const isHasExpiredDate = isSuccess ? data?.isHasExpiredDate : false
  const isWarehouseAccount = isSuccess ? data?.persona === 'WAREHOUSE' : false

  /* Side Effects */
  useEffect(() => {
    if (isSuccess && data) {
      setValue('productList', data?.data)
      setAuthorized(data?.status === 'AUTHORIZED')
      setWithdraw(data?.status === 'WITHDRAW')
    }
  }, [data, isSuccess, setValue])

  /* Functions */
  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const onSubmitWithdraw = () => {
    const payload = {
      inventoryAdjustmentProductInventoryList: Object.keys(rowSelection)
    }

    mutationWithdraw(payload, {
      onSuccess(data) {
        if (data) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Stock Successfully Withdraw'
            })
          )
          setRowSelection({})
          setModalState({
            openModal: false,
            title: '',
            variantBtn: 'outlined',
            variantBtnRight: 'outlined',
            rightBtn: '',
            onClickMain() {}
          })
          refetch()
        }
      },
      onError(error) {
        console.log('err>>response>>submit', error)
      }
    })
  }

  const onSubmitAuthroized = () => {
    mutationAuthorized(inventoryAdjustmentId, {
      onSuccess(data) {
        if (data) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Stock Successfully Authorized'
            })
          )
          refetch()
          setModalState({
            openModal: false,
            title: '',
            variantBtn: 'outlined',
            variantBtnRight: 'outlined',
            rightBtn: '',
            onClickMain() {}
          })
        }
      },
      onError(error) {
        console.log('err>>response>>submit', error)
      }
    })
  }

  const onClickWithdraw = () => {
    setModalState({
      ...modalState,
      title: 'Confirm withdraw data of the selected item from stock variance?',
      variantBtn: 'contained',
      variantBtnRight: 'outlined',
      rightBtn: 'Withdraw',
      onClickMain() {
        onSubmitWithdraw()
      },
      openModal: true
    })
  }

  const onClickAuthorize = () => {
    setModalState({
      ...modalState,
      title: 'Confirm authorization of stock variance?',
      variantBtn: 'outlined',
      variantBtnRight: 'contained',
      rightBtn: 'Authorize',
      onClickMain() {
        onSubmitAuthroized()
      },
      openModal: true
    })
  }

  const handleExportTableList = useCallback(() => {
    const payload = {
      inventoryAdjustmentId: inventoryAdjustmentId
    }
    mutationExport(payload, {
      onSuccess: data => {
        const fileName = `STOCK-VARIANCE_${dayjs().format('YYYY-MM-DD')}.xls`
        const url = window.URL.createObjectURL(new Blob([data]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', fileName)
        document.body.appendChild(link)
        link.click()
        link.remove()
      },
      onError: err =>
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: err.message
          })
        )
    })
  }, [dispatch, inventoryAdjustmentId, mutationExport])

  const onHandleBack = () => {
    router.back()
  }

  /* Render Functions */
  const renderStatus = (status: string) => {
    const lowerCase = status.toLocaleLowerCase()
    switch (lowerCase) {
      case 'new':
        return <Chip size='small' label='New' color='info' />
      case 'draft':
        return <Chip size='small' label='Draft' color='primary' />
      case 'withdraw':
        return <Chip size='small' label='Withdraw' color='error' />
      case 'authorized':
        return <Chip size='small' label='Authorized' color='success' />
      default:
        return <Chip size='small' label={status} color='secondary' />
    }
  }

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title={`Stock Variance: ${data?.inventoryAdjustmentNumber || '-'} `}
          action={
            <LoadingButton
              loading={loadingExportData}
              color='secondary'
              startIcon={<FileUploadOutlined />}
              onClick={handleExportTableList}
              variant='outlined'
            >
              Export
            </LoadingButton>
          }
        />
        <CardContent>
          <form>
            <Grid container columnSpacing={2} rowSpacing={4} sx={{ mb: 7 }}>
              <Grid item xs={12} md={5}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Warehouse Name</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{data?.warehouse.masterWarehouseName || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box display='flex' gap={2}>
                  <Box minWidth='180px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Status</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{isSuccess && renderStatus(data?.status)}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={5}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Date</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  {data?.date ? dayjs(data.date).format('DD MMM YYYY') : '-'}
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box display='flex' gap={2}>
                  <Box minWidth='180px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Total Value Variance</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>
                    {`Rp. ${CoreUtilsNumbro.default.formatCurrency(data?.totalValueVariance.toString() || '-')}`}
                  </Typography>
                </Box>
              </Grid>
              <Box sx={{ p: 5 }}>
                <Typography display='inline'>
                  {Object.keys(rowSelection).length} row(s) on this page are selected
                </Typography>
                <LoadingButton
                  variant='contained'
                  sx={{ ml: 5 }}
                  loading={loadingWithdraw}
                  disabled={!Object.keys(rowSelection).length || data?.status === 'WITHDRAW'}
                  onClick={onClickWithdraw}
                >
                  Withdraw
                </LoadingButton>
              </Box>
              <Grid item xs={12} md={12}>
                <MaterialReactTable
                  columns={columnInventories(
                    pagination.pageIndex,
                    pagination.pageSize,
                    data?.valueCounted || { min: 0, max: 0 },
                    data?.valueStock || { min: 0, max: 0 },
                    data?.valueVariance || { min: 0, max: 0 },
                    data?.price || { min: 0, max: 0 }
                  )}
                  data={data?.data ?? []}
                  rowNumberMode='static'
                  initialState={{
                    showColumnFilters: true,
                    density: 'compact',
                    columnVisibility: {
                      expiredDate: isHasExpiredDate,
                      bucketCode: isWarehouseAccount,
                      storage: isWarehouseAccount
                    }
                  }}
                  muiSelectAllCheckboxProps={() => ({
                    onChange: e => {
                      setRowSelection(prev => {
                        const payload = {
                          select: e.target.checked,
                          data: Object.keys(prev)
                        }
                        const obj: any = {}
                        mutationPick(payload, {
                          onSuccess(data) {
                            data.data.data.forEach((element: any) => {
                              obj[element] = true
                            })
                          }
                        })
                        return obj
                      })
                    }
                  })}
                  enableRowSelection
                  getRowId={row => row.inventoryAdjustmentProductInventoryId}
                  onRowSelectionChange={setRowSelection}
                  muiSelectCheckboxProps={() => ({
                    disabled: isAuthorized || isWithdraw
                  })}
                  enableSelectAll={!isAuthorized && !isWithdraw}
                  manualFiltering
                  manualPagination
                  enableTopToolbar={false}
                  enableSorting={false}
                  enableColumnActions={false}
                  manualSorting
                  enableStickyHeader
                  enableStickyFooter
                  muiTableBodyRowProps={() => ({
                    sx: {
                      backgroundColor: '#FFFFFF',
                      cursor: 'pointer'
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
                  onPaginationChange={handleChangePagination}
                  onSortingChange={setSorting}
                  onColumnFiltersChange={property => {
                    setColumnFilters(property)
                    setPagination(prev => ({ ...prev, pageIndex: 0 }))
                  }}
                  positionToolbarAlertBanner='none'
                  rowCount={data?.total ?? 0}
                  state={{
                    isLoading: isLoading || isLoadingPick,
                    pagination,
                    showAlertBanner: isError,
                    showProgressBars: isLoading || isLoadingPick,
                    sorting,
                    columnVisibility: {
                      expiredDate: isHasExpiredDate,
                      bucketCode: isWarehouseAccount,
                      storage: isWarehouseAccount
                    },
                    rowSelection
                  }}
                  muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                />
              </Grid>
            </Grid>
            <Grid item display='flex' direction='row-reverse' mt={5}>
              <Grid item md={6}>
                <LoadingButton
                  variant='contained'
                  onClick={data?.status === 'AUTHORIZED' ? onHandleBack : onClickAuthorize}
                  color='primary'
                  disabled={data?.status === 'WITHDRAW' || Object.keys(rowSelection).length > 0}
                  loading={loadingAuthorized}
                >
                  {data?.status === 'AUTHORIZED' ? 'Back' : 'Authorized'}
                </LoadingButton>
              </Grid>
            </Grid>
          </form>
        </CardContent>
        <ModalSubmit
          onClose={() =>
            setModalState({
              openModal: false,
              title: '',
              variantBtn: 'outlined',
              variantBtnRight: 'outlined',
              rightBtn: '',
              onClickMain() {}
            })
          }
          onYes={modalState.onClickMain}
          open={modalState.openModal}
          title={modalState.title}
          variantBtn={modalState.variantBtn}
          rightBtn={modalState.rightBtn}
          variantBtnRight={modalState.variantBtnRight}
        />
      </Card>
    </Stack>
  )
}

export default ProcessPage
