import React, { FC, useCallback, useMemo, useState, useEffect, useContext } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { ModalAdd, ModalEdit, ModalDelete } from '../components'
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
import { Refresh, FileUploadOutlined } from '@mui/icons-material'
import { useRouter } from 'next/router'
import {
  useGetListTable,
  useAddCategory,
  useGetDetailCategory,
  useUpdateCategory,
  useGetListGroupCategory,
  useDeleteCategory,
  useExportFile
} from '../hooks'
import { toString } from 'lodash'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { IListCategory, IPropsUpdateCategory } from 'src/types'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

type IFormValues = {
  categoryGeneral: string
  groupCategory: string
  isActive: boolean
}

const MainPage: FC<{}> = () => {
  //QUERY
  const router = useRouter()
  const mutation = useAddCategory()
  const mutationUpdate = useUpdateCategory()
  const mutationDelete = useDeleteCategory()
  const mutationExport = useExportFile()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const { data: dataListGroupCategory, refetch: refetchGroup } = useGetListGroupCategory()

  const [categorySelected, setCategorySelected] = useState<number>(-99)
  const { data: dataDetailCategory } = useGetDetailCategory({
    categoryId: categorySelected
  })

  //FETCH LIST CATEGORY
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

  const { data, isError, isFetching, isLoading, refetch } = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })

  //USE EFFECT
  const [fetchingEdit, setFetchingEdit] = useState<boolean>(false)
  const [fetchingSubmit, setFetchingSubmit] = useState<boolean>(false)

  useEffect(() => {
    setFetchingSubmit(mutation?.isLoading)
  }, [mutation, setFetchingSubmit])

  useEffect(() => {
    setFetchingEdit(mutationUpdate?.isLoading)
  }, [mutationUpdate, setFetchingEdit])

  //STATE
  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const [openModalEdit, setOpenModalEdit] = useState<boolean>(false)
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const [dataSelected, setDataSelected] = useState<IListCategory>()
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
    (data: IListCategory) => {
      setDataSelected(data)
      setCategorySelected(data.categoryId)
      toggleModalEdit()
    },
    [toggleModalEdit]
  )

  const toggleModalDeleteCategory = useCallback(
    (data: IListCategory) => {
      setCategorySelected(data.categoryId)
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
            categoryGeneral: val.categoryGeneral,
            groupCategory: val.groupCategory,
            isActive: toString(val.isActive) === 'true'
          },
          {
            onSuccess(data) {
              if (data) {
                toggleModalAdd()
                refetch()
                refetchGroup()
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add Category'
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
    [dispatch, mutation, toggleModalAdd, refetch, refetchGroup]
  )

  //event update data
  const onSubmitUpdate = useCallback(
    (val: IPropsUpdateCategory) => {
      try {
        mutationUpdate.mutate(
          {
            categoryId: categorySelected,
            categoryGeneral: val.categoryGeneral,
            groupCategory: val.groupCategory,
            isActive: toString(val.isActive) === 'true'
          },
          {
            onSuccess(data) {
              if (data) {
                toggleModalEdit()
                refetch()
                refetchGroup()
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Update Category'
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
    [dispatch, mutationUpdate, toggleModalEdit, categorySelected, refetch, refetchGroup]
  )

  const onDeleteData = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          categoryId: categorySelected
        },
        {
          onSuccess(data) {
            if (data) {
              toggleModalDelete()
              refetch()
              refetchGroup()
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete Category'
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
  }, [dispatch, mutationDelete, toggleModalDelete, categorySelected, refetch, refetchGroup])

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
          sortBy: 'desc'
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `category_list.${type === 'CSV' ? 'csv' : 'xlsx'}`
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

  const renderTollbar = useCallback(() => {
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
            Add Category
          </Button>
        )}
      </Box>
    )
  }, [mutationExport.isLoading, ability, router, anchorEl, toggleModalAdd, refetch, handleDropdownClose, onExportFile])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <CardHeader title='List Category' />
          <MaterialReactTable
            columns={columns(
              toggleModalEditDetails,
              toggleModalDeleteCategory,
              ability?.can('MANAGE', router.pathname)
            )}
            data={data?.data ?? []} //data is undefined on first render
            enableRowNumbers
            rowNumberMode='static'
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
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
              fetchingSubmit={fetchingSubmit}
              setFormData={(val: IFormValues) => onSubmitFormData(val)}
              options={dataListGroupCategory?.data}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <ModalEdit
              openModal={openModalEdit}
              toggle={toggleModalEdit}
              fetchingEdit={fetchingEdit}
              data={dataSelected ?? dataDetailCategory?.data}
              setFormData={(val: IPropsUpdateCategory) => onSubmitUpdate(val)}
              options={dataListGroupCategory?.data}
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
    toggleModalEditDetails,
    fetchingSubmit,
    fetchingEdit,
    ability,
    router,
    data?.data,
    data?.totalData,
    isError,
    renderTollbar,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    openModalAdd,
    toggleModalAdd,
    openModalEdit,
    toggleModalEdit,
    dataSelected,
    dataDetailCategory?.data,
    onSubmitFormData,
    onSubmitUpdate,
    dataListGroupCategory,
    handleChangeSearch,
    handleChangePagination,
    openModalDelete,
    toggleModalDelete,
    toggleModalDeleteCategory,
    onDeleteData
  ])

  return RenderMain
}

export default MainPage
