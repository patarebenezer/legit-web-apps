/* React Imports */
import React, { useContext, useCallback, useMemo, useState, useEffect } from 'react'

/* MUI Imports */
import { Button, Card, CardHeader, IconButton, Stack, Tooltip } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { FileDownloadOutlined, FileUploadOutlined, AutorenewOutlined, Refresh } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import MaterialReactTable from 'material-react-table'
import columns from './column'
import { useRouter } from 'next/router'
import {
  useGetListTable,
  useGetExcelTemplate,
  useGetExportData,
  useImportFile,
  useGetExcelTemplateUpload,
  useImportFileUpdate
} from 'src/hooks'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { ModalImport, ModalImportUpdate } from 'src/components'

/* Type Imports */
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import type { IListItems, FileProp } from 'src/types'

const MainPage: React.FC = () => {
  /* Hooks */
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const dispatch = useAppDispatch()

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

  const [isModalUpdate, setModalUpdate] = useState<boolean>(false)
  const [isErrorUpdate, setErrorUpdate] = useState<boolean>(false)
  const [dataSuccessUpdate, setDataSuccessUpdate] = useState<{ isSuccess: boolean; totalRow: number }>({
    isSuccess: false,
    totalRow: 0
  })
  const [dataBinaryUpdate, setDataBinaryUpdate] = useState<any>(null)
  const [progressUpdate, setProgressUpdate] = useState(0)

  /* Queries */
  const dataTable = useGetListTable({
    columnFilters,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  /** Mutations */
  const { mutate: mutationExport, isLoading: loadingExport } = useGetExportData({ columnFilters, pagination })
  const { mutate: mutationTemplate, isLoading: loadingTemplate } = useGetExcelTemplate()
  const { mutate: mutatationImport, isLoading: loadingImport, isSuccess: isSuccessImport, status } = useImportFile()
  const { mutate: mutationTemplateUpdate, isLoading: loaddingTemplateUpdate } = useGetExcelTemplateUpload({
    columnFilters,
    pagination
  })
  const { mutate: mutationImportUpdate, isLoading: loadingImportUpdate, status: statusUpdate } = useImportFileUpdate()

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

  useEffect(() => {
    let temp = 0
    if (loadingImportUpdate && statusUpdate === 'loading' && temp <= 100) {
      const timer = setInterval(() => {
        setProgressUpdate(oldProgress => {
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
  }, [loadingImportUpdate, statusUpdate])

  /* Functions */
  const toggleModalImport = useCallback(() => {
    setModalImport(!isModalImport)
  }, [isModalImport])

  const toggleModalUpdate = useCallback(() => {
    setModalUpdate(!isModalUpdate)
  }, [isModalUpdate])

  const handleExportTableList = useCallback(() => {
    mutationExport(undefined, {
      onSuccess: data => {
        const fileName = `ITEMS_${dayjs().format('YYYY-MM-DD')}.xls`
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
        const fileName = `TEMPLATE-ITEMS_${dayjs().format('YYYY-MM-DD')}.xls`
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
    const fileName = `FILE-ERROR-ITEMS_${dayjs().format('YYYY-MM-DD')}.xls`
    const url = window.URL.createObjectURL(new Blob([dataBinary]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', fileName)
    document.body.appendChild(link)
    link.click()
    link.remove()
  }, [dataBinary])

  const handleDownloadTemplateUpdate = useCallback(() => {
    mutationTemplateUpdate(undefined, {
      onSuccess: data => {
        const fileName = `TEMPLATE-ITEMS-update_${dayjs().format('YYYY-MM-DD')}.xls`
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
  }, [dispatch, mutationTemplateUpdate])

  const handleImportFileUpdate = useCallback(
    (files: FileProp[]) => {
      setProgressUpdate(0)
      try {
        mutationImportUpdate(files, {
          async onSuccess(data: any) {
            setProgressUpdate(100)
            if (data?.status === 201) {
              refetch()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Upload File'
                })
              )
              const dataRes = JSON.parse(await data?.data.text())
              setDataSuccessUpdate({ isSuccess: true, totalRow: dataRes?.updated })
            } else if (data?.status === 200) {
              setErrorUpdate(true)
              setDataBinaryUpdate(data?.data)
            } else {
              refetch()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Error While Uploading Data'
                })
              )
              toggleModalUpdate()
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
    [dispatch, mutationImportUpdate, refetch, toggleModalUpdate]
  )

  const handleDownloadErrorFileUpdate = useCallback(() => {
    const fileName = `FILE-ERROR-ITEMS-update_${dayjs().format('YYYY-MM-DD')}.xls`
    const url = window.URL.createObjectURL(new Blob([dataBinaryUpdate]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', fileName)
    document.body.appendChild(link)
    link.click()
    link.remove()
  }, [dataBinaryUpdate])

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const onClickItemsEdit = useCallback(
    (row: IListItems, action: string) => {
      router.push(`/wms/items/${action}/${row.masterProductId}`)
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
        <LoadingButton
          color='secondary'
          startIcon={<AutorenewOutlined />}
          onClick={toggleModalUpdate}
          variant='outlined'
        >
          Update
        </LoadingButton>
      </Stack>
    )
  }, [refetch, toggleModalImport, toggleModalUpdate])

  const RenderMain = useMemo(() => {
    return (
      <Card>
        <CardHeader
          title='Items'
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
                      onClick={() => {
                        router.push('/wms/items/add')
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
        <MaterialReactTable
          columns={columns(onClickItemsEdit, Boolean(ability?.can('MANAGE', router.pathname)))}
          data={data?.data ?? []}
          enableRowNumbers
          rowNumberMode='static'
          initialState={{ showColumnFilters: true, density: 'compact' }}
          manualFiltering
          manualPagination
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
        <ModalImportUpdate
          openModal={isModalUpdate}
          toggle={toggleModalUpdate}
          downloadTemplate={handleDownloadTemplateUpdate}
          handleImport={handleImportFileUpdate}
          isLoadingImport={loadingImportUpdate}
          isLoadingTemplate={loaddingTemplateUpdate}
          isErrorUpload={isErrorUpdate}
          setErrorUpload={setErrorUpdate}
          dataSuccessImport={dataSuccessUpdate}
          setDataSuccessImport={setDataSuccessUpdate}
          handleDownloadErrorFile={handleDownloadErrorFileUpdate}
          progressPercentage={progressUpdate}
          columnFilters={columnFilters}
        />
      </Card>
    )
  }, [
    ability,
    router,
    loadingExport,
    handleExportTableList,
    onClickItemsEdit,
    data?.data,
    data?.total,
    renderToolbar,
    isError,
    handleChangePagination,
    isLoading,
    pagination,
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
    progress,
    isModalUpdate,
    toggleModalUpdate,
    handleDownloadTemplateUpdate,
    handleImportFileUpdate,
    loadingImportUpdate,
    loaddingTemplateUpdate,
    isErrorUpdate,
    dataSuccessUpdate,
    handleDownloadErrorFileUpdate,
    progressUpdate,
    columnFilters
  ])

  return RenderMain
}

export default MainPage
