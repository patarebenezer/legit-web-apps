/* React Imports */
import React, { useEffect, useState, useCallback, useContext } from 'react'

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
  Button,
  Divider,
  TextField,
  Autocomplete,
  Chip
} from '@mui/material'
import { NavigateNext, Add, FileUploadOutlined, FileDownloadOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Next Imports */
import { useRouter } from 'next/router'
import Link from 'next/link'

/* Third Party Imports */
import { NumericFormat } from 'react-number-format'
import {
  useGetGenerateV2,
  useStockAdjustmentContext,
  useGetDetail,
  useGetCheckHasDraft,
  usePutUpdateQtyInventory,
  useGetExcelTemplate,
  useGetExportData,
  useImportFile,
  useGetWarehouseById,
  usePostSubmitV2
} from 'src/hooks'
import dayjs from 'dayjs'
import MaterialReactTable from 'material-react-table'
import columnInventories from 'src/helpers/columnInventories'
import {
  CKViewAddModal,
  ModalConfirmation,
  ModalScan,
  ModalConfirmationSubmit,
  ModalImport,
  ModalWarning,
  ModalSubmit
} from 'src/components'
import { useFormContext, Controller } from 'react-hook-form'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { get, debounce } from 'lodash'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'

/* Types Imports */
import { ITypeInventoriesDetail, IFormInput, ITypeDate, FileProp, IListSite, TListMasterWarehouse } from 'src/types'
import type { PaginationState, SortingState, ColumnFiltersState } from '@tanstack/react-table'

type IProps = {
  dynamicRoute: string
  onFuncSetExpiredDate: (_state: boolean) => void
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/stock-adjustment'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Inventory Adjustment
    </Typography>
  </Link>,
  <Link passHref href='/wms/stock-adjustment'>
    <Typography key='4' sx={{ cursor: 'pointer' }}>
      Stock Adjustment
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Monthly Stock Adjustment
  </Typography>
]

const CKViewAdd: React.FC<IProps> = props => {
  /* Params */
  const { dynamicRoute, onFuncSetExpiredDate } = props

  /* Hooks */
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const {
    setMasterWarehouseId,
    setPersona,
    isEnabled,
    setEnabled,
    setSelectedProduct,
    toggleIsAddItem,
    isOpenModalConfirmation,
    setIsOpenModalConfirmation,
    setAdjustmentId
  } = useStockAdjustmentContext()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const router = useRouter()
  const canManage = ability?.can('MANAGE', '/' + router.pathname.split('/')[1] + '/' + router.pathname.split('/')[2])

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
  const [isModalWarning, setIsModalWarning] = useState<boolean>(false)
  const [messageWarning, setMessageWarning] = useState<string>('')
  const [openModalSubmit, setOpenModalSubmit] = useState<boolean>(false)
  const [searchWarehouseById, setSearchWarehouseById] = useState<string>('')
  const [warehouseByIds, setWarehouseIds] = useState<number[]>([])

  /* Stores */
  const {
    watch,
    control,
    setValue,
    getValues,
    handleSubmit,
    formState: { errors }
  } = useFormContext<IFormInput>()
  const [productListInventories] = watch(['productListInventories'])

  /* Queries */
  const checkHasDraft = useGetCheckHasDraft({
    sites: selectedSite?.sitesCode,
    masterWarehouseId: watch('warehouseById')?.masterWarehouseId
  })
  const { data: dataCheckHasDraft, refetch: refetchCheckDraft, isSuccess: isSuccessDraft } = checkHasDraft

  const detailProductInventoryAdjustment = useGetDetail({
    inventoryAdjustmentId: isSuccessDraft ? dataCheckHasDraft?.inventoryAdjustmentId : '',
    columnFilters,
    pagination,
    sorting
  })

  const {
    data: dataResDetail,
    isError: errorFetchDetail,
    isSuccess: isSuccesGetDetail,
    isFetching: loadingFetchDetail,
    refetch: refetchDetail
  } = detailProductInventoryAdjustment

  const warehouseListById = useGetWarehouseById({ sites: selectedSite?.sitesCode || '', search: searchWarehouseById })
  const {
    data: dataWarehouseById,
    isSuccess: isSuccessFetchWarehouseById,
    refetch: refetchWarehouseById
  } = warehouseListById

  /* Mutations */
  const { mutateAsync: mutationSubmitV2, isLoading: isLoadingSubmitV2 } = usePostSubmitV2({
    inventoryAdjustmentId: isSuccessDraft ? dataCheckHasDraft?.inventoryAdjustmentId : ''
  })
  const { mutate: mutationGenerate, isLoading: isLoadingGenerate, isError: isErrorGenerate } = useGetGenerateV2()
  const { mutate: mutationUpdateQty, isLoading: isLoadingUpdateQty } = usePutUpdateQtyInventory()
  const { mutate: mutationExport, isLoading: loadingExportData } = useGetExportData()
  const { mutate: mutationTemplate, isLoading: loadingTemplate } = useGetExcelTemplate()
  const { mutate: mutatationImport, isLoading: loadingImport, isSuccess: isSuccessImport, status } = useImportFile()

  /** Vars */
  const optionDate = [
    {
      value: dayjs().subtract(1, 'days').format('YYYY-MM-DD'),
      label: `Yesterday, ${dayjs().subtract(1, 'days').format('DD MMM YYYY')}`
    },
    {
      value: dayjs().format('YYYY-MM-DD'),
      label: `Today, ${dayjs().format('DD MMM YYYY')}`
    }
  ]
  const isWarehouseAccount = isSuccesGetDetail ? dataResDetail?.persona === 'WAREHOUSE' : false
  const isHasExpiredDate = isSuccesGetDetail ? dataResDetail?.isHasExpiredDate : false

  /* Side Effects */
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
    if (dynamicRoute !== 'add') {
      router.replace('/')
    }
  })

  useEffect(() => {
    if (isSuccesGetDetail) {
      setValue('productListInventories', dataResDetail?.data || [])
      setValue(
        'submitDate',
        {
          label: dayjs(dataResDetail?.date).format('DD MMM YYYY'),
          value: dayjs(dataResDetail?.date).format('YYYY-MM-DD')
        } || null
      )
      const resWarehouse = dataResDetail?.warehouse
      setValue('warehouseById', {
        persona: resWarehouse.persona,
        masterWarehouseName: resWarehouse.masterWarehouseName,
        masterWarehouseId: resWarehouse.masterWarehouseId,
        masterWarehouseCode: resWarehouse.masterWarehouseCode,
        isMaintainExpiredDate: resWarehouse.isMaintainExpiredDate,
        isInventoryAdjustmentGenerated: true
      })
    }
  }, [
    dataResDetail?.data,
    dataResDetail?.date,
    dataResDetail?.warehouse,
    dataResDetail?.warehouse.isMaintainExpiredDate,
    dataResDetail?.warehouse.masterWarehouseCode,
    dataResDetail?.warehouse.masterWarehouseId,
    dataResDetail?.warehouse.masterWarehouseName,
    dataResDetail?.warehouse.persona,
    isSuccesGetDetail,
    setValue
  ])

  useEffect(() => {
    if (isSuccessDraft) {
      setAdjustmentId(dataCheckHasDraft?.inventoryAdjustmentId)
    }
  }, [dataCheckHasDraft?.inventoryAdjustmentId, isSuccessDraft, setAdjustmentId])

  useEffect(() => {
    if (isSuccessFetchWarehouseById) {
      setWarehouseIds(prev =>
        prev.concat(dataWarehouseById?.data.map(el => el?.masterWarehouseId).filter(elm => !prev.includes(elm)))
      )
    }
  }, [dataWarehouseById?.data, isSuccessFetchWarehouseById])

  useEffect(() => {
    if (isSuccessFetchWarehouseById) {
      if (warehouseByIds.length === 1) {
        setValue('warehouseById', dataWarehouseById.data[0])
      }
    }
  }, [dataWarehouseById?.data, isSuccessFetchWarehouseById, setValue, warehouseByIds.length])

  /* Funtions */
  const handleSearchWarehouse = debounce((value: string) => setSearchWarehouseById(value), 1000)

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const onToggleCloseModal = () => setIsOpenModalConfirmation(prev => !prev)
  const onToggleCloseModalScan = () => setIsOpenModalScan(prev => !prev)
  const onToggleModalConfirmationSubmit = () => setIsModalConfirmationSubmit(prev => !prev)
  const onToggleModalSubmit = () => setOpenModalSubmit(prev => !prev)

  const onToggleYes = (data: ITypeInventoriesDetail) => {
    setSelectedProduct(data)
    onToggleCloseModal()
  }

  const toggleAddModalDialog = () => setIsAddDialogOpen(prev => !prev)

  const toggleModalWarning = useCallback(() => {
    setIsModalWarning(prev => !prev)
  }, [])

  const toggleModalImport = useCallback(() => {
    setModalImport(!isModalImport)
  }, [isModalImport])

  const handleExportTableList = useCallback(() => {
    const payload = {
      inventoryAdjustmentId: dataCheckHasDraft?.inventoryAdjustmentId || ''
    }
    mutationExport(payload, {
      onSuccess: data => {
        const fileName = `MONTHLY-STOCK-ADJUSTMENT_${dayjs().format('YYYY-MM-DD')}.xls`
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
  }, [dataCheckHasDraft?.inventoryAdjustmentId, dispatch, mutationExport])

  const handleDownloadTemplate = useCallback(() => {
    mutationTemplate(
      { inventoryAdjustmentId: dataCheckHasDraft?.inventoryAdjustmentId || '' },
      {
        onSuccess: data => {
          const fileName = `TEMPLATE-MONTHLY-STOCK-ADJUSTMENT_${dayjs().format('YYYY-MM-DD')}.xls`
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
  }, [dataCheckHasDraft?.inventoryAdjustmentId, dispatch, mutationTemplate])

  const handleImportFile = useCallback(
    (files: FileProp[]) => {
      setProgress(0)
      try {
        mutatationImport(
          {
            sites: selectedSite?.sitesCode,
            files,
            masterWarehouseId: getValues().warehouseById?.masterWarehouseId as number,
            inventoryAdjustmentId: isSuccessDraft ? dataCheckHasDraft?.inventoryAdjustmentId : ''
          },
          {
            async onSuccess(data: any) {
              setProgress(100)
              if (data?.status === 201) {
                refetchDetail()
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
                refetchDetail()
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
      getValues,
      isSuccessDraft,
      dataCheckHasDraft?.inventoryAdjustmentId,
      refetchDetail,
      dispatch,
      toggleModalImport
    ]
  )

  const handleDownloadErrorFile = useCallback(() => {
    const fileName = `FILE-ERROR-MONTHLY-STOCK-ADJUSTMENT_${dayjs().format('YYYY-MM-DD')}.xls`
    const url = window.URL.createObjectURL(new Blob([dataBinary]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', fileName)
    document.body.appendChild(link)
    link.click()
    link.remove()
  }, [dataBinary])

  const handleSelectedProduct = (row: ITypeInventoriesDetail) => {
    if (row.warehouseTypeLocation === 'MAIN') {
      onToggleCloseModalScan()
      setSelectedRow(row)
    } else {
      setSelectedProduct(row)
    }
  }

  const onSubmitStockAdjustment = () => {
    const payload = {
      type: 'MONTHLY',
      sites: selectedSite?.sitesCode,
      masterWarehouseId: getValues().warehouseById?.masterWarehouseId as number
    }

    mutationSubmitV2(
      { ...payload },
      {
        onSuccess: (data: any) => {
          if (data) {
            setIsSubmitBtn(true)
            onToggleModalConfirmationSubmit()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Item Successfully Submited'
              })
            )
            router.push('/wms/stock-adjustment')
          }
        }
      }
    )
  }

  const onSubmit = () => {
    if (dataResDetail?.empty !== 0) {
      onToggleModalConfirmationSubmit()
      return
    }
    onToggleModalSubmit()
  }

  const onGenerate = () => {
    const payload = {
      sites: selectedSite?.sitesCode,
      type: 'MONTHLY',
      date: getValues()?.submitDate?.value as string,
      masterWarehouseId: getValues().warehouseById?.masterWarehouseId as number
    }

    mutationGenerate(
      { ...payload },
      {
        onSuccess: async (data: any) => {
          await refetchCheckDraft()
          await refetchWarehouseById()
          if (data?.status === 201) {
            setEnabled(!isEnabled)
          } else if (data?.status === 200) {
            setMessageWarning(data?.data?.message)
            toggleModalWarning()
          }
        }
      }
    )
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
          onSuccess() {
            refetchCheckDraft()
            refetchDetail()
          }
        }
      )
    },
    [getValues, mutationUpdateQty, refetchCheckDraft, refetchDetail]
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
            thousandSeparator=','
            onBlur={() => onBlurHitApi(idx, inventoryAdjustmentProductInventoryId)}
            disabled={isLoadingUpdateQty || !canManage}
            allowNegative={false}
            decimalScale={2}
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
          title={
            Boolean(dataCheckHasDraft?.inventoryAdjustmentId)
              ? 'Process Monthly Stock Adjustment'
              : 'Add New Monthly Stock Adjustment'
          }
          action={
            dataCheckHasDraft?.inventoryAdjustmentId &&
            canManage && (
              <Stack spacing={2} direction='row'>
                <LoadingButton
                  color='secondary'
                  startIcon={<FileDownloadOutlined />}
                  onClick={toggleModalImport}
                  variant='outlined'
                  disabled={!dataCheckHasDraft?.inventoryAdjustmentId}
                >
                  Import
                </LoadingButton>
                <LoadingButton
                  loading={loadingExportData}
                  color='secondary'
                  startIcon={<FileUploadOutlined />}
                  onClick={handleExportTableList}
                  variant='outlined'
                  disabled={!dataCheckHasDraft?.inventoryAdjustmentId}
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
            )
          }
          sx={{
            borderBottomWidth: '1px',
            borderBottomStyle: 'solid',
            borderBottomColor: 'divider',
            marginBottom: '20px'
          }}
        />
        <CardContent>
          <form>
            <Grid container spacing={6}>
              <Grid item xs={12} md={4}>
                <Controller
                  control={control}
                  name='warehouseById'
                  defaultValue={null}
                  rules={{ required: true }}
                  render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      autoHighlight
                      value={fieldValue}
                      options={dataWarehouseById?.data || []}
                      getOptionLabel={(option: TListMasterWarehouse) => option.masterWarehouseName || ''}
                      isOptionEqualToValue={(option, value) => option.masterWarehouseId === value.masterWarehouseId}
                      onChange={(_, value) => {
                        onChange(value)
                      }}
                      renderOption={(props, option) => {
                        return (
                          <li
                            {...props}
                            key={option.masterWarehouseId}
                            style={{ display: 'flex', justifyContent: 'space-between' }}
                          >
                            {option.masterWarehouseName}{' '}
                            {option.isInventoryAdjustmentGenerated && <Chip label='Generated' color='info' />}
                          </li>
                        )
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Warehouse'
                          size='small'
                          onChange={e => handleSearchWarehouse(e.target.value)}
                          onBlur={() => handleSearchWarehouse('')}
                          error={Boolean(get(errors, 'warehouseById', null))}
                          helperText={get(errors, 'warehouseById', null) ? 'This Field is required' : ''}
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Controller
                  control={control}
                  name='submitDate'
                  defaultValue={null}
                  rules={{ required: { message: 'This Field is required for Generate', value: true } }}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      size='small'
                      options={optionDate || []}
                      fullWidth
                      getOptionLabel={(option: ITypeDate) => option.label || ''}
                      isOptionEqualToValue={(option, value) => option.label === value.label}
                      onChange={(_, value) => onChange(value)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          label='Date'
                          className='form-control'
                          placeholder='Enter Date'
                          error={Boolean(get(errors, 'errors.submitDate', ''))}
                          helperText={errors.submitDate ? errors.submitDate.message : ''}
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <LoadingButton
                  loading={isLoadingGenerate}
                  color='primary'
                  variant='contained'
                  onClick={handleSubmit(onGenerate)}
                  disabled={!canManage || watch('warehouseById')?.isInventoryAdjustmentGenerated}
                >
                  {'Generate'}
                </LoadingButton>
              </Grid>
              <Grid item xs={12} md={12}>
                <Box display='flex' gap={2}>
                  <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Status</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>-</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={12}>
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
                  data={Boolean(dataCheckHasDraft?.inventoryAdjustmentId) ? dataResDetail?.data ?? [] : []}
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
                    isErrorGenerate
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
                  rowCount={Boolean(dataCheckHasDraft?.inventoryAdjustmentId) ? dataResDetail?.total ?? 0 : 0}
                  state={{
                    pagination,
                    showAlertBanner: errorFetchDetail,
                    showProgressBars: isLoadingGenerate || loadingFetchDetail,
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
            <Grid item display='flex' mt={5} mb={5}>
              <Grid item md={6}>
                <Button
                  variant='outlined'
                  color='secondary'
                  onClick={toggleIsAddItem}
                  startIcon={<Add />}
                  fullWidth
                  disabled={
                    productListInventories.length === 0 ||
                    isSubmitBtn ||
                    !canManage ||
                    !Boolean(dataCheckHasDraft?.inventoryAdjustmentId)
                  }
                >
                  Add Item
                </Button>
              </Grid>
            </Grid>
            <Divider />
            <Grid item display='flex' direction='row-reverse' mt={5}>
              <Grid item md={6}>
                <LoadingButton
                  variant='contained'
                  color='primary'
                  onClick={onSubmit}
                  disabled={
                    productListInventories.length === 0 ||
                    isSubmitBtn ||
                    !canManage ||
                    !Boolean(dataCheckHasDraft?.inventoryAdjustmentId)
                  }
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
        inventoryAdjustmentId={dataCheckHasDraft?.inventoryAdjustmentId || ''}
        open={isAddDialogOpen}
        onClose={toggleAddModalDialog}
        masterWarehouseId={watch('warehouseById.masterWarehouseId')}
      />
      <ModalConfirmation
        onClose={onToggleCloseModal}
        open={isOpenModalConfirmation}
        onYes={(val: ITypeInventoriesDetail) => onToggleYes(val)}
      />
      <ModalScan
        open={isOpenModalScan}
        onClose={onToggleCloseModalScan}
        selectedRow={selectedRow}
        masterWarehouseId={watch('warehouseById.masterWarehouseId')}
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
      <ModalWarning onClose={toggleModalWarning} open={isModalWarning} messageWarning={messageWarning} />
      <ModalSubmit
        onClose={onToggleModalSubmit}
        open={openModalSubmit}
        onYes={onSubmitStockAdjustment}
        title='Ready to finalize the stock adjustment?'
      />
    </Stack>
  )
}

export default CKViewAdd
