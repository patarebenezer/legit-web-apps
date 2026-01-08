import React, { FC, useMemo, useState, useCallback, useEffect, useContext } from 'react'
import MaterialReactTable from 'material-react-table'
import { Box, Button, Card, CardHeader, Grid, IconButton, Tooltip, Typography, Breadcrumbs } from '@mui/material'
import { Refresh, NavigateNext } from '@mui/icons-material'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { IMenuTag, IPaginationState } from 'src/types'
import { useAddMenuTag, useDeleteMenuTag, useGetListMenuTag, useUpdateMenuTag } from 'src/hooks'
import { ModalDelete, ModalEditMenuTag, ModalAddMenuTag } from 'src/components'
import * as Utils from '@backoffice/utils'
import { columnsMenuTag } from './column'
import { useRouter } from 'next/router'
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
      Product
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Menu Tag
  </Typography>
]

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const dispatch = useAppDispatch()
  const mutationDelete = useDeleteMenuTag()
  const mutationAdd = useAddMenuTag()

  const [pagination, setPagination] = useState<IPaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<IPaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [searchFilter, setSearchFilter] = useState<string>('')
  const [fetchingSubmit, setFetchingSubmit] = useState<boolean>(false)
  const [fetchingEdit, setFetchingEdit] = useState<boolean>(false)
  const [menuTagSelected, setmenuTagSelected] = useState<IMenuTag>({
    id: '-',
    name: ''
  })

  const mutationUpdate = useUpdateMenuTag({ id: menuTagSelected.id })
  const dataTable = useGetListMenuTag({ pagination, searchFilter })
  const { data: dataListMenuTag, isError, isFetching, isLoading, refetch } = dataTable
  const [dataSelected, setDataSelected] = useState<any>()

  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const [openModalEdit, setOpenModalEdit] = useState<boolean>(false)

  const toggleModalAdd = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])

  const toggleModalEdit = useCallback(() => {
    setOpenModalEdit(!openModalEdit)
  }, [openModalEdit])
  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const [menuTagId, setMenuTagId] = useState<number>(0)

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

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const onDeleteData = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          id: menuTagId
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
                  msg: 'Success Delete Product'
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
  }, [dispatch, mutationDelete, refetch, toggleModalDelete, menuTagId])

  const toggleModalDeleteMenuTag = useCallback(
    (data: any) => {
      if (ability?.can('MANAGE', router.pathname)) {
        setMenuTagId(data.id)
        toggleModalDelete()
      }
    },
    [ability, router.pathname, toggleModalDelete]
  )

  useEffect(() => {
    setFetchingSubmit(mutationAdd?.isLoading)
  }, [mutationAdd, setFetchingSubmit])

  useEffect(() => {
    setFetchingEdit(mutationUpdate?.isLoading)
  }, [mutationUpdate, setFetchingEdit])

  const onSubmitFormData = useCallback(
    (val: any) => {
      try {
        mutationAdd.mutate(
          {
            name: val.name
          },
          {
            onSuccess(data: any) {
              if (data) {
                toggleModalAdd()
                refetch()
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add Menu Tag'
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
    },
    [dispatch, mutationAdd, refetch, toggleModalAdd]
  )

  const onSubmitUpdate = useCallback(
    (val: any) => {
      try {
        mutationUpdate.mutate(
          {
            name: val.name,
            id: val.id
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
                    msg: 'Success Update Menu Tag'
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

  const onClickMenuTagDetail = useCallback(
    (data: any) => {
      if (ability?.can('MANAGE', router.pathname)) {
        setmenuTagSelected(data)
        setDataSelected(data)
        toggleModalEdit()
      }
    },
    [ability, router.pathname, toggleModalEdit]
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
          <Button color='primary' onClick={toggleModalAdd} variant='contained'>
            Add Menu Tag
          </Button>
        )}
      </Box>
    )
  }, [ability, refetch, router.pathname, toggleModalAdd])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <CardHeader title='List Menu Tag' />
          <MaterialReactTable
            columns={columnsMenuTag(
              toggleModalDeleteMenuTag,
              onClickMenuTagDetail,
              pagination.pageIndex,
              pagination.pageSize
            )}
            data={dataListMenuTag?.data ?? []}
            manualPagination
            enableSorting={false}
            manualSorting
            onGlobalFilterChange={handleChangeSearch}
            renderTopToolbarCustomActions={renderToolbar}
            onPaginationChange={handleChangePagination}
            enableStickyHeader
            enableStickyFooter
            rowCount={dataListMenuTag?.total ?? 0}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableColumnFilters={false}
            enableHiding={false}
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
          <ModalAddMenuTag
            openModal={openModalAdd}
            toggle={toggleModalAdd}
            fetchingSubmit={fetchingSubmit}
            setFormData={(val: any) => onSubmitFormData(val)}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <ModalEditMenuTag
            openModal={openModalEdit}
            toggle={toggleModalEdit}
            data={dataSelected}
            fetchingEdit={fetchingEdit}
            setFormData={(val: any) => onSubmitUpdate(val)}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <ModalDelete openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onDeleteData} />
        </Grid>
      </>
    )
  }, [
    dataListMenuTag?.data,
    dataListMenuTag?.total,
    dataSelected,
    fetchingEdit,
    fetchingSubmit,
    handleChangePagination,
    handleChangeSearch,
    isError,
    isFetching,
    isLoading,
    onClickMenuTagDetail,
    onDeleteData,
    onSubmitFormData,
    onSubmitUpdate,
    openModalAdd,
    openModalDelete,
    openModalEdit,
    pagination,
    renderToolbar,
    toggleModalAdd,
    toggleModalDelete,
    toggleModalDeleteMenuTag,
    toggleModalEdit
  ])

  return RenderMain
}

export default MainPage
