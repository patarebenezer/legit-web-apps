/* React Imports */
import React, { useState, useCallback, useEffect, useContext } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  Breadcrumbs,
  Stack,
  Typography,
  CardContent,
  Grid,
  Box,
  Divider,
  TextField
} from '@mui/material'
import { NavigateNext, FileUploadOutlined, FileDownloadOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Next Imports */
import { useRouter } from 'next/router'
import Link from 'next/link'

/* Third Party Imports */
import { NumericFormat } from 'react-number-format'
import {
  useGetDetail,
  useStockAdjustmentContext,
  usePutUpdateQtyInventory,
  useGetExportData,
  useGetExcelTemplate,
  useImportFile,
  usePostSubmitV2
} from 'src/hooks'
import dayjs from 'dayjs'
import MaterialReactTable from 'material-react-table'
import columnInventories from 'src/helpers/columnInventories'
import {
  ModalScan,
  CKViewAddModal,
  ModalConfirmationSubmit,
  ModalConfirmation,
  ModalImport,
  ModalSubmit
} from 'src/components'
import { Controller, useFormContext } from 'react-hook-form'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'

/* Types Imports */
import { ITypeInventoriesDetail, IFormInput, FileProp, IListSite } from 'src/types'
import type { PaginationState, SortingState, ColumnFiltersState } from '@tanstack/react-table'

type IProps = {
  inventoryAdjustmentId: string
  onFuncSetExpiredDate: (_state: boolean) => void
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/daily-stock-adjustment'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Inventory Adjustment
    </Typography>
  </Link>,
  <Link passHref href='/wms/daily-stock-adjustment'>
    <Typography key='4' sx={{ cursor: 'pointer' }}>
      Daily Stock Adjustment
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Process Daily Stock Adjustment
  </Typography>
]

const ProcessStockAdjustment: React.FC<IProps> = props => {
  /* Params */
  const { inventoryAdjustmentId, onFuncSetExpiredDate } = props

  /* Hooks */
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const {
    setMasterWarehouseId,
    setPersona,
    toggleIsAddItem,
    setIsOpenModalConfirmation,
    isOpenModalConfirmation,
    setSelectedProduct
  } = useStockAdjustmentContext()

  /* States */
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [isSubmitBtn, setIsSubmitBtn] = useState<boolean>(false)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isOpenModalScan, setIsOpenModalScan] = useState<boolean>(false)
  const [isOpenModalConfirmationSubmit, setIsModalConfirmationSubmit] = useState<boolean>(false)
  const [selectedRow, setSelectedRow] = useState<ITypeInventoriesDetail | null>(null)
  const [isModalImport, setModalImport] = useState<boolean>(false)
  const [isErrorImport, setErrorImport] = useState<boolean>(false)
  const [dataSuccessImport, setDataSuccessImport] = useState<{ isSuccess: boolean; totalRow: number }>({
    isSuccess: false,
    totalRow: 0
  })
  const [dataBinary, setDataBinary] = useState<any>(null)
  const [progress, setProgress] = useState(0)
  const [openModalSubmit, setOpenModalSubmit] = useState<boolean>(false)

  /* Hooks */
  const router = useRouter()
  const ability = useContext(AbilityContext)

  /* Queries */
  const detailProductInventoryAdjustment = useGetDetail({ inventoryAdjustmentId, columnFilters, pagination, sorting })
  const {
    data: dataResDetail,
    isError: errorFetchDetail,
    isLoading: loadingFetchDetail,
    isSuccess: isSuccesGetDetail,
    refetch
  } = detailProductInventoryAdjustment

  /* Mutations */
  const { mutateAsync: mutationSubmitV2, isLoading: isLoadingSubmitV2 } = usePostSubmitV2({ inventoryAdjustmentId })
  const { mutate: mutationUpdateQty, isLoading: isLoadingUpdateQty } = usePutUpdateQtyInventory()
  const { mutate: mutationExport, isLoading: loadingExportData } = useGetExportData()
  const { mutate: mutationTemplate, isLoading: loadingTemplate } = useGetExcelTemplate()
  const { mutate: mutatationImport, isLoading: loadingImport, isSuccess: isSuccessImport, status } = useImportFile()

  /** Vars */
  const isWarehouseAccount = isSuccesGetDetail ? dataResDetail?.persona === 'WAREHOUSE' : false
  const isHasExpiredDate = isSuccesGetDetail ? dataResDetail?.isHasExpiredDate : false
  const canManage = ability?.can('MANAGE', '/' + router.pathname.split('/')[1] + '/' + router.pathname.split('/')[2])

  /* Stores */
  const { control, setValue, getValues } = useFormContext<IFormInput>()

  /** Side Effects */
  useEffect(() => {
    if (isSuccesGetDetail) {
      onFuncSetExpiredDate(dataResDetail?.warehouse.isMaintainExpiredDate)
      setPersona(dataResDetail.persona)
      setMasterWarehouseId(dataResDetail.warehouse.masterWarehouseId)
    }

    return () => setPersona('')
  }, [setMasterWarehouseId, setPersona, dataResDetail, isSuccesGetDetail, onFuncSetExpiredDate])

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

  useEffect(() => {
    if (isSuccesGetDetail) {
      setValue('productListInventories', dataResDetail?.data || [])
    }
  }, [dataResDetail?.data, isSuccesGetDetail, setValue])

  /* Functions */
  const toggleModalImport = useCallback(() => {
    setModalImport(!isModalImport)
  }, [isModalImport])

  const onToggleModalSubmit = () => setOpenModalSubmit(prev => !prev)

  const handleExportTableList = useCallback(() => {
    const payload = {
      inventoryAdjustmentId: inventoryAdjustmentId
    }
    mutationExport(payload, {
      onSuccess: data => {
        const fileName = `DAILY-STOCK-ADJUSTMENT_${dayjs().format('YYYY-MM-DD')}.xls`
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
            masterWarehouseId: dataResDetail?.warehouse.masterWarehouseId as number,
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
      dataResDetail?.warehouse.masterWarehouseId,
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

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const onToggleCloseModal = () => setIsOpenModalConfirmation(prev => !prev)
  const onToggleModalScan = () => setIsOpenModalScan(prev => !prev)
  const onToggleModalConfirmationSubmit = () => setIsModalConfirmationSubmit(prev => !prev)
  const toggleAddModalDialog = () => setIsAddDialogOpen(prev => !prev)

  const onToggleYes = (data: ITypeInventoriesDetail) => {
    setSelectedProduct(data)
    onToggleCloseModal()
  }

  const handleSelectedProduct = (row: ITypeInventoriesDetail) => {
    if (row.warehouseTypeLocation === 'MAIN') {
      onToggleModalScan()
      setSelectedRow(row)
    } else {
      setSelectedProduct(row)
    }
  }

  const onSubmit = () => {
    if (dataResDetail?.empty !== 0) {
      onToggleModalConfirmationSubmit()
      return
    }
    onToggleModalSubmit()
  }

  const onSubmitStockAdjustment = useCallback(() => {
    const payload = {
      type: 'DAILY',
      sites: selectedSite?.sitesCode,
      masterWarehouseId: dataResDetail?.warehouse.masterWarehouseId as number
    }

    mutationSubmitV2(
      { ...payload },
      {
        onSuccess: (data: any) => {
          setIsOpenModalConfirmation(false)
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
      }
    )
  }, [
    dataResDetail?.warehouse.masterWarehouseId,
    dispatch,
    mutationSubmitV2,
    router,
    selectedSite?.sitesCode,
    setIsOpenModalConfirmation
  ])

  const onBlurHitApi = useCallback(
    (idx: number, inventoryAdjustmentProductInventoryId: string) => {
      const payload = {
        inventoryAdjustmentProductInventoryId,
        qty: getValues().productListInventories[idx].qty
      }

      mutationUpdateQty(
        { ...payload },
        {
          onSuccess() {
            refetch()
          }
        }
      )
    },
    [getValues, mutationUpdateQty, refetch]
  )

  /* Render Functions */
  const inputCountedQty = (idx: number, inventoryAdjustmentProductInventoryId: string) => {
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
            className='form-control'
            customInput={TextField}
            onBlur={() => onBlurHitApi(idx, inventoryAdjustmentProductInventoryId)}
            thousandSeparator=','
            allowNegative={false}
            decimalScale={2}
            disabled={isLoadingUpdateQty}
            inputProps={{ style: { textAlign: 'center' } }}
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
          title='Process Daily Stock Adjustment'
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
              <Divider orientation='vertical' variant='middle' flexItem />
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
            <Grid container spacing={6}>
              <Grid item xs={12} md={5}>
                <Box display='flex' gap={2}>
                  <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Warehouse</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{dataResDetail?.warehouse.masterWarehouseName || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={7}>
                <Box display='flex' gap={2}>
                  <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Status</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>-</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={5}>
                <Box display='flex' gap={2}>
                  <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Date</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>
                    {dataResDetail?.date ? dayjs(dataResDetail?.date).format('DD MMM YYYY') : '-'}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={7}>
                <Box display='flex' gap={2}>
                  <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Remarks</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>-</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={12}>
                <MaterialReactTable
                  columns={columnInventories(
                    handleSelectedProduct,
                    pagination.pageIndex,
                    pagination.pageSize,
                    inputCountedQty,
                    isWarehouseAccount,
                    canManage
                  )}
                  data={dataResDetail?.data ?? []}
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
                    errorFetchDetail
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
                  rowCount={dataResDetail?.total ?? 0}
                  state={{
                    isLoading: loadingFetchDetail,
                    pagination,
                    showAlertBanner: errorFetchDetail,
                    showProgressBars: loadingFetchDetail,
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
            <Divider />
            <Grid item display='flex' direction='row-reverse' mt={5}>
              <Grid item md={6}>
                <LoadingButton
                  variant='contained'
                  color='primary'
                  onClick={onSubmit}
                  fullWidth
                  loading={isLoadingSubmitV2}
                >
                  Submit
                </LoadingButton>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
      <CKViewAddModal
        inventoryAdjustmentId={inventoryAdjustmentId}
        open={isAddDialogOpen}
        onClose={toggleAddModalDialog}
        masterWarehouseId={dataResDetail?.warehouse.masterWarehouseId}
      />
      <ModalConfirmation
        onClose={onToggleCloseModal}
        open={isOpenModalConfirmation}
        onYes={(val: ITypeInventoriesDetail) => onToggleYes(val)}
      />
      <ModalScan
        open={isOpenModalScan}
        onClose={onToggleModalScan}
        selectedRow={selectedRow}
        masterWarehouseId={dataResDetail?.warehouse.masterWarehouseId}
      />
      <ModalConfirmationSubmit
        open={isOpenModalConfirmationSubmit}
        onClose={onToggleModalConfirmationSubmit}
        total={dataResDetail?.empty || 0}
        onYes={onSubmitStockAdjustment}
        isLoadingSubmit={isLoadingSubmitV2}
        isDisabled={isSubmitBtn}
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
      <ModalSubmit
        onClose={onToggleModalSubmit}
        onYes={onSubmitStockAdjustment}
        open={openModalSubmit}
        title='Ready to finalize the stock adjustment?'
      />
    </Stack>
  )
}

export default ProcessStockAdjustment
