import { FC, useCallback, useMemo, useState, useEffect } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import column from '../receive/column'
import { useRouter } from 'next/router'
import { useGetListTableReceive, useUpdateGenerate } from 'src/hooks'
import { Card, CardHeader, useTheme } from '@mui/material'
import { useAppDispatch, useAppSelector } from 'esbfinance/src/hooks/useStore'
import { IListDisbursement } from 'src/types'
import NProgress from 'nprogress'
import * as utils from '@esbfinance/utils'

const MainPage: FC = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const theme = useTheme()
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const updateGenerate = useUpdateGenerate()

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [isShow, setIsShow] = useState<boolean>(true)

  const dataTable = useGetListTableReceive({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    roleId: userData.role_id,
    userEmail: userData.useremail
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const showDetail = useCallback((row: IListDisbursement) => {
    router.push(`/received-disbursement/detail/${row.id}`)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const exportExcel = useCallback(
    (row: IListDisbursement) => {
      NProgress.start()
      const fileName = `ESB FNB disbursment - ${new Date().getTime()}.xlsx`
      utils.HttpClient.get(`/api/disbursement_header/download`, { responseType: 'blob' })
        .then((response: any) => {
          const url = window.URL.createObjectURL(new Blob([response.data]))
          const link = document.createElement('a')
          link.href = url
          link.setAttribute('download', fileName)
          document.body.appendChild(link)
          link.click()
          NProgress.done()
        })
        .catch((err: any) => {
          NProgress.done()
          console.log('error>>generateExcel', err)
        })
      const generateParams = {
        id: row.id,
        generate: 1,
        user: {
          username: userData.username,
          userfullname: userData.userfullname,
          useremail: userData.useremail,
          dept_code: userData.dept_code,
          role_id: userData.role_id
        }
      }
      updateGenerate.mutate(
        {
          ...generateParams
        },
        {
          onSuccess() {
            refetch()
          },
          onError(err: any) {
            console.log('err>>response>>submit>>>add', err)
            dispatch(
              utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: err?.response?.data?.error?.message ?? 'Error Submit'
              })
            )
          }
        }
      )
    },
    [
      dispatch,
      refetch,
      updateGenerate,
      userData.dept_code,
      userData.role_id,
      userData.useremail,
      userData.userfullname,
      userData.username
    ]
  )

  const setFlexDone = useCallback(
    (row: IListDisbursement) => {
      const generateParams = {
        id: row.id,
        generate: 2,
        user: {
          username: userData.username,
          userfullname: userData.userfullname,
          useremail: userData.useremail,
          dept_code: userData.dept_code,
          role_id: userData.role_id
        }
      }
      updateGenerate.mutate(
        {
          ...generateParams
        },
        {
          onSuccess() {
            refetch()
          },
          onError(err: any) {
            console.log('err>>response>>submit>>>add', err)
            dispatch(
              utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: err?.response?.data?.error?.message ?? 'Error Submit'
              })
            )
          }
        }
      )
    },
    [
      dispatch,
      refetch,
      updateGenerate,
      userData.dept_code,
      userData.role_id,
      userData.useremail,
      userData.userfullname,
      userData.username
    ]
  )
  const setFlexRevert = useCallback(
    (row: IListDisbursement) => {
      const generateParams = {
        id: row.id,
        generate: 3,
        user: {
          username: userData.username,
          userfullname: userData.userfullname,
          useremail: userData.useremail,
          dept_code: userData.dept_code,
          role_id: userData.role_id
        }
      }
      updateGenerate.mutate(
        {
          ...generateParams
        },
        {
          onSuccess() {
            refetch()
          },
          onError(err: any) {
            console.log('err>>response>>submit>>>add', err)
            dispatch(
              utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: err?.response?.data?.error?.message ?? 'Error Submit'
              })
            )
          }
        }
      )
    },
    [
      dispatch,
      refetch,
      updateGenerate,
      userData.dept_code,
      userData.role_id,
      userData.useremail,
      userData.userfullname,
      userData.username
    ]
  )

  useEffect(() => {
    if (userData.role_id === 'R003') {
      setIsShow(false)
    }
  }, [])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <CardHeader title={'Table List Receive Disbursement'} />
          <MaterialReactTable
            columns={column(showDetail, exportExcel, setFlexDone, setFlexRevert, isShow)}
            data={data?.data.sort((a: any, b: any) => a.total_amount - b.total_amount) ?? []}
            initialState={{ columnVisibility: { generate: false }, showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            enableStickyHeader
            enableStickyFooter
            enableRowNumbers
            rowNumberMode={'static'}
            enableColumnFilters={false}
            muiTableBodyProps={{
              sx: {
                '& tr:nth-of-type(odd)': {
                  backgroundColor: theme.palette.mode === 'light' ? '#ebebf4' : ''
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
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
            muiTableBodyCellProps={{ size: 'small' }}
          />
        </Card>
      </>
    )
  }, [
    showDetail,
    exportExcel,
    setFlexDone,
    setFlexRevert,
    data?.data,
    data?.totalRows,
    theme.palette.mode,
    isError,
    columnFilters,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    sorting,
    isShow
  ])

  return RenderMain
}

export default MainPage
