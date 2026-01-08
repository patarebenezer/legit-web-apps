/* React Imports */
import React, { useState, useCallback, useEffect } from 'react'

/* MUI Imports */
import {
  Breadcrumbs,
  Typography,
  Card,
  CardHeader,
  Stack,
  Grid,
  Box,
  Chip,
  CardContent,
  TextField
} from '@mui/material'
import { NavigateNext, FileUploadOutlined, FileDownloadOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */
import MaterialReactTable from 'material-react-table'
import {
  useGetDetail,
  usePutUpdate,
  useStockAdjustmentContext,
  usePutUpdateQtyInventory,
  useGetExportData,
  useGetExcelTemplate,
  useImportFile
} from 'src/hooks'
import dayjs from 'dayjs'
import {
  ModalScan,
  ModalConfirmationSubmit,
  ModalSubmit,
  CKViewAddModal,
  ModalImport,
  ModalConfirmation
} from 'src/components'
import columnWithdrawScan from 'src/helpers/columnWithdrawScan'
import { Controller, useFormContext } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'

/* NEXT Imports */
import Link from 'next/link'
import { useRouter } from 'next/router'

/* Types Import */
import type { PaginationState, SortingState, ColumnFiltersState } from '@tanstack/react-table'
import { ITypeInventoriesDetail, FileProp, IListSite } from 'src/types'

interface IProps {
  inventoryAdjustmentId: string
  onFuncSetExpiredDate: (_state: boolean) => void
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/daily-stock-adjustment' color='error'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Inventory Adjustment
    </Typography>
  </Link>,
  <Link passHref href='/wms/daily-stock-adjustment' color='error'>
    <Typography key='4' sx={{ cursor: 'pointer' }}>
      Daily Stock Adjustment
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Edit Daily Stock Adjustment
  </Typography>
]

const EditViewPage: React.FC<IProps> = props => {
  /* Params */
  const { inventoryAdjustmentId, onFuncSetExpiredDate } = props

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const {
    setMasterWarehouseId,
    setPersona,
    setSelectedProduct,
    toggleIsAddItem,
    setIsOpenModalConfirmation,
    isOpenModalConfirmation
  } = useStockAdjustmentContext()

  /* States */
  const [isSubmitBtn, setIsSubmitBtn] = useState<boolean>(false)
  const [isOpenModalConfirmationSubmit, setIsModalConfirmationSubmit] = useState<boolean>(false)
  const [isOpenModalScan, setIsOpenModalScan] = useState<boolean>(false)
  const [sorting, setSorting] = useState<SortingState>([])
  const [selectedRow, setSelectedRow] = useState<ITypeInventoriesDetail | null>(null)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [openModalSubmit, setOpenModalSubmit] = useState<boolean>(false)
  const [isModalImport, setModalImport] = useState<boolean>(false)
  const [isErrorImport, setErrorImport] = useState<boolean>(false)
  const [dataSuccessImport, setDataSuccessImport] = useState<{ isSuccess: boolean; totalRow: number }>({
    isSuccess: false,
    totalRow: 0
  })
  const [dataBinary, setDataBinary] = useState<any>(null)
  const [progress, setProgress] = useState(0)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  /* Stores */
  const { watch, setValue, control, handleSubmit, getValues } = useFormContext()

  /* Queries */
  const dataTable = useGetDetail({ inventoryAdjustmentId, columnFilters, pagination, sorting })
  const { data, isSuccess, isError, refetch, isFetching } = dataTable

  /* Mutations */
  const { mutate: mutationPut, isLoading: isLoadingSubmit } = usePutUpdate({ inventoryAdjustmentId })
  const { mutate: mutationUpdateQty, isLoading: isLoadingUpdateQty } = usePutUpdateQtyInventory()
  const { mutate: mutationExport, isLoading: loadingExportData } = useGetExportData()
  const { mutate: mutationTemplate, isLoading: loadingTemplate } = useGetExcelTemplate()
  const { mutate: mutatationImport, isLoading: loadingImport, isSuccess: isSuccessImport, status } = useImportFile()

  /** Vars */
  const isWarehouseAccount = isSuccess ? data?.persona === 'WAREHOUSE' : false
  const isHasExpiredDate = isSuccess ? data?.isHasExpiredDate : false

  /* Side Effects */
  useEffect(() => {
    if (isSuccess) {
      onFuncSetExpiredDate(data?.warehouse.isMaintainExpiredDate)
      setPersona(data.persona)
      setMasterWarehouseId(data.warehouse.masterWarehouseId)
    }

    return () => setPersona('')
  }, [setMasterWarehouseId, setPersona, data, isSuccess, onFuncSetExpiredDate])

  useEffect(() => {
    if (isSuccess && data) {
      setValue('productListInventories', data?.data)
      setValue('warehouse', data.warehouse.masterWarehouseName)
      setValue('date', data.date)
      setValue('remarks', data.remarks)
      setValue('status', data.status)
      setValue('inventoryAdjustmentNumber', data.inventoryAdjustmentNumber)
    }
  }, [data, isSuccess, setValue])

  useEffect(() => {
    let temp = 0
    if (loadingImport && status === 'loading' && temp <= 100) {
      const timer = setInterval(() => {
        setProgress(oldProgress => {
          const diff = Math.random() * 10
          temp = Math.min(oldProgress + diff, 100)
          return temp
        })
      }, 20)

      if (temp === 100) {
        return () => {
          clearInterval(timer)
        }
      }
    }
  }, [isSuccessImport, loadingImport, status])

  /* Functions */
  const toggleModalImport = useCallback(() => {
    setModalImport(!isModalImport)
  }, [isModalImport])

  const onToggleCloseModalScan = () => setIsOpenModalScan(prev => !prev)
  const onToggleModalConfirmationSubmit = () => setIsModalConfirmationSubmit(prev => !prev)
  const onToggleModalSubmit = () => setOpenModalSubmit(prev => !prev)
  const toggleAddModalDialog = () => setIsAddDialogOpen(prev => !prev)
  const onToggleCloseModal = () => setIsOpenModalConfirmation(prev => !prev)

  const handleSelectedProduct = (row: ITypeInventoriesDetail) => {
    if (row.warehouseTypeLocation === 'MAIN') {
      onToggleCloseModalScan()
      setSelectedRow(row)
    } else {
      setSelectedProduct(row)
    }
  }

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const onSubmitStockAdjustment = () => {
    mutationPut(undefined, {
      onSuccess: (data: any) => {
        setIsOpenModalConfirmation(false)
        setIsModalConfirmationSubmit(false)
        setOpenModalSubmit(false)
        if (data) {
          setIsSubmitBtn(true)
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Item Successfully Submited'
            })
          )
          router.push('/wms/daily-stock-adjustment')
        }
      },
      onError(err) {
        console.log('err>>response>>submit', err)
      }
    })
  }

  const onToggleYes = (data: ITypeInventoriesDetail) => {
    setSelectedProduct(data)
    onToggleCloseModal()
  }

  const onSubmit = () => {
    if (data?.empty !== 0) {
      onToggleModalConfirmationSubmit()
      return
    }
    onToggleModalSubmit()
  }

  const onBlurHitApi = useCallback(
    (idx: number, inventoryAdjustmentProductInventoryId: string) => {
      const payload = {
        inventoryAdjustmentProductInventoryId,
        qty: getValues().productListInventories[idx].qty
      }

      mutationUpdateQty(
        { ...payload },
        {
          onSuccess(data) {
            if (data) {
              refetch()
            }
          }
        }
      )
    },
    [getValues, mutationUpdateQty, refetch]
  )

  const handleExportTableList = useCallback(() => {
    const payload = {
      inventoryAdjustmentId: inventoryAdjustmentId
    }

    mutationExport(payload, {
      onSuccess: data => {
        const fileName = `STOCK-ADJUSTMENT_${dayjs().format('YYYY-MM-DD')}.xls`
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

  const handleDownloadTemplate = useCallback(() => {
    mutationTemplate(
      { inventoryAdjustmentId },
      {
        onSuccess: data => {
          const fileName = `TEMPLATE-DAILY-STOCK-ADJUSTMENT_${dayjs().format('YYYY-MM-DD')}.xls`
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
      }
    )
  }, [dispatch, inventoryAdjustmentId, mutationTemplate])

  const handleImportFile = useCallback(
    (files: FileProp[]) => {
      setProgress(0)
      try {
        mutatationImport(
          {
            sites: selectedSite?.sitesCode,
            files,
            masterWarehouseId: data?.warehouse.masterWarehouseId as number,
            inventoryAdjustmentId
          },
          {
            async onSuccess(data: any) {
              setProgress(100)
              if (data?.status === 201) {
                refetch()
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Upload File'
                  })
                )
                const dataRes = JSON.parse(await data?.data.text())
                setDataSuccessImport({ isSuccess: true, totalRow: dataRes?.imported })
              } else if (data?.status === 200) {
                setErrorImport(true)
                setDataBinary(data?.data)
              } else {
                refetch()
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'error',
                    msg: 'Error While Uploading Data'
                  })
                )
                toggleModalImport()
              }
            },
            onError(err: any) {
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [
      mutatationImport,
      selectedSite?.sitesCode,
      data?.warehouse.masterWarehouseId,
      inventoryAdjustmentId,
      refetch,
      dispatch,
      toggleModalImport
    ]
  )

  const handleDownloadErrorFile = useCallback(() => {
    const fileName = `FILE-ERROR-DAILY-STOCK-ADJUSTMENT_${dayjs().format('YYYY-MM-DD')}.xls`
    const url = window.URL.createObjectURL(new Blob([dataBinary]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', fileName)
    document.body.appendChild(link)
    link.click()
    link.remove()
  }, [dataBinary])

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

  const inputCountedQty = (idx: number, isWithdraw: boolean, inventoryAdjustmentProductInventoryId: string) => {
    return (
      <Controller
        control={control}
        name={`productListInventories.${idx}.qty`}
        defaultValue={0}
        rules={{ required: true }}
        render={({ field: { onChange, value, ...rest } }) => (
          <NumericFormat
            {...rest}
            value={value || 0}
            placeholder='Enter Counted Qty'
            fullWidth
            color={isWithdraw ? 'error' : 'primary'}
            className='form-control'
            customInput={TextField}
            thousandSeparator=','
            allowNegative={false}
            decimalScale={2}
            onBlur={() => onBlurHitApi(idx, inventoryAdjustmentProductInventoryId)}
            disabled={isLoadingUpdateQty}
            inputProps={{ style: { textAlign: 'center', color: isWithdraw ? 'red' : '' } }}
            onValueChange={({ floatValue }) => onChange(floatValue)}
          />
        )}
      />
    )
  }

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title={`Daily Stock Adjustment: ${watch('inventoryAdjustmentNumber') || '-'} `}
          action={
            <Stack spacing={2} direction='row'>
              <LoadingButton
                color='secondary'
                startIcon={<FileDownloadOutlined />}
                onClick={toggleModalImport}
                variant='outlined'
              >
                Import
              </LoadingButton>
              <LoadingButton
                loading={loadingExportData}
                color='secondary'
                startIcon={<FileUploadOutlined />}
                onClick={handleExportTableList}
                variant='outlined'
              >
                Export
              </LoadingButton>
              <LoadingButton
                color='primary'
                variant='contained'
                onClick={isWarehouseAccount ? toggleAddModalDialog : toggleIsAddItem}
              >
                {'Add Item'}
              </LoadingButton>
            </Stack>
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
                  <Typography>{watch('warehouse') || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box display='flex' gap={2}>
                  <Box minWidth='180px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Status</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{renderStatus(watch('status'))}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={5}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Date</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  {watch('date') ? dayjs(watch('date')).format('DD MMM YYYY') : '-'}
                </Box>
              </Grid>

              <Grid item xs={12} md={12}>
                <MaterialReactTable
                  columns={columnWithdrawScan(
                    pagination.pageIndex,
                    pagination.pageSize,
                    handleSelectedProduct,
                    inputCountedQty,
                    isWarehouseAccount
                  )}
                  data={data?.data ?? []}
                  rowNumberMode='static'
                  initialState={{
                    showColumnFilters: true,
                    density: 'compact',
                    columnVisibility: {
                      bucketCode: isWarehouseAccount,
                      expiredDate: isHasExpiredDate,
                      action: isWarehouseAccount,
                      storage: isWarehouseAccount
                    }
                  }}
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
                  onColumnFiltersChange={property => {
                    setColumnFilters(property)
                    setPagination(prev => ({ ...prev, pageIndex: 0 }))
                  }}
                  onPaginationChange={handleChangePagination}
                  onSortingChange={setSorting}
                  positionToolbarAlertBanner='bottom'
                  rowCount={data?.total ?? 0}
                  state={{
                    pagination,
                    showAlertBanner: isError,
                    showProgressBars: isFetching,
                    sorting,
                    columnVisibility: {
                      bucketCode: isWarehouseAccount,
                      expiredDate: isHasExpiredDate,
                      action: isWarehouseAccount,
                      storage: isWarehouseAccount
                    }
                  }}
                  muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                />
              </Grid>
            </Grid>
            <Grid item display='flex' direction='row-reverse' mt={5}>
              <Grid item md={6}>
                <LoadingButton
                  variant='contained'
                  disabled={isSubmitBtn}
                  onClick={handleSubmit(onSubmit)}
                  color='primary'
                >
                  Submit
                </LoadingButton>
              </Grid>
            </Grid>
            <CKViewAddModal
              inventoryAdjustmentId={inventoryAdjustmentId}
              open={isAddDialogOpen}
              onClose={toggleAddModalDialog}
              masterWarehouseId={data?.warehouse.masterWarehouseId}
            />
            <ModalConfirmation
              onClose={onToggleCloseModal}
              open={isOpenModalConfirmation}
              onYes={(val: ITypeInventoriesDetail) => onToggleYes(val)}
            />
            <ModalImport
              openModal={isModalImport}
              toggle={toggleModalImport}
              downloadTemplate={handleDownloadTemplate}
              handleImport={handleImportFile}
              isLoadingImport={loadingImport}
              isLoadingTemplate={loadingTemplate}
              isErrorUpload={isErrorImport}
              setErrorUpload={setErrorImport}
              dataSuccessImport={dataSuccessImport}
              setDataSuccessImport={setDataSuccessImport}
              handleDownloadErrorFile={handleDownloadErrorFile}
              progressPercentage={progress}
            />
            <ModalScan
              open={isOpenModalScan}
              onClose={onToggleCloseModalScan}
              selectedRow={selectedRow}
              masterWarehouseId={data?.warehouse.masterWarehouseId}
            />
            <ModalConfirmationSubmit
              open={isOpenModalConfirmationSubmit}
              onClose={onToggleModalConfirmationSubmit}
              total={data?.empty || 0}
              onYes={onSubmitStockAdjustment}
              isLoadingSubmit={isLoadingSubmit}
              isDisabled={isSubmitBtn}
            />
            <ModalSubmit
              onClose={onToggleModalSubmit}
              onYes={onSubmitStockAdjustment}
              open={openModalSubmit}
              title='Ready to finalize the stock adjustment?'
            />
          </form>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default EditViewPage
