import { FC, useCallback, useEffect, useMemo, useState } from 'react'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import MaterialReactTable from 'material-react-table'
import { Card, CardHeader, useTheme } from '@mui/material'

import { useGetListTable } from '../../hooks/inboxApproval'
import { CoreAuthActions } from '@prpo/auth'
import { useAppDispatch } from 'prpo/src/hooks/useStore'
import { IListApprovalHead } from 'src/types'
import columns from './column'
import { useRouter } from 'next/router'
import { useAppSelector } from 'prpo/src/hooks/useStore'

const MainPage: FC<{}> = () => {
  const theme = useTheme()
  const router = useRouter()

  const dispatch = useAppDispatch()
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Inbox Approval')?.payload

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [sorting, setSorting] = useState<SortingState>([])

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 100
  })

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setColumnFilters(activeTabData?.columnFilters)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setGlobalFilter(activeTabData?.globalFilter)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
    }
  }, [activeTabData, setColumnFilters, setSorting, setPagination])

  const dataparams = {
    page: 'Inbox Approval',
    columnFilters: columnFilters,
    pagination: pagination,
    sorting: sorting,
    globalFilter: globalFilter
  }

  const dataTable = useGetListTable({
    whseCode: userData?.user_whse?.default_whse_code,
    siteCode: userData?.user_whse?.default_site_code,
    userRole: userData?.user_role,
    userId: userData?.user_id,
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const toggleViewDetails = useCallback(
    (row: IListApprovalHead) => {
      const url = `/inbox-approval/detail/${row.req_num}?stage_approval=${row.stage_approval}&req=${row.req_num_desc}&req_num=${row.req_num}`

      let tempTab: any = []
      let obj = dataMultiTab?.find((o: any) => o?.title === 'Inbox Approval')
      let objExist = dataMultiTab?.find((o: any) => o?.title === `Inbox Approval ${row.req_num_desc}`)

      let maxId = Math.max.apply(
        Math,
        dataMultiTab.map((o: any) => o.id)
      )

      dataMultiTab.map((val: any) =>
        tempTab.push({
          id: val.id,
          title: val.title,
          active: val.title !== `Inbox Approval ${row?.req_num_desc}` ? false : true,
          link: val.link,
          payload: obj.title == val.title ? dataparams : val.payload
        })
      )

      const payloadMultitab = [
        ...tempTab,
        {
          id: maxId + 1,
          title: `Inbox Approval ${row?.req_num_desc}`,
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
          <CardHeader title='Page Approval' />
          <MaterialReactTable
            columns={columns(toggleViewDetails, data?.result)}
            data={data?.result?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            enableStickyHeader
            enableStickyFooter
            // manualSorting
            // enableRowNumbers
            // enableFilters={false}
            enableGlobalFilter={true}
            enableColumnFilters={false}
            muiTableBodyRowProps={({ row }) => ({
              sx: {
                backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                cursor: 'pointer',
                fontWeight: 700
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
            onColumnFiltersChange={setColumnFilters}
            onPaginationChange={setPagination}
            onSortingChange={setSorting}
            onGlobalFilterChange={setGlobalFilter}
            onShowGlobalFilterChange={setShowGlobalFilter}
            // renderTopToolbarCustomActions={renderToolbar}
            // enableRowSelection
            positionToolbarAlertBanner='bottom'
            rowCount={data?.result?.totalCount ?? 0}
            state={{
              columnFilters,
              globalFilter,
              showGlobalFilter,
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
    showGlobalFilter,
    pagination,
    isFetching,
    sorting,
    theme
  ])

  return RenderMain
}

export default MainPage
