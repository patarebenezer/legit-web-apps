/* React Imports */
import React, { useContext, useCallback, useMemo, useState, useEffect } from 'react'

/* MUI Imports */
import {
  Breadcrumbs,
  Button,
  Card,
  CardHeader,
  IconButton,
  Stack,
  Tooltip,
  Typography,
  CardContent
} from '@mui/material'
import { LoadingButton } from '@mui/lab'

/* Icon Imports */
import { FileDownloadOutlined, FileUploadOutlined, NavigateNext, Refresh } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import Link from 'next/link'
import dayjs from 'dayjs'
import columns from './column'
import MaterialReactTable from 'material-react-table'
import { useRouter } from 'next/router'
import { ModalImport } from 'src/components'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { useGetListTable, useGetExcelTemplate, useImportFile, useGetExportData } from 'src/hooks'

/* Type Imports */
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import type { IListTransferRequest, FileProp } from 'src/types'

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/transfer-request' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Order Request</Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Transfer Request
  </Typography>
]

const MainPage: React.FC = () => {
  /* Hooks */
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const dispatch = useAppDispatch()
  const selectedSite = useAppSelector(store => store.multiEcosystem.selectedSite)

  /* States */
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [sorting, setSorting] = useState<SortingState>([])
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

  /* Queries */
  const dataTable = useGetListTable({
    site: selectedSite,
    columnFilters,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  /** Mutations */
  const { mutate: mutationExport, isLoading: loadingExportData } = useGetExportData({ columnFilters })
  const { mutate: mutationTemplate, isLoading: loadingTemplate } = useGetExcelTemplate()
  const { mutate: mutatationImport, isLoading: loadingImport, isSuccess: isSuccessImport, status } = useImportFile()

  /* Effects */
  useEffect(() => {
    setPagination({
      pageSize: 10,
      pageIndex: 0
    })
  }, [selectedSite])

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
        const fileName = `WMS_TRANSFER-REQUEST_${dayjs().format('YYYY-MM-DD')}.xls`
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
        const fileName = `TEMPLATE-TRANSFER-REQUEST_${dayjs().format('YYYY-MM-DD')}.xls`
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
    const fileName = `FILE-ERROR-TRANSFER-REQUEST_${dayjs().format('YYYY-MM-DD')}.xls`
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

  const onClickTransferRequestAction = useCallback(
    (row: IListTransferRequest, action: string) => {
      router.push(`/wms/transfer-request/${action}/${row.transferRequestId}`)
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

  const RenderMain = useMemo(() => {
    return (
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader
            title='Transfer Request'
            {...(ability?.can('MANAGE', router.pathname)
              ? {
                  action: (
                    <Stack spacing={2} direction='row'>
                      <LoadingButton
                        loading={loadingExportData}
                        color='secondary'
                        startIcon={<FileUploadOutlined />}
                        onClick={handleExportTableList}
                        variant='outlined'
                      >
                        Export
                      </LoadingButton>
                      <Button
                        color='primary'
                        onClick={() => {
                          router.push('/wms/transfer-request/add')
                        }}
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
                onClickTransferRequestAction,
                pagination.pageIndex,
                pagination.pageSize,
                Boolean(ability?.can('MANAGE', router.pathname))
              )}
              data={data?.data ?? []}
              rowNumberMode='static'
              initialState={{ showColumnFilters: true, density: 'compact' }}
              manualFiltering
              manualPagination
              manualSorting
              enableSorting={false}
              enableColumnActions={false}
              enableHiding={false}
              enableDensityToggle={false}
              enableFullScreenToggle={false}
              enableGlobalFilter={false}
              renderTopToolbarCustomActions={renderToolbar}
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
        </Card>
      </Stack>
    )
  }, [
    ability,
    router,
    loadingExportData,
    handleExportTableList,
    onClickTransferRequestAction,
    pagination,
    data?.data,
    data?.total,
    renderToolbar,
    isError,
    handleChangePagination,
    isLoading,
    isFetching,
    sorting,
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
