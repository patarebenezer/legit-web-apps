import React, { FC, useCallback, useMemo, useState, useContext } from 'react'
import { useRouter } from 'next/router'
//mui
import columns from './column'
import { Refresh } from '@mui/icons-material'
import MaterialReactTable from 'material-react-table'
import { Box, Button, Card, IconButton, Tooltip, debounce } from '@mui/material'
//types
import { IListEvent } from 'src/types'
import type { PaginationState, ColumnFiltersState } from '@tanstack/react-table'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
//hook
import { useDeleteEvent, useGetListTableEvent } from 'src/hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
//components
import { ModalDeleteEvent } from 'src/components'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

const MainPage: FC<{}> = () => {
  //query
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutationDelete = useDeleteEvent()
  const ability = useContext(AbilityContext)

  //state
  const [eventSelected, setEventSelected] = useState<string>()
  const [isModalDeleteOpen, setIsModalDeleteOpen] = useState<boolean>(false)
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const searchColumn = useCallback((value: any, value2: any) => {
    let newValue = value?.find((e: any) => e?.id === value2)
    return newValue?.value
  }, [])

  //query get list table
  const { data, isError, isFetching, isLoading, refetch } = useGetListTableEvent({
    globalFilter,
    pagination,
    ...(columnFilters?.find((e: any) => e?.id === 'id') !== undefined ? { id: searchColumn(columnFilters, 'id') } : {}),
    ...(columnFilters?.find((e: any) => e?.id === 'name') !== undefined
      ? { name: searchColumn(columnFilters, 'name') }
      : {}),
    ...(columnFilters?.find((e: any) => e?.id === 'createdAt') !== undefined
      ? { createdAt: searchColumn(columnFilters, 'createdAt') }
      : {}),
    ...(columnFilters?.find((e: any) => e?.id === 'status') !== undefined
      ? { status: searchColumn(columnFilters, 'status') }
      : {})
  })

  //function column actions
  const onClickEventDetail = useCallback(
    (row: IListEvent) => {
      router.push(`/ticket/detail/${row.id}/${row.status}`)
    },
    [router]
  )

  const onClickEventCheckIn = useCallback(
    (row: IListEvent) => {
      router.push(`/ticket/check-in/${row.id}`)
    },
    [router]
  )

  const toggleModalDelete = useCallback(() => {
    setIsModalDeleteOpen(!isModalDeleteOpen)
  }, [isModalDeleteOpen])

  const onClickOpenModalDelete = useCallback(
    (data: IListEvent) => {
      setEventSelected(data?.id)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )

  const handleDeleteData = useCallback(() => {
    toggleModalDelete()
    try {
      mutationDelete.mutate(
        {
          eventId: eventSelected
        },
        {
          onSuccess(data: any) {
            if (data) {
              refetch()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Event Successfully Deleted'
                })
              )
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
  }, [dispatch, mutationDelete, refetch, eventSelected, toggleModalDelete])

  //function pagination
  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])
  const handleChangeSearch = useCallback(
    (value: string) => {
      debouncedResults(() => {
        if (!value) {
          setPagination(cachePagination)
        } else {
          setPagination({
            pageIndex: 0,
            pageSize: cachePagination.pageSize
          })
        }
        setGlobalFilter(value)
      })
    },
    [cachePagination, debouncedResults]
  )

  const handleChangeColumnFilter = useCallback(
    (value: any) => {
      debouncedResults(() => {
        setColumnFilters(value)
      })
    },
    [debouncedResults]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  //top toolbar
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
              router.push(`/ticket/add`)
            }}
            variant='contained'
          >
            Add New
          </Button>
        )}
      </Box>
    )
  }, [refetch, router, ability])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs separator='›' aria-label='breadcrumb'>
          <Link underline='hover' color='inherit' href='/en'>
            Home
          </Link>
          <Link underline='hover' color='inherit' href='/en/ticket'>
            Event
          </Link>
        </Breadcrumbs>
        <Card sx={{ mt: 5 }}>
          <MaterialReactTable
            columns={columns(
              onClickEventDetail,
              onClickOpenModalDelete,
              ability?.can('MANAGE', router.pathname),
              onClickEventCheckIn
            )}
            data={data?.data || []} //data is undefined on first render
            enableRowNumbers
            rowNumberMode='static'
            initialState={{
              showColumnFilters: false,
              density: 'compact',
              columnVisibility: { action: ability?.can('MANAGE', router.pathname) }
            }}
            manualPagination
            manualFiltering
            enableStickyHeader
            manualSorting
            enableSorting={false}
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
            onColumnFiltersChange={handleChangeColumnFilter}
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.total ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
          <ModalDeleteEvent
            isModalDeleteOpen={isModalDeleteOpen}
            toggleModalDelete={toggleModalDelete}
            handleDeleteData={handleDeleteData}
          />
        </Card>
      </>
    )
  }, [
    onClickEventDetail,
    onClickOpenModalDelete,
    ability,
    router.pathname,
    onClickEventCheckIn,
    data?.data,
    data?.total,
    isError,
    renderToolbar,
    columnFilters,
    handleChangeColumnFilter,
    handleChangeSearch,
    handleChangePagination,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    isModalDeleteOpen,
    toggleModalDelete,
    handleDeleteData
  ])

  return RenderMain
}

export default MainPage
