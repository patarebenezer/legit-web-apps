import React, { FC, useCallback, useMemo, useState, useContext } from 'react'
import MaterialReactTable from 'material-react-table'
import type { PaginationState } from '@tanstack/react-table'
import columns from './column'
import { useRouter } from 'next/router'
import { CLoading } from '@backoffice/components'
import { ModalAdd, ModalDelete } from '../components'
import { Box, Button, Card, CardHeader, IconButton, Tooltip, Typography, Breadcrumbs } from '@mui/material'
import { useGetListTable, useDeleteVariant, useGetEnumInventoryLevel } from '../hooks'
import { Refresh, NavigateNext } from '@mui/icons-material'
import * as Utils from '@backoffice/utils'
import { IListVariant } from '../types'
import ModalEditVariant from '../components/ModalEditVariant'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import Link from 'next/link'

const breadcrumbs = [
  <Link key='1' passHref href='/' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' passHref href='/' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Product</Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Variant v2
  </Typography>
]

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const [variantEdited, setVariantEdited] = useState<number>(-99)
  const [variantDeleted, setVariantDeleted] = useState<number>(-99)
  const mutationDelete = useDeleteVariant()
  const dispatch = useAppDispatch()

  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const [openModalEdit, setOpenModalEdit] = useState<boolean>(false)
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)

  const toggleModalAdd = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])

  const toggleModalEdit = useCallback(() => {
    setOpenModalEdit(!openModalEdit)
  }, [openModalEdit])

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])
  const [globalFilter, setGlobalFilter] = useState<string>('')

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

  const enumInventoryLevel = useGetEnumInventoryLevel()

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
    (data: IListVariant) => {
      if (ability?.can('MANAGE', router.pathname)) {
        setVariantEdited(data.variantId)
        toggleModalEdit()
      }
    },
    [ability, router.pathname, toggleModalEdit]
  )

  const toggleModalDeleteVariant = useCallback(
    (data: IListVariant) => {
      if (ability?.can('MANAGE', router.pathname)) {
        setVariantDeleted(data.variantId)
        toggleModalDelete()
      }
    },
    [ability, router.pathname, toggleModalDelete]
  )

  //EVENT SUBMIT DELETE VARIANT
  const onDeleteData = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          variantId: variantDeleted
        },
        {
          onSuccess(data) {
            if (data) {
              toggleModalDelete()
              refetch()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete Variant'
                })
              )
            }
          }
        }
      )
    } catch {}
  }, [dispatch, mutationDelete, refetch, toggleModalDelete, variantDeleted])

  const renderTollbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        {ability?.can('MANAGE', router.pathname) && (
          <Button color='primary' onClick={toggleModalAdd} variant='contained'>
            Add Variant
          </Button>
        )}
      </Box>
    )
  }, [ability, router.pathname, toggleModalAdd, refetch])

  const RenderMain = useMemo(() => {
    if (isLoading) {
      return <CLoading />
    }

    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <CardHeader title='List Variant' />
          <MaterialReactTable
            columns={columns(
              toggleModalEditDetails,
              toggleModalDeleteVariant,
              pagination.pageIndex,
              pagination.pageSize
            )}
            data={data?.data ?? []}
            manualPagination
            enableSorting={false}
            enableColumnFilters={false}
            enableFullScreenToggle={false}
            enableDensityToggle={false}
            enableHiding={false}
            enableColumnActions={false}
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
          <ModalAdd
            openModal={openModalAdd}
            toggle={toggleModalAdd}
            inventoryLevelOptions={enumInventoryLevel.data?.data ?? []}
            refetch={refetch}
            dispatch={() => {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Add Variant'
                })
              )
            }}
          />
          <ModalEditVariant
            openModal={openModalEdit}
            toggle={toggleModalEdit}
            variantId={variantEdited}
            refetch={refetch}
            dispatch={() => {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Update Variant'
                })
              )
            }}
            inventoryLevelOptions={enumInventoryLevel.data?.data ?? []}
          />
          <ModalDelete openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onDeleteData} />
        </Card>
      </>
    )
  }, [
    isLoading,
    toggleModalEditDetails,
    toggleModalDeleteVariant,
    pagination,
    data?.data,
    data?.totalData,
    isError,
    renderTollbar,
    handleChangeSearch,
    handleChangePagination,
    globalFilter,
    isFetching,
    openModalAdd,
    toggleModalAdd,
    enumInventoryLevel.data?.data,
    refetch,
    openModalEdit,
    toggleModalEdit,
    variantEdited,
    openModalDelete,
    toggleModalDelete,
    onDeleteData,
    dispatch
  ])

  return RenderMain
}

export default MainPage
