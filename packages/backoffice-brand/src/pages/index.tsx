import React, { FC, useCallback, useMemo, useState, useEffect, useContext } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { Refresh, FileUploadOutlined } from '@mui/icons-material'
import { ModalAdd, ModalEdit, ModalDelete } from '../components'
import {
  useGetListGroup,
  useGetListTable,
  useAddBrand,
  useGetDetailBrand,
  useUpdateBrand,
  useDeleteBrand,
  useExportFile
} from '../hooks'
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
  debounce
} from '@mui/material'
import * as Utils from '@backoffice/utils'
import { IListBrand, IProsUpdateBrand } from 'src/types'
import { toString } from 'lodash'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

type IFormValues = {
  group: string
  brandName: string
  brandLogo: string
  isActive: boolean
}

const MainPage: FC<{}> = () => {
  //QUERY
  const router = useRouter()
  const mutation = useAddBrand()
  const dispatch = useAppDispatch()
  const mutationUpdate = useUpdateBrand()
  const mutationDelete = useDeleteBrand()
  const mutationExport = useExportFile()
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
    sorting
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
  const [linkImage, setLinkImage] = useState<any>(null)
  const [linkImageEdit, setLinkImageEdit] = useState<any>(null)
  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const [openModalEdit, setOpenModalEdit] = useState<boolean>(false)
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const [dataSelected, setDataSelected] = useState<IListBrand>()
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)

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

  const toggleModalEditDetails = useCallback(
    (data: IListBrand) => {
      setDataSelected(data)
      setBrandSelected(data.brandId)
      toggleModalEdit()
    },
    [toggleModalEdit]
  )

  const toggleModalDeleteBrand = useCallback(
    (data: IListBrand) => {
      setBrandSelected(data.brandId)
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
            brandLogo: linkImage?.data?.data?.link ?? null,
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
            onError(err) {
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [dispatch, mutation, toggleModalAdd, linkImage, refetch]
  )

  //event update data
  const onSubmitUpdate = useCallback(
    (val: IProsUpdateBrand) => {
      try {
        mutationUpdate.mutate(
          {
            brandId: val.brandId,
            group: val.group,
            brandLogo: linkImageEdit?.data?.data?.link ? linkImageEdit?.data?.data?.link : linkImageEdit ?? null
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
            onError(err) {
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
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
          onError(err) {
            console.log('err>>response>>submit', err)
          }
        }
      )
    } catch (error) {
      console.log('err>>response>>submit', error)
    }
  }, [dispatch, mutationDelete, toggleModalDelete, brandSelected, refetch])

  const onExportFile = useCallback(
    (type: string) => {
      setAnchorEl(null)
      mutationExport.mutate(
        {
          type,
          limit: pagination.pageSize,
          orderBy: 'createdAt',
          pageIndex: pagination.pageIndex,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          sortBy: 'asc'
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `brand_list.${type === 'CSV' ? 'csv' : 'xlsx'}`
              const url = window.URL.createObjectURL(new Blob([response?.data]))
              const link = document.createElement('a')
              link.href = url
              link.setAttribute('download', fileName)
              document.body.appendChild(link)
              link.click()
            } else {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Error Export'
                })
              )
            }
          }
        }
      )
    },
    [mutationExport, pagination.pageSize, pagination.pageIndex, globalFilter, dispatch]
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
          <>
            <Button
              disabled={mutationExport.isLoading}
              color='secondary'
              startIcon={<FileUploadOutlined />}
              variant='outlined'
              onClick={handleDropdownOpen}
            >
              Export
            </Button>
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
          </>
        )}
        {ability?.can('MANAGE', router.pathname) && (
          <Button color='primary' onClick={toggleModalAdd} variant='contained'>
            Add Brands
          </Button>
        )}
      </Box>
    )
  }, [mutationExport.isLoading, anchorEl, ability, router, toggleModalAdd, refetch, handleDropdownClose, onExportFile])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <CardHeader title='List Brand' />
          <MaterialReactTable
            columns={columns(toggleModalEditDetails, toggleModalDeleteBrand, ability?.can('MANAGE', router.pathname))}
            data={data?.data ?? []} //data is undefined on first render
            enableRowNumbers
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
            <ModalAdd
              openModal={openModalAdd}
              toggle={toggleModalAdd}
              options={listGroup?.data ?? []}
              setLinkImage={setLinkImage}
              linkImage={linkImage}
              fetchingSubmit={fetchingSubmit}
              setFormData={(val: IFormValues) => onSubmitFormData(val)}
            />
          </Grid>
          <Grid item xs={12} md={6}>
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
