/* React Imports */
import React, { useContext, useCallback, useMemo, useState, useEffect } from 'react'

/* MUI Imports */
import {
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  CardHeader,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  Stack,
  Tooltip,
  Typography
} from '@mui/material'
import { LoadingButton } from '@mui/lab'

/* Icon Imports */
import { FileDownloadOutlined, FileUploadOutlined, NavigateNext, Refresh } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import * as Utils from '@backoffice/utils'
import MaterialReactTable from 'material-react-table'
import Link from 'next/link'
import columns from './column'
import { useRouter } from 'next/router'
import {
  useDeleteItemWarehouse,
  useGetListTable,
  useGetExportData,
  useGetExcelTemplate,
  useImportFile
} from 'src/hooks'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { ModalImport } from 'src/components'

/* Type Imports */
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import type { IListItemWarehouse, FileProp } from 'src/types'

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/item-warehouse' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Master</Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Item Warehouse
  </Typography>
]

const MainPage: React.FC = () => {
  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)

  /* States */
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [sorting, setSorting] = useState<SortingState>([])
  const [rowSelected, setRowSelected] = useState<IListItemWarehouse>({
    productCode: '',
    productName: '',
    qtyUnit: '',
    masterWarehouseCode: '',
    masterWarehouseName: '',
    masterProductId: '',
    productWarehouseId: '',
    averagePrice: 0,
    currentSOH: 0,
    parStock: 0
  })
  const [isShowDialogDelete, setIsShowDialogDelete] = useState<boolean>(false)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [isModalImport, setModalImport] = useState<boolean>(false)
  const [isErrorImport, setErrorImport] = useState<boolean>(false)
  const [dataSuccessImport, setDataSuccessImport] = useState<{ isSuccess: boolean; totalRow: number }>({
    isSuccess: false,
    totalRow: 0
  })
  const [dataBinary, setDataBinary] = useState<any>(null)
  const [progress, setProgress] = useState(0)

  const transformedColumnFilters = columnFilters.map((filter: any) => {
    if (filter.id === 'currentSOH') {
      const numericValue = parseFloat(filter.value.replace(/[^\d.-]/g, ''))
      return { ...filter, value: !isNaN(numericValue) ? numericValue : undefined }
    }
    return filter
  })

  /* Queries */
  const dataTable = useGetListTable({
    columnFilters: transformedColumnFilters,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  /* Mutations */
  const { mutate } = useDeleteItemWarehouse()
  const { mutate: mutationExport, isLoading: loadingExport } = useGetExportData({ columnFilters, pagination })
  const { mutate: mutationTemplate, isLoading: loadingTemplate } = useGetExcelTemplate()
  const { mutate: mutatationImport, isLoading: loadingImport, isSuccess: isSuccessImport, status } = useImportFile()

  /** Side Effects */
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

  const handleExportTableList = useCallback(() => {
    mutationExport(undefined, {
      onSuccess: data => {
        const fileName = `ITEMS-WAREHOUSE_${dayjs().format('YYYY-MM-DD')}.xls`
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
  }, [dispatch, mutationExport])

  const handleDownloadTemplate = useCallback(() => {
    mutationTemplate(undefined, {
      onSuccess: data => {
        const fileName = `TEMPLATE-ITEMS-WAREHOUSE_${dayjs().format('YYYY-MM-DD')}.xls`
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
  }, [dispatch, mutationTemplate])

  const handleImportFile = useCallback(
    (files: FileProp[]) => {
      setProgress(0)
      try {
        mutatationImport(files, {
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
        })
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [dispatch, mutatationImport, refetch, toggleModalImport]
  )

  const handleDownloadErrorFile = useCallback(() => {
    const fileName = `FILE-ERROR-ITEMS-WAREHOUSE_${dayjs().format('YYYY-MM-DD')}.xls`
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

  const deleteItemWarehouse = useCallback(
    (id: string) => {
      mutate(id, {
        onSuccess(data) {
          setIsShowDialogDelete(false)
          refetch()
          if (data) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Item Successfully Deleted'
              })
            )
          }
        },
        onError(err) {
          console.info(err, '<< error deletes')
        }
      })
    },
    [dispatch, refetch, mutate]
  )

  const onClickProductCodeEdit = useCallback(
    (row: IListItemWarehouse, action: string) => {
      if (action === 'detail') {
        return router.push(`/wms/item-warehouse/${action}/${row.productWarehouseId}`)
      } else if (action === 'delete') {
        setRowSelected(row)
        return setIsShowDialogDelete(true)
      }
    },
    [router]
  )

  /* Render Functions */
  const renderToolbar = useCallback(() => {
    return (
      <Stack spacing={2} direction='row'>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        <LoadingButton
          color='secondary'
          startIcon={<FileDownloadOutlined />}
          onClick={toggleModalImport}
          variant='outlined'
        >
          Import
        </LoadingButton>
      </Stack>
    )
  }, [refetch, toggleModalImport])

  const renderDeleteDialog = useCallback(() => {
    return (
      <Dialog open={isShowDialogDelete} onClose={() => setIsShowDialogDelete(false)} fullWidth maxWidth={'md'}>
        <Container style={{ padding: '20px 40px', margin: 0 }}>
          <DialogTitle>
            <Typography align='center' variant='h4' paddingY={0}>
              Delete Data ?
            </Typography>{' '}
          </DialogTitle>
          <Grid container paddingBottom={'32px'} paddingTop={'10px'}>
            <Grid item xs={12} md={12}>
              <Typography fontWeight={'600'}>Are you sure you want to DELETE this data ?</Typography>
            </Grid>
          </Grid>
          <DialogContent style={{ paddingBottom: '32px', paddingTop: 0, paddingLeft: '16px' }}>
            <Grid container justifyContent={'center'} marginY={'12px'}>
              <Grid item xs={6} md={4}>
                <Typography fontWeight={'400'} color={'#9A9CB2'}>
                  Item Code
                </Typography>
              </Grid>
              <Grid item xs={6} md={8}>
                <Typography fontWeight={'600'}>{rowSelected.productCode}</Typography>
              </Grid>
            </Grid>
            <Divider style={{ margin: 0 }} />
            <Grid container justifyContent={'center'} marginY={'12px'}>
              <Grid item xs={6} md={4}>
                <Typography fontWeight={'400'} gutterBottom color={'#9A9CB2'}>
                  Item Name
                </Typography>
              </Grid>
              <Grid item xs={6} md={8}>
                <Typography fontWeight={'600'} gutterBottom>
                  {rowSelected.productName}
                </Typography>
              </Grid>
            </Grid>
            <Divider style={{ margin: 0 }} />
            <Grid container justifyContent={'center'} marginY={'12px'}>
              <Grid item xs={6} md={4}>
                <Typography fontWeight={'400'} gutterBottom color={'#9A9CB2'}>
                  UOM
                </Typography>
              </Grid>
              <Grid item xs={6} md={8}>
                <Typography fontWeight={'600'} gutterBottom>
                  {rowSelected.qtyUnit}
                </Typography>
              </Grid>
            </Grid>
            <Divider style={{ margin: 0 }} />

            <Grid container justifyContent={'center'} marginY={'12px'}>
              <Grid item xs={6} md={4}>
                <Typography fontWeight={'400'} gutterBottom color={'#9A9CB2'}>
                  Warehouse Code
                </Typography>
              </Grid>
              <Grid item xs={6} md={8}>
                <Typography fontWeight={'600'} gutterBottom>
                  {rowSelected.masterWarehouseCode}
                </Typography>
              </Grid>
            </Grid>
            <Divider style={{ margin: 0 }} />

            <Grid container justifyContent={'center'} marginY={'12px'}>
              <Grid item xs={6} md={4}>
                <Typography fontWeight={'400'} gutterBottom color={'#9A9CB2'}>
                  Warehouse Name
                </Typography>
              </Grid>
              <Grid item xs={6} md={8}>
                <Typography fontWeight={'600'} gutterBottom>
                  {rowSelected.masterWarehouseName}
                </Typography>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Grid container direction='row' justifyContent='center' alignItems='center' gap={'15px'}>
              <Grid item>
                <Button variant='contained' onClick={() => deleteItemWarehouse(rowSelected.productWarehouseId)}>
                  Yes, Delete
                </Button>
              </Grid>
              <Grid item>
                <Button variant='outlined' onClick={() => setIsShowDialogDelete(false)} color={'inherit'}>
                  Cancel
                </Button>
              </Grid>
            </Grid>
          </DialogActions>
        </Container>
      </Dialog>
    )
  }, [deleteItemWarehouse, isShowDialogDelete, rowSelected])

  const RenderMain = useMemo(() => {
    return (
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader
            title='Item Warehouse'
            {...(ability?.can('MANAGE', router.pathname)
              ? {
                  action: (
                    <Stack spacing={2} direction='row'>
                      <LoadingButton
                        loading={loadingExport}
                        color='secondary'
                        startIcon={<FileUploadOutlined />}
                        onClick={handleExportTableList}
                        variant='outlined'
                      >
                        Export
                      </LoadingButton>
                      <Button
                        color='primary'
                        onClick={() => router.push('/wms/item-warehouse/add')}
                        variant='contained'
                      >
                        Add New
                      </Button>
                    </Stack>
                  )
                }
              : {})}
          />
          <CardContent>
            <MaterialReactTable
              columns={columns(
                onClickProductCodeEdit,
                pagination.pageIndex,
                pagination.pageSize,
                Boolean(ability?.can('MANAGE', router.pathname))
              )}
              data={data?.data ?? []}
              rowNumberMode='static'
              initialState={{ showColumnFilters: true, density: 'compact' }}
              manualFiltering
              manualPagination
              enablePinning
              enableHiding={false}
              enableDensityToggle={false}
              enableFullScreenToggle={false}
              enableGlobalFilter={false}
              renderTopToolbarCustomActions={renderToolbar}
              enableSorting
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
                isLoading,
                pagination,
                showAlertBanner: isError,
                showProgressBars: isFetching,
                sorting
              }}
              muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
            />
          </CardContent>
        </Card>
        {renderDeleteDialog()}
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
      </Stack>
    )
  }, [
    ability,
    router,
    loadingExport,
    handleExportTableList,
    onClickProductCodeEdit,
    pagination,
    data?.data,
    data?.total,
    renderToolbar,
    isError,
    handleChangePagination,
    isLoading,
    isFetching,
    sorting,
    renderDeleteDialog,
    isModalImport,
    toggleModalImport,
    handleDownloadTemplate,
    handleImportFile,
    loadingImport,
    loadingTemplate,
    isErrorImport,
    dataSuccessImport,
    handleDownloadErrorFile,
    progress
  ])

  return RenderMain
}

export default MainPage
