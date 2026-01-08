import React, { FC, useCallback, useContext, useMemo, useState } from 'react'
import MaterialReactTable from 'material-react-table'
import type { PaginationState } from '@tanstack/react-table'
import columns from './column'
import { useGetListPrinterKitchenDisplay, useDelete } from '../hooks'
import { IPropListPrinterKitchenDisplay } from 'src/types'
import { useRouter } from 'next/router'
import { Box, Button, IconButton, Tooltip, Card, CardHeader, Grid, Typography, Breadcrumbs } from '@mui/material'
import { Refresh, NavigateNext } from '@mui/icons-material'
import { ModalDelete } from '../components'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import Link from 'next/link'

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
    Printer & Kitchen Display
  </Typography>
]

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const dispatch = useAppDispatch()
  const mutationDelete = useDelete()

  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [selectedId, setSelectedId] = useState<string>('')
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const onClickDelete = useCallback(
    (data: IPropListPrinterKitchenDisplay) => {
      if (ability?.can('MANAGE', router.pathname)) {
        if (data.deviceDetailId) {
          setSelectedId(data.deviceDetailId)
        }
        toggleModalDelete()
      }
    },
    [ability, router.pathname, toggleModalDelete]
  )

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const dataTable = useGetListPrinterKitchenDisplay({
    globalFilter,
    pagination
  })

  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const onClickDetail = useCallback(
    (row: IPropListPrinterKitchenDisplay) => {
      ability?.can('MANAGE', router.pathname) && router.push(`/printer-kitchen-display-v2/${row.deviceDetailId}`)
    },
    [ability, router]
  )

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

  const onRestoreData = useCallback(() => {
    try {
      mutationDelete.mutate(selectedId, {
        onSuccess(data: any) {
          if (data) {
            toggleModalDelete()
            refetch()
            //set notif success and middleware listen this event
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Delete Printer & Kitchen Display'
              })
            )
          }
        },
        onError(err: any) {
          console.log('err>>response>>submit', err)
        }
      })
    } catch (error) {
      console.log('err>>response>>submit', error)
    }
  }, [dispatch, mutationDelete, refetch, selectedId, toggleModalDelete])

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        {ability?.can('MANAGE', router.pathname) && (
          <Button
            color='primary'
            onClick={() => {
              router.push(`/printer-kitchen-display-v2/add`)
            }}
            variant='contained'
          >
            Add Printer & Kitchen Display
          </Button>
        )}
      </Box>
    )
  }, [ability, refetch, router])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <CardHeader title='List Printer & Kitchen Display' />
          <MaterialReactTable
            columns={columns(onClickDetail, onClickDelete, pagination.pageIndex, pagination.pageSize)}
            data={data?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
            enableSorting={false}
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableColumnFilters={false}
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
            renderTopToolbarCustomActions={renderToolbar}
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
            <ModalDelete openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onRestoreData} />
          </Grid>
        </Card>
      </>
    )
  }, [
    onClickDetail,
    onClickDelete,
    pagination,
    data?.data,
    data?.totalData,
    isError,
    renderToolbar,
    handleChangeSearch,
    handleChangePagination,
    globalFilter,
    isLoading,
    isFetching,
    openModalDelete,
    toggleModalDelete,
    onRestoreData
  ])

  return RenderMain
}

export default MainPage
