/* React Imports */
import React, { useCallback, useState, useContext, useEffect } from 'react'

/* MUI Imports */
import { Box, Breadcrumbs, Button, Card, CardHeader, IconButton, Stack, Tooltip, Typography } from '@mui/material'
import { FileDownloadOutlined, FileUploadOutlined, NavigateNext, Refresh } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */
import MaterialReactTable from 'material-react-table'
import Link from 'next/link'
import dayjs from 'dayjs'
import { useRouter } from 'next/router'
import debounce from 'lodash/debounce'

/* Custom Imports */
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { ModalAdd, ModalEdit, ModalImport } from 'src/compoenents'
import columns from './column'
import {
  useGetListBrand,
  usePostSubmit,
  useGetDetailBrand,
  usePutBrand,
  useGetExportData,
  useGetExcelTemplate,
  useImportFile,
  useGetListSite
} from 'src/hooks'
import { IFormInput, IListBrand, FileProp, TDetail } from 'src/types'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/brand' color='error'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Master
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Brand
  </Typography>
]

const MainPage: React.FC = () => {
  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)

  /* State */
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [isModalAdd, setModalAdd] = useState<boolean>(false)
  const [isModalEdit, setModalEdit] = useState<boolean>(false)
  const [brandIdSelected, setBrandIdSelected] = useState<string>('')
  const [brandSelected, setBrandSelected] = useState<TDetail>()
  const [isModalImport, setModalImport] = useState<boolean>(false)
  const [isErrorImport, setErrorImport] = useState<boolean>(false)
  const [dataSuccessImport, setDataSuccessImport] = useState<{ isSuccess: boolean; totalRow: number }>({
    isSuccess: false,
    totalRow: 0
  })
  const [dataBinary, setDataBinary] = useState<any>(null)
  const [progress, setProgress] = React.useState(0)
  const [siteQueryString, setSiteQueryString] = useState('')

  /* Queries */
  const dataTable = useGetListBrand({
    columnFilters,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const { mutateAsync: mutationDetail } = useGetDetailBrand()

  const dataListSite = useGetListSite(siteQueryString)
  const { data: siteList } = dataListSite

  /* Mutations */
  const { mutate: mutationAdd, isLoading: isLoadingSubmitAdd } = usePostSubmit()
  const { mutate: mutationEdit, isLoading: isLoadingSubmitEdit } = usePutBrand({ brandId: brandIdSelected })
  const { mutate: mutationExport, isLoading: loadingExportData } = useGetExportData({ columnFilters })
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
  const onSearchSite = debounce((sitesCode: string) => setSiteQueryString(sitesCode), 1000)

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const toggleModalAdd = useCallback(() => {
    setModalAdd(!isModalAdd)
  }, [isModalAdd])

  const toggleModalEdit = useCallback(() => {
    setModalEdit(!isModalEdit)
  }, [isModalEdit])

  const toggleModalImport = useCallback(() => {
    setModalImport(!isModalImport)
  }, [isModalImport])

  const toggleModalEditSelected = useCallback(
    (data: IListBrand) => {
      setBrandIdSelected(data.brandId)

      mutationDetail(
        { brandId: data.brandId },
        {
          onSuccess(data) {
            const res: TDetail = data.data.data
            if (data) {
              setBrandSelected(res)
              toggleModalEdit()
            }
          }
        }
      )
    },
    [mutationDetail, toggleModalEdit]
  )

  const onSubmitAdd = useCallback(
    (val: IFormInput) => {
      const payload = {
        brandCode: val.brandCode,
        brandName: val.brandName,
        sitesId: val.sites?.sitesId || ''
      }

      mutationAdd(
        {
          ...payload
        },
        {
          onSuccess(data) {
            if (data) {
              toggleModalAdd()
              refetch()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Add Brand'
                })
              )
            }
          },
          onError(err) {
            console.log('err>>response>>submit', err)
          }
        }
      )
    },
    [dispatch, mutationAdd, refetch, toggleModalAdd]
  )

  const onSubmitEdit = useCallback(
    (val: IFormInput) => {
      const payload = {
        brandName: val.brandName
      }

      mutationEdit(
        {
          ...payload
        },
        {
          onSuccess(data) {
            if (data) {
              toggleModalEdit()
              refetch()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Edit Brand'
                })
              )
            }
          },
          onError(err) {
            console.log('err>>response>>submit', err)
          }
        }
      )
    },
    [dispatch, mutationEdit, refetch, toggleModalEdit]
  )

  const handleExportTableList = useCallback(() => {
    mutationExport(undefined, {
      onSuccess: data => {
        const fileName = `WMS_MASTER-BRAND_${dayjs().format('YYYY-MM-DD')}.xls`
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
        const fileName = `TEMPLATE-BRAND_${dayjs().format('YYYY-MM-DD')}.xls`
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
    const fileName = `FILE-ERROR-BRAND_${dayjs().format('YYYY-MM-DD')}.xls`
    const url = window.URL.createObjectURL(new Blob([dataBinary]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', fileName)
    document.body.appendChild(link)
    link.click()
    link.remove()
  }, [dataBinary])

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

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Brand'
          action={
            <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
              {ability?.can('MANAGE', router.pathname) && (
                <>
                  <LoadingButton
                    loading={loadingExportData}
                    color='secondary'
                    startIcon={<FileUploadOutlined />}
                    onClick={handleExportTableList}
                    variant='outlined'
                  >
                    Export
                  </LoadingButton>
                  <Button color='primary' variant='contained' onClick={toggleModalAdd}>
                    Add New
                  </Button>
                </>
              )}
            </Box>
          }
        />
        <MaterialReactTable
          columns={columns(toggleModalEditSelected, pagination.pageIndex, pagination.pageSize)}
          data={data?.data ?? []}
          rowNumberMode='static'
          initialState={{
            showColumnFilters: true,
            density: 'compact',
            columnVisibility: {
              action: ability?.can('MANAGE', router.pathname)
            }
          }}
          manualFiltering
          manualPagination
          enableSorting
          enableColumnActions={false}
          enableHiding={false}
          enableDensityToggle={false}
          enableFullScreenToggle={false}
          enableGlobalFilter={false}
          renderTopToolbarCustomActions={renderToolbar}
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
        <ModalAdd
          toggle={toggleModalAdd}
          openModal={isModalAdd}
          setFormData={(val: IFormInput) => onSubmitAdd(val)}
          isLoading={isLoadingSubmitAdd}
          onSearchSite={onSearchSite}
          optionSites={siteList?.data || []}
        />
        <ModalEdit
          toggle={toggleModalEdit}
          openModal={isModalEdit}
          setFormData={(val: IFormInput) => onSubmitEdit(val)}
          data={brandSelected as TDetail}
          isLoading={isLoadingSubmitEdit}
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
      </Card>
    </Stack>
  )
}

export default MainPage
