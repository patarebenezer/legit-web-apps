import React, { FC, useCallback, useMemo, useState, useEffect, useContext } from 'react'
import MaterialReactTable from 'material-react-table'
import type { PaginationState } from '@tanstack/react-table'
import columns from './column'
import { useRouter } from 'next/router'
import { CLoading } from '@backoffice/components'
import { ModalAdd, ModalDelete } from '../components'
import {
  Box,
  Button,
  Card,
  CardHeader,
  Grid,
  IconButton,
  Tooltip,
  Menu,
  MenuItem,
  Divider,
  Typography,
  Breadcrumbs
} from '@mui/material'
import { useGetListTable, useAddSalesMode, useUpdateSalesMode, useDeleteSalesMode } from '../hooks'
import { Refresh, FileUploadOutlined, NavigateNext } from '@mui/icons-material'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { IData, IListSaleMode, IPropsUpdateSalesMode } from '../types'
import ModalEditSalesMode from '../components/ModalEditSalesMode'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
;('backoffice/src/layouts/components/acl/Can')
import Link from 'next/link'

type IFormValues = {
  salesModeName: string
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/' color='error'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Product
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Sales Mode
  </Typography>
]

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const mutation = useAddSalesMode()
  const mutationUpdate = useUpdateSalesMode()
  const mutationDelete = useDeleteSalesMode()
  const dispatch = useAppDispatch()
  const [salesModeSelected, setSalesModeSelected] = useState<string>()

  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const [openModalEdit, setOpenModalEdit] = useState<boolean>(false)
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)

  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [dataSelected, setDataSelected] = useState<IData>()
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const [fetchingSubmit, setFetchingSubmit] = useState<boolean>(false)
  const [fetchingEdit, setFetchingEdit] = useState<boolean>(false)

  const toggleModalAdd = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])

  const toggleModalEdit = useCallback(() => {
    setOpenModalEdit(!openModalEdit)
  }, [openModalEdit])

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const handleDropdownOpen = (event: React.SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }

  const handleDropdownClose = useCallback(
    (url?: string) => {
      if (url) {
        router.push(url)
      }
      setAnchorEl(null)
    },
    [router]
  )

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const dataTable = useGetListTable({
    globalFilter,
    pagination
  })

  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const handleChangeSearch = useCallback(
    (value: string) => {
      if (value === '') {
        setPagination(cachePagination)
      } else {
        setPagination({
          pageIndex: 0,
          pageSize: cachePagination.pageSize
        })
      }
      setGlobalFilter(value)
    },
    [cachePagination]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const toggleModalEditDetails = useCallback(
    (data: IListSaleMode) => {
      if (ability?.can('MANAGE', router.pathname)) {
        setDataSelected(data as IData)
        setSalesModeSelected(data.salesModeId)
        toggleModalEdit()
      }
    },
    [ability, router.pathname, toggleModalEdit]
  )

  const toggleModalDeleteVariant = useCallback(
    (data: IListSaleMode) => {
      if (ability?.can('MANAGE', router.pathname)) {
        setSalesModeSelected(data.salesModeId)
        toggleModalDelete()
      }
    },
    [ability, router.pathname, toggleModalDelete]
  )

  useEffect(() => {
    setFetchingSubmit(mutation?.isLoading)
  }, [mutation, setFetchingSubmit])

  useEffect(() => {
    setFetchingEdit(mutationUpdate?.isLoading)
  }, [mutationUpdate, setFetchingEdit])

  //EVENT SUBMIT ADD SALES MODE
  const onSubmitFormData = useCallback(
    (val: IFormValues) => {
      try {
        mutation.mutate(
          {
            salesModeName: val.salesModeName
          },
          {
            onSuccess(data) {
              if (data) {
                toggleModalAdd()
                refetch()
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add Sales Mode'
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
    },
    [dispatch, mutation, refetch, toggleModalAdd]
  )

  //EVENT SUBMIT UPDATE SALES MODE
  const onSubmitUpdate = useCallback(
    (val: IPropsUpdateSalesMode) => {
      try {
        mutationUpdate.mutate(
          {
            salesModeId: val.salesModeId,
            salesModeName: val.salesModeName,
            isActive: val.isActive
          },
          {
            onSuccess(data) {
              if (data) {
                toggleModalEdit()
                refetch()
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Update Sales Mode'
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
    },
    [dispatch, mutationUpdate, refetch, toggleModalEdit]
  )

  //EVENT SUBMIT DELETE SALES MODE
  const onDeleteData = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          salesModeId: salesModeSelected
        },
        {
          onSuccess(data) {
            if (data) {
              toggleModalDelete()
              refetch()
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete Sales Mode'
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
  }, [dispatch, mutationDelete, refetch, toggleModalDelete, salesModeSelected])

  const onExportFile = useCallback(
    (type: any) => {
      setAnchorEl(null)
      const fileName = `variant_list.${type === 'CSV' ? 'csv' : 'xlsx'}`
      const params = {
        limit: pagination.pageSize,
        orderBy: 'createdAt',
        pageIndex: pagination.pageIndex,
        ...(globalFilter !== '' ? { search: globalFilter } : {}),
        sortBy: 'asc',
        type: type
      }
      Utils.HttpClient.get(`/api/v1/backoffice/core/export/variant`, { params, responseType: 'blob' })
        .then((response: any) => {
          const url = window.URL.createObjectURL(new Blob([response.data]))
          const link = document.createElement('a')
          link.href = url
          link.setAttribute('download', fileName)
          document.body.appendChild(link)
          link.click()
        })
        .catch((err: any) => {
          console.log('error>>generateExcel', err)
        })
    },
    [pagination, globalFilter]
  )

  const renderTollbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        {false && (
          <Button color='secondary' startIcon={<FileUploadOutlined />} variant='outlined' onClick={handleDropdownOpen}>
            Export
          </Button>
        )}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => handleDropdownClose()}
          sx={{ '& .MuiMenu-paper': { width: 230 } }}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left'
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'left'
          }}
        >
          <MenuItem onClick={() => onExportFile('EXCEL')} sx={{ py: 2 }}>
            Excel
          </MenuItem>
          <Divider sx={{ mt: 0, mb: 1 }} />
          <MenuItem onClick={() => onExportFile('CSV')} sx={{ py: 2 }}>
            CSV
          </MenuItem>
        </Menu>
        {ability?.can('MANAGE', router.pathname) && (
          <Button color='primary' onClick={toggleModalAdd} variant='contained'>
            Add Sales Mode
          </Button>
        )}
      </Box>
    )
  }, [anchorEl, ability, router.pathname, toggleModalAdd, refetch, handleDropdownClose, onExportFile])

  const RenderMain = useMemo(() => {
    if (isLoading) {
      return (
        <>
          <CLoading />
        </>
      )
    }

    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <CardHeader title='List Sales Mode' />
          <MaterialReactTable
            columns={columns(
              toggleModalEditDetails,
              toggleModalDeleteVariant,
              pagination.pageIndex,
              pagination.pageSize
            )}
            data={data?.data ?? []} //data is undefined on first render
            manualPagination
            enableSorting={false}
            enableColumnFilters={false}
            enableFullScreenToggle={false}
            enableDensityToggle={false}
            enableHiding={false}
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
            renderTopToolbarCustomActions={renderTollbar}
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.totalData ?? 0}
            state={{
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
          <Grid item xs={12} md={6}>
            <ModalAdd
              openModal={openModalAdd}
              toggle={toggleModalAdd}
              fetchingSubmit={fetchingSubmit}
              setFormData={(val: IFormValues) => onSubmitFormData(val)}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <ModalEditSalesMode
              openModal={openModalEdit}
              toggle={toggleModalEdit}
              data={dataSelected}
              fetchingEdit={fetchingEdit}
              setFormData={(val: IPropsUpdateSalesMode) => onSubmitUpdate(val)}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <ModalDelete openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onDeleteData} />
          </Grid>
        </Card>
      </>
    )
  }, [
    isLoading,
    toggleModalEditDetails,
    toggleModalDeleteVariant,
    data?.data,
    data?.totalData,
    isError,
    renderTollbar,
    handleChangeSearch,
    handleChangePagination,
    globalFilter,
    pagination,
    isFetching,
    openModalAdd,
    toggleModalAdd,
    fetchingSubmit,
    openModalEdit,
    toggleModalEdit,
    dataSelected,
    fetchingEdit,
    openModalDelete,
    toggleModalDelete,
    onDeleteData,
    onSubmitFormData,
    onSubmitUpdate
  ])

  return RenderMain
}

export default MainPage
