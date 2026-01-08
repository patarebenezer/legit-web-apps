import { FC, useCallback, useMemo, useState } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { useRouter } from 'next/router'
import { useGetListTable, useDeleteHeader } from 'src/hooks'
import { Button, Card, CardHeader, Grid } from '@mui/material'
import { useAppDispatch, useAppSelector } from 'esbfinance/src/hooks/useStore'
import { IListDisbursement } from 'src/types'
import { CoreDisbursementActions } from '../../index'
import { Modal } from 'src/components'
import * as utils from '@esbfinance/utils'

const MainPage: FC = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()

  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const [isDelete, setIsDelete] = useState<boolean>(false)
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const [numberId, setNumberId] = useState<number>(0)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const deleteItem = useDeleteHeader()
  const dataTable = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    roleId: userData.role_id,
    userEmail: userData.useremail
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const toggleModalAdd = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])

  const DeleteDetail = useCallback(
    (row: IListDisbursement) => {
      setNumberId(row.id)
      toggleModalAdd()
    },
    [toggleModalAdd]
  )

  const SubmitDelete = useCallback(() => {
    setIsDelete(true)
    deleteItem?.mutate(
      { id: numberId },
      {
        onSuccess() {
          dispatch(
            utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Data has been deleted'
            })
          )
          setIsDelete(false)
          refetch()
          toggleModalAdd()
        },
        onError(err: any) {
          setIsDelete(false)
          dispatch(
            utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: err?.response?.data?.error?.message ?? 'Error Submit'
            })
          )
        }
      }
    )
  }, [deleteItem, dispatch, numberId, refetch, toggleModalAdd])

  const EditDetail = useCallback(
    (row: IListDisbursement) => {
      router.push(`/disbursement/edit/${row.id}`)
    },
    [router]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Grid container spacing={2} style={{ padding: '10px' }}>
        <Grid item xs={5}>
          <Button
            color='primary'
            onClick={() => {
              dispatch(CoreDisbursementActions.resetData({}))
              router.push(`/disbursement/add`)
            }}
            variant='contained'
          >
            Add
          </Button>
        </Grid>
      </Grid>
    )
  }, [dispatch, router])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <CardHeader title={'Table List Disbursement'} />
          <MaterialReactTable
            columns={columns(DeleteDetail, EditDetail)}
            data={data?.data ?? []}
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            enableStickyHeader
            enableStickyFooter
            enableRowNumbers
            rowNumberMode={'static'}
            muiTableBodyProps={{
              sx: {
                '& tr:nth-of-type(odd)': {
                  backgroundColor: '#ebebf4'
                }
              }
            }}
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
            rowCount={data?.totalRows ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px', backgroundColor: 'white' } }}
            muiTableBodyCellProps={{ size: 'small' }}
          />
        </Card>
        <Modal
          isLoading={isDelete}
          openModal={openModalAdd}
          title={'Delete'}
          subtitle={'are you sure want to delete this item'}
          toggle={toggleModalAdd}
          onSubmit={SubmitDelete}
          titleButton={'Delete'}
          titleBackButton={'Back'}
        />
      </>
    )
  }, [
    DeleteDetail,
    EditDetail,
    data?.data,
    data?.totalRows,
    isError,
    renderToolbar,
    columnFilters,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    sorting,
    isDelete,
    openModalAdd,
    toggleModalAdd,
    SubmitDelete
  ])

  return RenderMain
}

export default MainPage
