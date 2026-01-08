import React, { FC, useCallback, useMemo, useState, useEffect, useContext } from 'react'
import { Box, Button, Card, IconButton, Grid, Tooltip, Link, TextField, Fade, Alert, Typography } from '@mui/material'
import MaterialReactTable from 'material-react-table'
import { columnsPosUserRole } from './columns'
import { Close, FileUploadOutlined, Refresh } from '@mui/icons-material'
import { useRouter } from 'next/router'
import ModalDelete from 'src/components/ModalDelete'
import { IPaginationState } from 'src/types'
import { useGetListUser, useDeleteListRole, useGetListOutlet } from 'src/hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import ModalOutletCount from 'src/components/ModalOutletCount'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import ModalUpload from 'src/components/ModalUpload'

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const dispatch = useAppDispatch()

  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [pagination, setPagination] = useState<IPaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const getListUserUser = useGetListUser({ pagination, searchFilter: globalFilter })
  const { data: dataListUser, isLoading, isError, isFetching, refetch } = getListUserUser

  const getListOutlet = useGetListOutlet()
  const { data: tempGetListOutlet } = getListOutlet
  const dataListOutlet = tempGetListOutlet?.data

  const mutationDelete = useDeleteListRole()
  const [userId, setUserId] = useState<string>()

  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const toggleModalDeleteUserRole = useCallback(
    (data: any) => {
      if (ability?.can('MANAGE', router.pathname)) {
        setUserId(data.id)
        toggleModalDelete()
      }
    },
    [ability, router.pathname, toggleModalDelete]
  )

  const [openModalOutletCount, setOpenModalOutletCount] = useState<boolean>(false)
  const toggleModalOutletCount = useCallback(() => {
    setOpenModalOutletCount(!openModalOutletCount)
  }, [openModalOutletCount])

  const [dataTable, setdataTable] = useState<any>()
  const [dataOutletSelected, setDataOutletSelected] = useState<any[]>([])

  const [errorMessages, setErrorMessages] = useState<string[]>([])
  const [openAlert, setOpenAlert] = useState<boolean>(false)
  const [openModalUpload, setOpenModalUpload] = useState<boolean>(false)
  const toggleModalUpload = useCallback(() => {
    setOpenModalUpload(!openModalUpload)
  }, [openModalUpload])

  useEffect(() => {
    dataListUser && setdataTable(dataListUser)
  }, [dataListUser])

  const onClickPosUser = useCallback(
    (row: any) => {
      ability?.can('MANAGE', router.pathname) && router.push(`/pos-user-v2/detail/${row.id}`)
    },
    [ability, router]
  )

  const onDeleteData = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          id: userId
        },
        {
          onSuccess(data: any) {
            if (data) {
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete Pos User'
                })
              )
              refetch()
              toggleModalDelete()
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
  }, [dispatch, mutationDelete, refetch, toggleModalDelete, userId])

  const filterOptionOutlet = useCallback(
    (data: any) => {
      if (data) {
        return dataListOutlet.filter((val: any) => data?.some((item: number) => item === val?.outletId))
      } else {
        return dataListOutlet
      }
    },
    [dataListOutlet]
  )

  const onClickOutlet = useCallback(
    (data: any) => {
      if (data) {
        setDataOutletSelected(filterOptionOutlet(data.outlets))
      }
      toggleModalOutletCount()
    },
    [filterOptionOutlet, toggleModalOutletCount]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const clickShowOutlet = useCallback(
    (row: { original: any }) => {
      if (row.original?.outlets?.length > 1) {
        return (
          <Link sx={{ cursor: 'pointer' }} onClick={() => onClickOutlet(row.original)}>
            Multiple Outlet
          </Link>
        )
      }
      return row.original?.outlets ? (
        <span>{filterOptionOutlet(row.original?.outlets)[0]?.outletName}</span>
      ) : (
        <span>-</span>
      )
    },
    [filterOptionOutlet, onClickOutlet]
  )

  const renderCustomHeader = useCallback(() => {
    return (
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 4, p: 5, flexWrap: 'wrap' }}>
          <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            <Tooltip arrow title='Refresh Data'>
              <IconButton onClick={() => refetch()}>
                <Refresh />
              </IconButton>
            </Tooltip>
            <Button color='secondary' startIcon={<FileUploadOutlined />} variant='outlined' onClick={toggleModalUpload}>
              Upload
            </Button>
          </Box>
          <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            <TextField
              id='search'
              size='small'
              value={globalFilter}
              onChange={e => setGlobalFilter(e.target.value)}
              placeholder='Search'
            />
            {ability?.can('MANAGE', router.pathname) && (
              <Button
                color='primary'
                onClick={() => {
                  router.push(`/pos-user-v2/add`)
                }}
                variant='contained'
              >
                Add POS User
              </Button>
            )}
          </Box>
        </Box>
        {openAlert && errorMessages.length > 0 && (
          <Box>
            <Fade in={openAlert} {...(openAlert ? { timeout: 500 } : {})}>
              <Alert
                severity='error'
                action={
                  <IconButton size='small' color='inherit' aria-label='close' onClick={() => setOpenAlert(false)}>
                    <Close />
                  </IconButton>
                }
              >
                {errorMessages.map(e => (
                  <Typography key={e} color='inherit'>
                    {e}
                  </Typography>
                ))}
              </Alert>
            </Fade>
          </Box>
        )}
      </Box>
    )
  }, [toggleModalUpload, globalFilter, ability, router, openAlert, errorMessages, refetch])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          {renderCustomHeader()}
          <MaterialReactTable
            columns={
              columnsPosUserRole(
                onClickPosUser,
                toggleModalDeleteUserRole,
                clickShowOutlet,
                pagination.pageIndex,
                pagination.pageSize
              ) ?? []
            }
            data={dataTable?.data ?? []}
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
            enableTopToolbar={false}
            enableColumnActions={false}
            rowCount={dataTable?.total ?? 0}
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
              globalFilter,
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

        <Grid item xs={12} md={6}>
          <ModalOutletCount
            openModal={openModalOutletCount}
            toggle={toggleModalOutletCount}
            data={dataOutletSelected || []}
          />
        </Grid>
        <ModalUpload
          isOpen={openModalUpload}
          onClose={toggleModalUpload}
          setErrorMsgs={value => {
            setErrorMessages(value)
            setOpenAlert(true)
          }}
          refetch={() => refetch()}
        />
      </>
    )
  }, [
    renderCustomHeader,
    onClickPosUser,
    toggleModalDeleteUserRole,
    clickShowOutlet,
    pagination,
    dataTable?.data,
    dataTable?.total,
    handleChangePagination,
    isError,
    globalFilter,
    isLoading,
    isFetching,
    openModalDelete,
    toggleModalDelete,
    onDeleteData,
    openModalOutletCount,
    toggleModalOutletCount,
    dataOutletSelected,
    openModalUpload,
    toggleModalUpload,
    refetch
  ])

  return RenderMain
}

export default MainPage
