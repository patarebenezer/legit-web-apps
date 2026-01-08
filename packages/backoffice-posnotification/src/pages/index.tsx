import React, { FC, useCallback, useContext, useMemo, useState } from 'react'
import { Box, Button, Card, CardHeader, IconButton, Tooltip, Grid } from '@mui/material'
import MaterialReactTable from 'material-react-table'
import { columnsPosNotification } from './columns'
import { Refresh } from '@mui/icons-material'
import { useRouter } from 'next/router'
import ModalDelete from 'src/components/ModalDelete'
import ModalOutletCount from 'src/components/ModalOutletCount'
import { RowListPosNotification, IPagination } from 'src/types'
import { useDeletePosNotification, useGetListPosNotification } from 'src/hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const mutationDelete = useDeletePosNotification()
  const dispatch = useAppDispatch()
  const [searchFilter, setSearchFilter] = useState<string>('')
  const [pagination, setPagination] = useState<IPagination>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<IPagination>({
    pageIndex: 0,
    pageSize: 10
  })
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])
  const dataTable = useGetListPosNotification({ pagination, searchFilter })
  const { data, isError, isFetching, isLoading, refetch } = dataTable
  const [posNotificationId, setPosNotificationId] = useState<string>('')
  const [openModalOutletCount, setOpenModalOutletCount] = useState<boolean>(false)
  const toggleModalOutletCount = useCallback(() => {
    setOpenModalOutletCount(!openModalOutletCount)
  }, [openModalOutletCount])

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const onClickView = useCallback(
    (row: RowListPosNotification) => {
      ability?.can('MANAGE', router.pathname) && router.push(`/pos-notification/detail/${row.id}`)
    },
    [ability, router]
  )

  const onClickOutletCount = useCallback(
    (data: RowListPosNotification) => {
      if (data?.id !== '') {
        setPosNotificationId(data?.id)
        toggleModalOutletCount()
      }
    },
    [toggleModalOutletCount]
  )

  const onClickDeleteRow = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          id: posNotificationId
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
                  msg: 'Success Delete Pos Notification'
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
  }, [dispatch, mutationDelete, posNotificationId, refetch, toggleModalDelete])

  const toggleModalDeleteRow = useCallback(
    (data: RowListPosNotification) => {
      if (ability?.can('MANAGE', router.pathname)) {
        setPosNotificationId(data.id)
        toggleModalDelete()
      }
    },
    [ability, router.pathname, toggleModalDelete]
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
      setSearchFilter(value)
    },
    [cachePagination]
  )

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
              router.push(`/pos-notification/add`)
            }}
            variant='contained'
          >
            Add Content
          </Button>
        )}
      </Box>
    )
  }, [ability, refetch, router])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <CardHeader title='List Notification' />
          <MaterialReactTable
            columns={columnsPosNotification(
              onClickView,
              toggleModalDeleteRow,
              onClickOutletCount,
              pagination.pageIndex,
              pagination.pageSize
            )}
            data={data?.data ?? []}
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
            enableSorting={false}
            onGlobalFilterChange={handleChangeSearch}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableColumnFilters={false}
            enableHiding={false}
            renderTopToolbarCustomActions={renderToolbar}
            rowCount={data?.totalData ?? 0}
            onPaginationChange={handleChangePagination}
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
            state={{
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </Card>

        <ModalDelete openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onClickDeleteRow} />
        <Grid item xs={12} md={12}>
          <ModalOutletCount openModal={openModalOutletCount} toggle={toggleModalOutletCount} id={posNotificationId} />
        </Grid>
      </>
    )
  }, [
    onClickView,
    toggleModalDeleteRow,
    onClickOutletCount,
    pagination,
    data?.data,
    data?.totalData,
    handleChangeSearch,
    renderToolbar,
    handleChangePagination,
    isError,
    isLoading,
    isFetching,
    openModalDelete,
    toggleModalDelete,
    onClickDeleteRow,
    openModalOutletCount,
    toggleModalOutletCount,
    posNotificationId
  ])

  return RenderMain
}

export default MainPage
