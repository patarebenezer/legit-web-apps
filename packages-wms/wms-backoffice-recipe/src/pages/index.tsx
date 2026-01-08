/* React Imports */
import React, { useCallback, useMemo, useState, useContext, useEffect } from 'react'

/* MUI Imports */
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  CardHeader,
  Grid,
  IconButton,
  Stack,
  Tooltip,
  Typography
} from '@mui/material'
import { AutorenewOutlined, FileDownloadOutlined, FileUploadOutlined, NavigateNext, Refresh } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */
import MaterialReactTable from 'material-react-table'
import Link from 'next/link'
import { useRouter } from 'next/router'
import dayjs from 'dayjs'

/* Custom Imports */
import columns from './column'
import { CLoading, ModalDelete, ModalImport } from '../components'
import {
  useGetListTable,
  useGetDeleteMultiple,
  useGetExcelTemplate,
  useGetExportData,
  useImportFile,
  useGetExcelTemplateUpload,
  useImportFileUpdate
} from '../hooks'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'

/* Types Imports */
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { IListRecipe, IDeleteRecipeMultiple, ISelectedRecipe, FileProp } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/recipe'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Master
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Recipe
  </Typography>
]

const MainPage: React.FC = () => {
  /* Hooks */
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const dispatch = useAppDispatch()

  /* States */
  const [selectedProductRecipeIds, setSelectedProductRecipeIds] = useState<string[]>([])
  const [selectedRecipe, setSelectedRecipe] = useState<ISelectedRecipe[]>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const [isModalImport, setModalImport] = useState<boolean>(false)
  const [isErrorImport, setErrorImport] = useState<boolean>(false)
  const [dataSuccessImport, setDataSuccessImport] = useState<{ isSuccess: boolean; totalRow: number }>({
    isSuccess: false,
    totalRow: 0
  })
  const [dataBinary, setDataBinary] = useState<any>(null)
  const [progress, setProgress] = useState(0)
  const [isUpdateModal, setIsUpdateModal] = useState<boolean>(false)

  /* Queries */
  const dataTable = useGetListTable({
    columnFilters,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  /** Mutations */
  const mutationDelete = useGetDeleteMultiple()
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
    if (loadingImport && (status === 'loading' || statusUpdate === 'loading') && temp <= 100) {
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
  }, [isSuccessImport, loadingImport, status, statusUpdate])

  /* Functions */
  const toggleModalImport = useCallback(() => {
    setModalImport(!isModalImport)
  }, [isModalImport])

  const onClickBtnImport = useCallback(
    (isUpdate: boolean) => {
      setIsUpdateModal(isUpdate)
      toggleModalImport()
    },
    [toggleModalImport]
  )

  const handleExportTableList = useCallback(() => {
    mutationExport(undefined, {
      onSuccess: data => {
        const fileName = `WMS_MASTER_RECIPE_${dayjs().format('YYYY-MM-DD')}.xls`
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
        const fileName = `TEMPLATE-RECIPE_${dayjs().format('YYYY-MM-DD')}.xls`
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
    const fileName = `FILE-ERROR-RECIPE_${dayjs().format('YYYY-MM-DD')}.xls`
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
        const fileName = `TEMPLATE-RECIPE-update_${dayjs().format('YYYY-MM-DD')}.xls`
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
      setProgress(0)
      try {
        mutationImportUpdate(files, {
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
              setDataSuccessImport({ isSuccess: true, totalRow: dataRes?.updated })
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
    [dispatch, mutationImportUpdate, refetch, toggleModalImport]
  )

  const handleDownloadErrorFileUpdate = useCallback(() => {
    const fileName = `FILE-ERROR-ITEMS-update_${dayjs().format('YYYY-MM-DD')}.xls`
    const url = window.URL.createObjectURL(new Blob([dataBinary]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', fileName)
    document.body.appendChild(link)
    link.click()
    link.remove()
  }, [dataBinary])

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const toggleModalDeleteProduct = useCallback(() => {
    toggleModalDelete()
  }, [toggleModalDelete])

  const onCheckProduct = useCallback((row: IListRecipe, event: any) => {
    if (event.target.checked) {
      setSelectedProductRecipeIds(prev => [...prev, event.target.value])
      setSelectedRecipe(prev => [...prev, { recipeId: row.recipeId, recipeProductId: event.target.value }])
    } else {
      setSelectedProductRecipeIds(prev => prev.filter(id => id !== event.target.value))
      setSelectedRecipe(prev => prev.filter(el => el.recipeProductId !== event.target.value))
    }
  }, [])

  const onSelectAllRecipe = useCallback(
    (e: any) => {
      if (e.target.checked) {
        const tempSelectedProductRecipeIds: string[] = []
        const tempSelectedRecipe: ISelectedRecipe[] = []

        data?.data?.forEach(recipe => {
          tempSelectedProductRecipeIds.push(recipe.recipeProductId)
          tempSelectedRecipe.push({ recipeId: recipe.recipeId, recipeProductId: recipe.recipeProductId })
        })

        setSelectedProductRecipeIds(tempSelectedProductRecipeIds)
        setSelectedRecipe(tempSelectedRecipe)
      } else {
        setSelectedProductRecipeIds([])
        setSelectedRecipe([])
      }
    },
    [data?.data]
  )

  const onDeleteData = useCallback(() => {
    try {
      const payload: IDeleteRecipeMultiple = { recipeIdList: [] }
      let currentRecipeId: string = ''
      let currentRecipeIdIndex = -1

      selectedRecipe.forEach(item => {
        if (item.recipeId !== currentRecipeId) {
          currentRecipeId = item.recipeId
          currentRecipeIdIndex += 1
          payload.recipeIdList[currentRecipeIdIndex] = {
            recipeId: currentRecipeId,
            recipeProductIdList: []
          }
        }
        payload.recipeIdList[currentRecipeIdIndex].recipeProductIdList.push({
          recipeProductId: item.recipeProductId
        })
      })

      toggleModalDelete()
      refetch()
      mutationDelete.mutate(
        { ...payload },
        {
          onSuccess(data) {
            if (data) {
              setSelectedProductRecipeIds([])
              setSelectedRecipe([])
              toggleModalDelete()
              refetch()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete Recipe'
                })
              )
            }
          },
          onError(err) {
            console.log('err>>response>>submit', err)
          }
        }
      )
    } catch (error) {
      console.log('err>>response>>submit', error)
    }
  }, [dispatch, mutationDelete, refetch, selectedRecipe, toggleModalDelete])

  const onClickRecipeEdit = useCallback(
    (row: IListRecipe) => {
      router.push(`/wms/recipe/edit/${row.recipeId}`)
    },
    [router]
  )

  /* Render Functions */
  const renderToolbar = useCallback(() => {
    return (
      <Stack direction='row' spacing={2}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        <LoadingButton
          color='secondary'
          startIcon={<FileDownloadOutlined />}
          onClick={() => onClickBtnImport(false)}
          variant='outlined'
        >
          Import
        </LoadingButton>
        <LoadingButton
          color='secondary'
          onClick={() => onClickBtnImport(true)}
          startIcon={<AutorenewOutlined />}
          variant='outlined'
        >
          Upload
        </LoadingButton>
      </Stack>
    )
  }, [refetch, onClickBtnImport])

  const RenderMain = useMemo(() => {
    if (isLoading) {
      return (
        <>
          <CLoading />
        </>
      )
    }
    return (
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader
            title='Recipe'
            action={
              ability?.can('MANAGE', router.pathname) && (
                <Stack direction='row' spacing={2}>
                  <LoadingButton
                    loading={loadingExport}
                    color='secondary'
                    startIcon={<FileUploadOutlined />}
                    onClick={handleExportTableList}
                    variant='outlined'
                  >
                    Export
                  </LoadingButton>
                  <Button color='primary' onClick={() => router.push('/wms/recipe/add')} variant='contained'>
                    Add Recipe
                  </Button>
                </Stack>
              )
            }
          />
          {ability?.can('MANAGE', router.pathname) && (
            <Box sx={{ p: 5 }}>
              <Typography display='inline'>{selectedRecipe.length} row(s) on this page are selected</Typography>
              <LoadingButton
                variant='contained'
                color='error'
                sx={{ ml: 5 }}
                disabled={!selectedRecipe.length}
                onClick={toggleModalDeleteProduct}
              >
                Delete Recipe
              </LoadingButton>
            </Box>
          )}
          <CardContent>
            <MaterialReactTable
              columns={columns(
                onClickRecipeEdit,
                toggleModalDeleteProduct,
                pagination.pageIndex,
                pagination.pageSize,
                onCheckProduct,
                selectedProductRecipeIds,
                data?.data || [],
                onSelectAllRecipe
              )}
              data={data?.data ?? []}
              rowNumberMode='static'
              initialState={{
                showColumnFilters: true,
                density: 'compact',
                columnVisibility: { action: ability?.can('MANAGE', router.pathname) }
              }}
              manualFiltering
              manualPagination
              enablePinning
              enableColumnActions={false}
              enableHiding={false}
              enableDensityToggle={false}
              enableFullScreenToggle={false}
              enableGlobalFilter={false}
              renderTopToolbarCustomActions={renderToolbar}
              enableSorting
              manualSorting
              enableStickyHeader
              enableStickyFooter
              muiTableBodyRowProps={() => ({
                sx: {
                  backgroundColor: '#FFFFFF'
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
                setSelectedProductRecipeIds([])
                setSelectedRecipe([])
              }}
              onPaginationChange={property => {
                handleChangePagination(property)
                setSelectedProductRecipeIds([])
                setSelectedRecipe([])
              }}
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
          <Grid item xs={12} md={6}>
            <ModalDelete openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onDeleteData} />
          </Grid>
          <ModalImport
            openModal={isModalImport}
            toggle={toggleModalImport}
            downloadTemplate={isUpdateModal ? handleDownloadTemplateUpdate : handleDownloadTemplate}
            handleImport={isUpdateModal ? handleImportFileUpdate : handleImportFile}
            isLoadingImport={isUpdateModal ? loadingImportUpdate : loadingImport}
            isLoadingTemplate={isUpdateModal ? loaddingTemplateUpdate : loadingTemplate}
            isErrorUpload={isErrorImport}
            setErrorUpload={setErrorImport}
            dataSuccessImport={dataSuccessImport}
            setDataSuccessImport={setDataSuccessImport}
            handleDownloadErrorFile={isUpdateModal ? handleDownloadErrorFileUpdate : handleDownloadErrorFile}
            progressPercentage={progress}
            isUpdate={isUpdateModal}
            columnFilters={isUpdateModal ? columnFilters : []}
          />
        </Card>
      </Stack>
    )
  }, [
    isLoading,
    ability,
    router,
    loadingExport,
    handleExportTableList,
    selectedRecipe.length,
    toggleModalDeleteProduct,
    onClickRecipeEdit,
    pagination,
    onCheckProduct,
    selectedProductRecipeIds,
    data?.data,
    data?.total,
    onSelectAllRecipe,
    renderToolbar,
    isError,
    isFetching,
    sorting,
    openModalDelete,
    toggleModalDelete,
    onDeleteData,
    isModalImport,
    toggleModalImport,
    isUpdateModal,
    handleDownloadTemplateUpdate,
    handleDownloadTemplate,
    handleImportFileUpdate,
    handleImportFile,
    loadingImportUpdate,
    loadingImport,
    loaddingTemplateUpdate,
    loadingTemplate,
    isErrorImport,
    dataSuccessImport,
    handleDownloadErrorFileUpdate,
    handleDownloadErrorFile,
    progress,
    columnFilters,
    handleChangePagination
  ])

  return RenderMain
}

export default MainPage
