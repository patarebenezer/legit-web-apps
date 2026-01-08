import React, { ChangeEvent, FC, useCallback, useMemo, useState } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import CGrid from './row'

import { Refresh } from '@mui/icons-material'

import { ModalAdd, ModalEdit } from '../components'

import { DataGrid } from '@mui/x-data-grid'

import { useGetListGroup, useGetListTable, useAddBrand, useGetDetailBrand, useUpdateBrand } from '../hooks'
import { toString } from 'lodash'
import { Box, Card, CardHeader, IconButton, Tooltip } from '@mui/material'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'

import * as Utils from '@backoffice/utils'
import { IListBrand, IProsUpdateBrand } from 'src/types'

type IFormValues = {
  group: string
  brandName: string
  brandLogo: string
  status: boolean
}

const MainPage: FC<{}> = () => {
  const mutation = useAddBrand()
  const mutationUpdate = useUpdateBrand()
  const dispatch = useAppDispatch()

  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const [openModalEdit, setOpenModalEdit] = useState<boolean>(false)
  const [searchValue, setSearchValue] = useState<string>('')

  const toggleModalAdd = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])

  const toggleModalEdit = useCallback(() => {
    setOpenModalEdit(!openModalEdit)
  }, [openModalEdit])

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [brandSelected, setBrandSelected] = useState<number>(-99)
  const [page, setPage] = useState(0)
  const [pageSize, setPageSize] = useState<number>(5)
  const [sorting, setSorting] = useState<SortingState>([])
  const [dataSelected, setDataSelected] = useState<IListBrand>()

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const { data: listGroup } = useGetListGroup()

  const { data: dataDetailBrand } = useGetDetailBrand({
    brandId: brandSelected
  })

  const dataTable = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const toggleModalEditDetails = useCallback(
    (data: IListBrand) => {
      setDataSelected(data)
      setBrandSelected(data.brandId)
      toggleModalEdit()
    },
    [toggleModalEdit]
  )

  //event submit data

  const onSubmitFormData = useCallback(
    (val: IFormValues) => {
      try {
        mutation.mutate(
          {
            ...val,
            status: toString(val.status) === 'true'
          },
          {
            onSuccess(data) {
              if (data) {
                toggleModalAdd()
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
    [dispatch, mutation, toggleModalAdd]
  )

  //event update data
  const onSubmitUpdate = useCallback(
    (val: IProsUpdateBrand) => {
      try {
        mutationUpdate.mutate(
          {
            brandId: val.brandId,
            group: val.group
          },
          {
            onSuccess(data) {
              if (data) {
                toggleModalEdit()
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
    [dispatch, mutationUpdate, toggleModalEdit]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
      </Box>
    )
  }, [refetch])

  const handleSearch = (value: string) => {
    setSearchValue(value)
  }

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <CardHeader title='Quick Filter' />

          <DataGrid
            autoHeight
            pagination
            rows={data?.data ?? []}
            rowCount={data?.totalData ?? 0}
            columns={CGrid}
            pageSize={pageSize}
            sortingMode='server'
            paginationMode='server'
            // onSortModelChange={handleSortModel}
            rowsPerPageOptions={[5, 10, 20, 50]}
            getRowId={(row: any) => row.brandId}
            onPageChange={newPage => setPage(newPage)}
            // components={{ Toolbar: ServerSideToolbar }}
            onPageSizeChange={newPageSize => setPageSize(newPageSize)}
            componentsProps={{
              toolbar: {
                value: searchValue,
                clearSearch: () => handleSearch(''),
                onChange: (event: ChangeEvent<HTMLInputElement>) => handleSearch(event.target.value)
              }
            }}
          />
          <MaterialReactTable
            columns={columns(toggleModalEditDetails)}
            data={data?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            // manualSorting
            enableStickyHeader
            enableStickyFooter
            muiTableBodyRowProps={({ row }) => ({
              sx: {
                backgroundColor: row.index % 2 === 0 ? '#ebebf4' : '',

                cursor: 'pointer'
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
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={setGlobalFilter}
            onPaginationChange={setPagination}
            onSortingChange={setSorting}
            enableRowSelection={false}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.totalData ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />

          <ModalAdd
            openModal={openModalAdd}
            toggle={toggleModalAdd}
            options={listGroup?.data ?? []}
            setFormData={(val: IFormValues) => onSubmitFormData(val)}
          />
          <ModalEdit
            openModal={openModalEdit}
            toggle={toggleModalEdit}
            data={dataSelected ?? dataDetailBrand?.data}
            options={listGroup?.data ?? []}
            setFormData={(val: IProsUpdateBrand) => onSubmitUpdate(val)}
          />
        </Card>
      </>
    )
  }, [
    data?.data,
    data?.totalData,
    pageSize,
    searchValue,
    toggleModalEditDetails,
    isError,
    renderToolbar,
    columnFilters,
    globalFilter,
    isLoading,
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
    onSubmitUpdate
  ])

  return RenderMain
}

export default MainPage
