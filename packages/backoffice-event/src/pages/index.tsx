import React, { FC, useCallback, useMemo, useState, useContext } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { NavigateNext, Refresh } from '@mui/icons-material'
import { ModalDelete, columnsEvent } from '../components'
import { useGetListEvent, useDeleteEvent } from '../hooks'
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardHeader,
  Grid,
  IconButton,
  Tooltip,
  Typography,
  debounce
} from '@mui/material'
import * as Utils from '@backoffice/utils'
import { IListEvent } from 'src/types'
import { useRouter } from 'next/router'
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
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Brand & Outlet
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Event Area
  </Typography>
]

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutationDelete = useDeleteEvent()
  const ability = useContext(AbilityContext)

  const [eventSelected, setEventSelected] = useState<string>()

  //STATE
  const [sorting, setSorting] = useState<SortingState>([])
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

  //QUERY
  const {
    data: listEvent,
    isError,
    isFetching,
    isLoading,
    refetch
  } = useGetListEvent({
    columnFilters,
    globalFilter,
    pagination
  })

  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)

  //FUNCTIONS
  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const handleEditEvent = useCallback(
    (row: IListEvent) => {
      ability?.can('MANAGE', router.pathname) && router.push(`/event/detail/${row.id}`)
    },
    [ability, router]
  )

  const toggleModalDeleteEvent = useCallback(
    (listEvent: IListEvent) => {
      setEventSelected(listEvent.id)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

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

  const onDeleteData = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          id: eventSelected || ''
        },
        {
          onSuccess(listEvent) {
            if (listEvent) {
              toggleModalDelete()
              refetch()
              //set notification success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete Event'
                })
              )
            }
          },
          onError(_err) {}
        }
      )
    } catch (error) {}
  }, [mutationDelete, eventSelected, toggleModalDelete, refetch, dispatch])

  //Render Component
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
              router.push(`/event/add`)
            }}
            variant='contained'
          >
            Add Event Area
          </Button>
        )}
      </Box>
    )
  }, [ability, router, refetch])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Grid marginTop={10}>
          <Card>
            <CardHeader title='List Event Area' />
            <MaterialReactTable
              columns={columnsEvent(
                handleEditEvent,
                toggleModalDeleteEvent,
                pagination.pageIndex,
                pagination.pageSize,
                ability?.can('MANAGE', router.pathname)
              )}
              data={listEvent?.data?.data ?? []}
              rowNumberMode='static'
              initialState={{ showColumnFilters: false, density: 'compact' }}
              manualPagination
              enableStickyHeader
              manualSorting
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
              onSortingChange={setSorting}
              positionToolbarAlertBanner='bottom'
              rowCount={listEvent?.data?.totalData ?? 0}
              state={{
                globalFilter,
                isLoading,
                pagination,
                showAlertBanner: isError,
                showProgressBars: isFetching,
                sorting
              }}
              muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
            />
            <Grid item xs={12} md={6}>
              <ModalDelete openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onDeleteData} />
            </Grid>
          </Card>
        </Grid>
      </>
    )
  }, [
    handleEditEvent,
    toggleModalDeleteEvent,
    pagination,
    ability,
    router.pathname,
    listEvent?.data?.data,
    listEvent?.data?.totalData,
    isError,
    renderToolbar,
    handleChangeSearch,
    handleChangePagination,
    globalFilter,
    isLoading,
    isFetching,
    sorting,
    openModalDelete,
    toggleModalDelete,
    onDeleteData
  ])

  return RenderMain
}

export default MainPage
