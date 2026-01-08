import { FC, useCallback, useEffect, useMemo, useState } from 'react'

import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { Card, CardHeader, useTheme } from '@mui/material'

import { useGetListTable } from '../../hooks/syncPoScp'

import columns from './column'
import { IListSyncPoScp } from 'src/types'
import { useRouter } from 'next/router'
import { useAppDispatch, useAppSelector } from 'prpo/src/hooks/useStore'
import { CoreAuthActions } from '@prpo/auth'

const MainPage: FC<{}> = () => {
  const theme = useTheme()
  const dispatch = useAppDispatch()
  const router = useRouter()

  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Sync PO SCP')?.payload

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 100
  })

  const dataTable = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading } = dataTable

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setColumnFilters(activeTabData?.columnFilters)
      setGlobalFilter(activeTabData?.globalFilter)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
    }
  }, [activeTabData, setColumnFilters, setShowGlobalFilter, setSorting, setPagination, setGlobalFilter])

  const dataparams = useMemo(() => {
    return {
      page: 'Sync PO SCP',
      columnFilters: columnFilters,
      globalFilter: globalFilter,
      pagination: pagination,
      sorting: sorting
    }
  }, [columnFilters, globalFilter, pagination, sorting])

  {
  }

  const toggleViewDetails = useCallback(
    (row: IListSyncPoScp) => {
      const url = `/purchase-order/syncpo-scp/lines?po_num=${row?.po_num_desc}&site_code=${row?.site_code}`

      let tempTab: any = []
      let obj = dataMultiTab?.find((o: any) => o?.title === 'Sync PO SCP')
      let objExist = dataMultiTab?.find((o: any) => o?.title === `Sync PO SCP Lines ${row?.po_num_desc}`)

      let maxId = Math.max.apply(
        Math,
        dataMultiTab.map((o: any) => o.id)
      )

      dataMultiTab.map((val: any) =>
        tempTab.push({
          id: val.id,
          title: val.title,
          active: val.title !== `Sync PO SCP Lines ${row?.po_num_desc}` ? false : true,
          link: val.link,
          payload: obj.title == val.title ? dataparams : val.payload
        })
      )

      const payloadMultitab = [
        ...tempTab,
        {
          id: maxId + 1,
          title: `Sync PO SCP Lines ${row?.po_num_desc}`,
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
    [dataMultiTab, dataparams, dispatch, router]
  )

  const RenderMain = useMemo(() => {
    // if (isLoading) {
    //   return (
    //     <>
    //       <CLoading />
    //     </>
    //   );
    // }

    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <CardHeader title='Table List Sync PO SCP' />
          <MaterialReactTable
            columns={columns(toggleViewDetails, data?.result)}
            data={data?.result?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            enableStickyHeader
            enableStickyFooter
            enableColumnFilters={false}
            muiTableBodyRowProps={({ row }) => ({
              sx: {
                backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                cursor: 'pointer'
              },
              onClick: () => {
                toggleViewDetails(row.original)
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
            onGlobalFilterChange={setGlobalFilter}
            onPaginationChange={setPagination}
            onSortingChange={setSorting}
            onShowGlobalFilterChange={setShowGlobalFilter}
            enableRowSelection={false}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.result?.totalCount ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              showGlobalFilter: showGlobalFilter,
              sorting
            }}
            muiTableContainerProps={{ sx: { maxHeight: '400px' } }}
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
    isError,
    columnFilters,
    globalFilter,
    pagination,
    showGlobalFilter,
    setShowGlobalFilter,
    isFetching,
    sorting,
    theme,
    dataparams
  ])

  return RenderMain
}

export default MainPage
