import { FC, useCallback, useMemo, useState } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { IListMappingBranch } from 'src/types'
import { useRouter } from 'next/router'
import { ModalAdd, ModalEdit } from '../components'
import { useGetListTable, useAddMappingBranch, useEditMappingBranch } from '../hooks'
import { Button, Card, CardHeader, Grid } from '@mui/material'
import { useAppDispatch } from 'esbfinance/src/hooks/useStore'
import * as Utils from '@esbfinance/utils'

type IFormValues = {
  id: number
  branch_from_esb: string
  grab_name: string
  gobiz_name: string
  shopee_name: string
  status?: boolean
}

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const mutationAdd = useAddMappingBranch()
  const mutationEdit = useEditMappingBranch()
  const dispatch = useAppDispatch()

  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const [openModalEdit, setOpenModalEdit] = useState<boolean>(false)

  const toggleModalAdd = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])

  const toggleModalEdit = useCallback(() => {
    setOpenModalEdit(!openModalEdit)
  }, [openModalEdit])

  const [dataSelected, setDataSelected] = useState<any>()
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const dataTable = useGetListTable({})
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const toggleModalEditDetails = useCallback(
    (data: IListMappingBranch) => {
      setDataSelected(data)
      toggleModalEdit()
    },
    [toggleModalEdit]
  )

  //event submit data
  const onSubmitFormData = useCallback(
    (val: IFormValues) => {
      try {
        mutationAdd.mutate(
          {
            ...val
          },
          {
            onSuccess(data) {
              if (data) {
                toggleModalAdd()
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add Mapping Branch'
                  })
                )
                refetch()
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
    [dispatch, mutationAdd, toggleModalAdd, refetch]
  )

  const onSubmitUpdate = useCallback(
    (val: IFormValues) => {
      try {
        mutationEdit.mutate(
          {
            ...val
          },
          {
            onSuccess(data) {
              if (data) {
                toggleModalEdit()
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Update Mapping Branch'
                  })
                )
                refetch()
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
    [dispatch, mutationEdit, toggleModalEdit, refetch]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Grid container spacing={1} style={{ padding: '10px' }}>
        <Grid item xs={6}>
          <Grid container spacing={2}>
            <Grid item xs={'auto'}>
              <Button color='primary' onClick={toggleModalAdd} variant='contained'>
                Add
              </Button>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    )
  }, [refetch, toggleModalAdd])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <CardHeader title='Table List Mapping Branch' />

          <MaterialReactTable
            columns={columns(toggleModalEditDetails)}
            data={data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            // manualSorting
            enableStickyHeader
            enableStickyFooter
            // enableRowNumbers
            enableFilters={false}
            enablePagination={false}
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
            // rowCount={data?.totalRows ?? 0}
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
            muiTableBodyCellProps={{ size: 'small' }}
          />

          <ModalAdd
            openModal={openModalAdd}
            toggle={toggleModalAdd}
            setFormData={(val: IFormValues) => onSubmitFormData(val)}
          />

          <ModalEdit
            openModal={openModalEdit}
            toggle={toggleModalEdit}
            data={dataSelected}
            setFormData={(val: IFormValues) => onSubmitUpdate(val)}
          />
        </Card>
      </>
    )
  }, [
    toggleModalEditDetails,
    isLoading,
    data?.data,
    data?.totalRows,
    isError,
    renderToolbar,
    columnFilters,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    openModalAdd,
    toggleModalAdd,
    // listGroup?.data,
    openModalEdit,
    toggleModalEdit,
    // dataSelected,
    // dataDetailBrand?.data,
    onSubmitFormData
  ])

  return RenderMain
}

export default MainPage
