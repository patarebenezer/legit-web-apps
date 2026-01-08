import React, { FC, useCallback, useMemo, useState, useEffect, useContext } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { useRouter } from 'next/router'
import { ModalAdd, ModalAddCategory, ModalDelete } from '../components'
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
  LinearProgress,
  debounce
} from '@mui/material'
import {
  useGetListCategoryVariant,
  useGetListTable,
  useAddVariant,
  useAddCategory,
  useGetDetailVariant,
  useUpdateVariant,
  useDeleteVariant,
  useExportFile
} from '../hooks'
import { Refresh, FileUploadOutlined } from '@mui/icons-material'
import { toString } from 'lodash'
import * as Utils from '@backoffice/utils'
import { IListVariant, IPropsUpdateVariant } from 'src/types'
import ModalEditVariant from 'src/components/ModalEditVariant'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

type IFormValues = {
  variantName: string
  price: number | null
  isActive: boolean
  variantCatId: string
}

type IFormValuesCategory = {
  variantCatName: string
  isActive: boolean
}

const MainPage: FC<{}> = () => {
  //QUERY
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutation = useAddVariant()
  const mutationCategory = useAddCategory()
  const mutationDelete = useDeleteVariant()
  const mutationExport = useExportFile()
  const ability = useContext(AbilityContext)
  const { data: listCategoryVariant, refetch: refetchCategory } = useGetListCategoryVariant()

  const [variantSelected, setVariantSelected] = useState<number>(-99)
  const mutationUpdate = useUpdateVariant({ variantId: variantSelected })
  const { data: dataDetailVariant } = useGetDetailVariant({
    variantId: variantSelected
  })

  //USE EFFECT
  const [fetchingSubmit, setFetchingSubmit] = useState<boolean>(false)
  const [fetchingEdit, setFetchingEdit] = useState<boolean>(false)

  useEffect(() => {
    setFetchingSubmit(mutation?.isLoading)
  }, [mutation, setFetchingSubmit])

  useEffect(() => {
    setFetchingEdit(mutationUpdate?.isLoading)
  }, [mutationUpdate, setFetchingEdit])

  //FETCH LIST VARIANT
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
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

  //STATE
  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const [openModalAddCategory, setOpenModalAddCategory] = useState<boolean>(false)
  const [openModalEdit, setOpenModalEdit] = useState<boolean>(false)
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const [variantNames, setVariantName] = useState<string>('')
  const [dataSelected, setDataSelected] = useState<IListVariant>()
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)

  const toggleModalAdd = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])

  const toggleModalAddCategory = useCallback(() => {
    setOpenModalAddCategory(!openModalAddCategory)
  }, [openModalAddCategory])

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

  const toggleModalEditDetails = useCallback(
    (data: IListVariant) => {
      setDataSelected(data)
      setVariantSelected(data.variantId)
      toggleModalEdit()
    },
    [toggleModalEdit]
  )

  const toggleModalDeleteVariant = useCallback(
    (data: IListVariant) => {
      setVariantSelected(data.variantId)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )

  //event submit data

  const onSubmitFormData = useCallback(
    (val: IFormValues) => {
      const varcat = listCategoryVariant?.data?.data?.find((x: any) => x?.name === val.variantCatId)
      try {
        mutation.mutate(
          {
            variantName: variantNames,
            isActive: toString(val.isActive) === 'true',
            price: Number(val.price),
            variantCatId: varcat.id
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
                    msg: 'Success Add Variant'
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
    [listCategoryVariant?.data?.data, mutation, variantNames, toggleModalAdd, refetch, dispatch]
  )

  const onSubmitFormDataCategory = useCallback(
    (val: IFormValuesCategory, fromModalCategory: boolean) => {
      try {
        mutationCategory.mutate(
          {
            ...val,
            isActive: toString(val.isActive) === 'true'
          },
          {
            onSuccess(data) {
              if (data) {
                refetchCategory()

                if (fromModalCategory) {
                  toggleModalAddCategory()
                }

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
    [dispatch, mutationCategory, refetchCategory, toggleModalAddCategory]
  )

  // //event update data
  const onSubmitUpdate = useCallback(
    (val: IPropsUpdateVariant) => {
      const varcat = listCategoryVariant?.data?.data?.find((x: any) => x?.id === val.variantCatId)

      try {
        mutationUpdate.mutate(
          {
            ...val,
            isActive: toString(val.isActive) === 'true',
            price: Number(val.price),
            variantCatId: varcat.id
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
                    msg: 'Success Update Variant'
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
    [dispatch, mutationUpdate, toggleModalEdit, listCategoryVariant, refetch]
  )

  const onDeleteData = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          variantId: variantSelected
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
                  msg: 'Success Delete Variant'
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
  }, [dispatch, mutationDelete, toggleModalDelete, variantSelected, refetch])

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
              const fileName = `variant_list.${type === 'CSV' ? 'csv' : 'xlsx'}`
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
              disabled={mutationExport?.isLoading}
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
            Add Variant
          </Button>
        )}
      </Box>
    )
  }, [mutationExport?.isLoading, ability, router, anchorEl, toggleModalAdd, refetch, handleDropdownClose, onExportFile])

  const RenderMain = useMemo(() => {
    if (isLoading) {
      return (
        <>
          <LinearProgress />
        </>
      )
    }

    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <CardHeader title='List Variant' />
          <MaterialReactTable
            columns={columns(toggleModalEditDetails)}
            data={data?.data ?? []} //data is undefined on first render
            enableRowNumbers
            rowNumberMode='static'
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
            enableSorting={false}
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
            rowCount={data?.total ?? 0}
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
              options={listCategoryVariant?.data?.data}
              setVariantName={setVariantName}
              variantNames={variantNames}
              fetchingSubmit={fetchingSubmit}
              setFormData={(val: IFormValues) => onSubmitFormData(val)}
              setFormDataCategory={(val: IFormValuesCategory) => onSubmitFormDataCategory(val, false)}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <ModalAddCategory
              openModal={openModalAddCategory}
              toggle={toggleModalAddCategory}
              fetchingSubmit={fetchingSubmit}
              setFormData={(val: IFormValuesCategory) => onSubmitFormDataCategory(val, true)}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <ModalEditVariant
              openModal={openModalEdit}
              toggle={toggleModalEdit}
              data={dataSelected ?? dataDetailVariant?.data}
              options={listCategoryVariant?.data?.data}
              fetchingEdit={fetchingEdit}
              setFormData={(val: IPropsUpdateVariant) => onSubmitUpdate(val)}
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
    data?.total,
    isError,
    variantNames,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    openModalAdd,
    toggleModalAdd,
    listCategoryVariant?.data?.data,
    openModalAddCategory,
    toggleModalAddCategory,
    openModalEdit,
    toggleModalEdit,
    dataSelected,
    dataDetailVariant?.data,
    onSubmitFormData,
    onSubmitFormDataCategory,
    onSubmitUpdate,
    renderTollbar,
    handleChangeSearch,
    handleChangePagination,
    onDeleteData,
    openModalDelete,
    toggleModalDelete
  ])

  return RenderMain
}

export default MainPage
