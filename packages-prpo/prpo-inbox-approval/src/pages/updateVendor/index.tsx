import { FC, useCallback, useMemo, useState } from 'react'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import MaterialReactTable from 'material-react-table'
import { Card, useTheme } from '@mui/material'
import { useRouter } from 'next/router'
import { useAppDispatch, useAppSelector } from 'prpo/src/hooks/useStore'
import { useGetListTableUpdateVendor } from '../../hooks/detailApproval'
import { CoreAuthActions } from '@prpo/auth'
import { IListApprovalHead } from 'src/types'
import columns from './column'
import moment from 'moment'

const MainPage: FC<{}> = () => {
  const theme = useTheme()
  const router = useRouter()
  const dispatch = useAppDispatch()
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab.find((o: any) => o.active === true).payload

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>(activeTabData?.columnFilters ?? [])
  const [globalFilter, setGlobalFilter] = useState<string>(activeTabData?.globalFilter ?? '')
  const [sorting, setSorting] = useState<SortingState>(activeTabData?.sorting ?? [])

  const [pagination, setPagination] = useState<PaginationState>(
    activeTabData?.pagination ?? {
      pageIndex: 0,
      pageSize: 100
    }
  )

  const dataTable = useGetListTableUpdateVendor({
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const dataparams = {
    page: 'Inbox',
    columnFilters: columnFilters,
    globalFilter: globalFilter,
    pagination: pagination,
    sorting: sorting
  }

  const toggleViewDetails = useCallback(
    (row: IListApprovalHead) => {
      const url = `/update-vendor/detail/${row.req_num}?req=${row.req_num_desc}&status=${
        row.status_header
      }&date=${moment(row.document_date).format('YYYY-MM-DD')}`

      let tempTab: any = []
      let obj = dataMultiTab?.find((o: any) => o?.title === 'Inbox')
      let objExist = dataMultiTab?.find((o: any) => o?.title === `Inbox Detail ${row?.req_num_desc}`)

      let maxId = Math.max.apply(
        Math,
        dataMultiTab.map((o: any) => o.id)
      )

      dataMultiTab.map((val: any) =>
        tempTab.push({
          id: val.id,
          title: val.title,
          active: val.title !== `Inbox Detail ${row?.req_num_desc}` ? false : true,
          link: val.link,
          payload: obj.title == val.title ? dataparams : val.payload
        })
      )

      const payloadMultitab = [
        ...tempTab,
        {
          id: maxId + 1,
          title: `Inbox Detail ${row?.req_num_desc}`,
          link: url,
          active: true,
          payload: {}
        }
      ]

      if (objExist === undefined) {
        dispatch(CoreAuthActions.authSetMultiTab(payloadMultitab))
        router.push(url)
      } else {
        dispatch(CoreAuthActions.authSetMultiTab(tempTab))
        router.push(url)
      }
    },
    [dataparams]
  )

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          {/* <CardHeader title='Page Update Vendor' /> */}
          <MaterialReactTable
            columns={columns(toggleViewDetails, data)}
            data={data?.data ?? []} //data is undefined on first render
            initialState={{
              showColumnFilters: false,
              showGlobalFilter: activeTabData?.globalFilter ? true : false,
              density: 'compact'
            }}
            manualFiltering
            manualPagination
            // manualSorting
            // enableRowNumbers
            enableStickyHeader
            enableStickyFooter
            // enableFilters={false}
            // enableGlobalFilter={false}
            enableColumnFilters={false}
            muiTableBodyRowProps={({ row }) => ({
              sx: {
                backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                cursor: 'pointer'
              },
              onClick: () => toggleViewDetails(row.original)
            })}
            muiToolbarAlertBannerProps={
              isError
                ? {
                    color: 'error',
                    children: 'Error loading data'
                  }
                : undefined
            }
            muiSearchTextFieldProps={() => ({
              value: globalFilter,
              onChange: (e: any) => setGlobalFilter(e.target.value),
              sx: {
                '.MuiInputAdornment-root': {
                  display: 'none'
                }
              }
            })}
            // renderTopToolbarCustomActions={renderToolbar}
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={setGlobalFilter}
            onPaginationChange={setPagination}
            onSortingChange={setSorting}
            // enableRowSelection
            positionToolbarAlertBanner='bottom'
            rowCount={data?.totalCount ?? 0}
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
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    isLoading,
    toggleViewDetails,
    data,
    data?.result?.totalCount,
    isError,
    // renderToolbar,
    columnFilters,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    theme
  ])

  return RenderMain
}

export default MainPage
