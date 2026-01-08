import React, { FC, useCallback, useMemo, useState, useEffect, useContext } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { Refresh, NavigateNext } from '@mui/icons-material'
import { ModalAdd, ModalEdit, ModalDelete } from '../components'
import {
  useGetListGroup,
  useGetListTable,
  useAddBrand,
  useGetDetailBrand,
  useUpdateBrand,
  useDeleteBrand
} from '../hooks'
import {
  Box,
  Button,
  Card,
  CardHeader,
  Grid,
  IconButton,
  Tooltip,
  debounce,
  Typography,
  Breadcrumbs
} from '@mui/material'
import * as Utils from '@backoffice/utils'
import { IData, IListBrand, IProsUpdateBrand } from 'src/types'
import { toString } from 'lodash'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import Link from 'next/link'

type IFormValues = {
  group: string
  brandName: string
  brandLogo: string
  letterColor: string
  isActive: boolean
}

const breadcrumbs = [
  <Link key='1' passHref href='/' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' passHref href='/' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Brand & Outlet</Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Brand - POS Lite
  </Typography>
]

const MainPage: FC<{}> = () => {
  //QUERY
  const router = useRouter()
  const mutation = useAddBrand()
  const dispatch = useAppDispatch()
  const mutationUpdate = useUpdateBrand()
  const mutationDelete = useDeleteBrand()
  const ability = useContext(AbilityContext)
  const { data: listGroup } = useGetListGroup()

  const [brandSelected, setBrandSelected] = useState<number>(-99)
  const { data: dataDetailBrand } = useGetDetailBrand({
    brandId: brandSelected
  })

  //FETCH LIST BRAND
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
  const dataTable = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    group: listGroup?.data
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  //USE EFFECT
  const [fetchingSubmit, setFetchingSubmit] = useState<boolean>(false)
  const [fetchingEdit, setFetchingEdit] = useState<boolean>(false)

  useEffect(() => {
    setFetchingSubmit(mutation?.isLoading)
  }, [mutation, setFetchingSubmit])

  useEffect(() => {
    setFetchingEdit(mutationUpdate?.isLoading)
  }, [mutationUpdate, setFetchingEdit])

  //STATE
  const [linkImage, setLinkImage] = useState<string | null>(null)
  const [linkImageEdit, setLinkImageEdit] = useState<string | null>(null)
  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const [openModalEdit, setOpenModalEdit] = useState<boolean>(false)
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const [dataSelected, setDataSelected] = useState<IData>()

  //FUNCTIONS
  const toggleModalAdd = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])

  const toggleModalEdit = useCallback(() => {
    setOpenModalEdit(!openModalEdit)
  }, [openModalEdit])

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const toggleModalEditDetails = useCallback(
    (data: IListBrand) => {
      setDataSelected({
        brandId: data.brandId,
        externalId: '',
        brandGroup: data.brandGroup,
        brandName: data.brandName,
        brandLogo: data.brandLogo ?? '',
        letterColor: data.letterColor,
        inactiveDatetime: data.inactiveDatetime,
        isActive: data.isActive ?? true,
        createdAt: data.createdAt ?? '',
        updatedAt: data.updatedAt,
        isDeleted: false,
        deletedAt: ''
      })
      setBrandSelected(data.brandId)
      toggleModalEdit()
    },
    [toggleModalEdit]
  )

  const toggleModalDeleteBrand = useCallback(
    (data: IListBrand) => {
      setBrandSelected(data?.brandId)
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

  //event submit data
  const onSubmitFormData = useCallback(
    (val: IFormValues) => {
      try {
        mutation.mutate(
          {
            ...val,
            brandLogo: linkImage ?? '',
            isActive: toString(val.isActive) === 'true'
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
                    msg: 'Success Add Brand'
                  })
                )
              }
            },
            onError() {}
          }
        )
      } catch (error) {}
    },
    [mutation, linkImage, toggleModalAdd, refetch, dispatch]
  )

  //event update data
  const onSubmitUpdate = useCallback(
    (val: IProsUpdateBrand) => {
      try {
        mutationUpdate.mutate(
          {
            ...val,
            brandLogo: linkImageEdit ?? '',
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
                    msg: 'Success Update Brand'
                  })
                )
              }
            },
            onError() {}
          }
        )
      } catch (error) {}
    },
    [dispatch, mutationUpdate, toggleModalEdit, linkImageEdit, refetch]
  )

  const onDeleteData = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          brandId: brandSelected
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
                  msg: 'Success Delete Brand'
                })
              )
            }
          },
          onError() {}
        }
      )
    } catch (error) {}
  }, [dispatch, mutationDelete, toggleModalDelete, brandSelected, refetch])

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
            Add Brands
          </Button>
        )}
      </Box>
    )
  }, [ability, router, toggleModalAdd, refetch])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <CardHeader title='List Brand' />
          <MaterialReactTable
            columns={columns(
              toggleModalEditDetails,
              toggleModalDeleteBrand,
              pagination.pageIndex,
              pagination.pageSize,
              ability?.can('MANAGE', router.pathname)
            )}
            data={data?.data ?? []} //data is undefined on first render
            // enableRowNumbers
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
            rowCount={data?.totalData ?? 0}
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
            {openModalAdd && (
              <ModalAdd
                openModal={openModalAdd}
                toggle={toggleModalAdd}
                options={listGroup?.data ?? []}
                setLinkImage={setLinkImage}
                linkImage={linkImage}
                fetchingSubmit={fetchingSubmit}
                setFormData={(val: IFormValues) => onSubmitFormData(val)}
              />
            )}
          </Grid>
          <Grid item xs={12} md={6}>
            {openModalEdit && (
              <ModalEdit
                openModal={openModalEdit}
                toggle={toggleModalEdit}
                data={dataSelected ?? dataDetailBrand?.data}
                options={listGroup?.data ?? []}
                setLinkImage={setLinkImageEdit}
                fetchingEdit={fetchingEdit}
                linkImage={linkImageEdit}
                setFormData={(val: IProsUpdateBrand) => onSubmitUpdate(val)}
              />
            )}
          </Grid>
          <Grid item xs={12} md={6}>
            <ModalDelete openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onDeleteData} />
          </Grid>
        </Card>
      </>
    )
  }, [
    isLoading,
    fetchingSubmit,
    fetchingEdit,
    toggleModalEditDetails,
    data?.data,
    data?.totalData,
    ability,
    router,
    isError,
    renderToolbar,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    openModalAdd,
    toggleModalAdd,
    listGroup?.data,
    openModalEdit,
    toggleModalEdit,
    dataSelected,
    dataDetailBrand?.data,
    onSubmitFormData,
    onSubmitUpdate,
    setLinkImage,
    linkImage,
    setLinkImageEdit,
    linkImageEdit,
    handleChangeSearch,
    handleChangePagination,
    onDeleteData,
    openModalDelete,
    toggleModalDelete,
    toggleModalDeleteBrand
  ])

  return RenderMain
}

export default MainPage
