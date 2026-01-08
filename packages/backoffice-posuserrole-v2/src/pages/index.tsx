import React, { FC, useCallback, useMemo, useState, useEffect, useContext } from 'react'
import { Box, Button, Card, IconButton, Grid, Tooltip, CardHeader } from '@mui/material'
import MaterialReactTable from 'material-react-table'
import { columnsPosUserRole } from './columns'
import { Refresh } from '@mui/icons-material'
import { useRouter } from 'next/router'
import ModalDelete from 'src/components/ModalDelete'
import { IPaginationState } from 'src/types'
import { useGetListRole, useDeleteListRole } from 'src/hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const dispatch = useAppDispatch()

  const [searchFilter, setSearchFilter] = useState<string>('')
  const [pagination, setPagination] = useState<IPaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<IPaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const getListUserRole = useGetListRole({ pagination, searchFilter })
  const { data: dataListUserRole, isLoading, isError, isFetching, refetch } = getListUserRole

  const mutationDelete = useDeleteListRole()
  const [userRoleId, setUserRoleId] = useState<string>()

  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const toggleModalDeleteUserRole = useCallback(
    (data: any) => {
      if (ability?.can('MANAGE', router.pathname)) {
        setUserRoleId(data.id)
        toggleModalDelete()
      }
    },
    [ability, router.pathname, toggleModalDelete]
  )

  const [dataTable, setdataTable] = useState()

  useEffect(() => {
    dataListUserRole?.data && setdataTable(dataListUserRole.data)
  }, [dataListUserRole?.data])

  const onClickPosUserRole = useCallback(
    (row: any) => {
      ability?.can('MANAGE', router.pathname) && router.push(`/pos-user-role-v2/detail/${row.id}`)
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
      setSearchFilter(value)
    },
    [cachePagination]
  )

  const onDeleteData = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          id: userRoleId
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
                  msg: 'Success Delete POS User Role'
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
  }, [dispatch, mutationDelete, refetch, toggleModalDelete, userRoleId])

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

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
              router.push(`/pos-user-role-v2/add`)
            }}
            variant='contained'
          >
            Add POS User Role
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
          <CardHeader title='List Pos User Role' />
          <MaterialReactTable
            columns={
              columnsPosUserRole(
                onClickPosUserRole,
                toggleModalDeleteUserRole,
                pagination.pageIndex,
                pagination.pageSize
              ) ?? []
            }
            data={dataTable ?? []}
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
            enableSorting={false}
            onGlobalFilterChange={handleChangeSearch}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableColumnFilters={false}
            enableHiding={false}
            renderTopToolbarCustomActions={renderToolbar}
            rowCount={dataListUserRole?.total ?? 0}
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

        <Grid item xs={12} md={6}>
          <ModalDelete openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onDeleteData} />
        </Grid>
      </>
    )
  }, [
    dataListUserRole?.total,
    dataTable,
    handleChangePagination,
    handleChangeSearch,
    isError,
    isFetching,
    isLoading,
    onClickPosUserRole,
    onDeleteData,
    openModalDelete,
    pagination,
    renderToolbar,
    toggleModalDelete,
    toggleModalDeleteUserRole
  ])

  return RenderMain
}

export default MainPage
