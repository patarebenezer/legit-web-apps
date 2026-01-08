import { FC, useCallback, useEffect, useMemo, useState } from 'react'

import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

import MaterialReactTable from 'material-react-table'
import { Card, CardHeader, useTheme } from '@mui/material'

import columns from './column'

import { useGetListTable } from '../../hooks/prHistory'

import useReziable from '../../../script'

import { IListPrHistory } from 'src/types'

import { useRouter } from 'next/router'
import { useAppDispatch, useAppSelector } from 'prpo/src/hooks/useStore'
import { CoreAuthActions } from '@prpo/auth'

const MainPage: FC<{}> = () => {
  useReziable()
  const theme = useTheme()
  const router = useRouter()
  const dispatch = useAppDispatch()

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'PR History')?.payload

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 100
  })

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setColumnFilters(activeTabData?.columnFilters)
      setGlobalFilter(activeTabData?.globalFilter)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
    }
  }, [activeTabData, setColumnFilters, setShowGlobalFilter, setSorting, setPagination, setGlobalFilter])

  const dataparams = {
    page: 'PR History',
    columnFilters: columnFilters,
    globalFilter: globalFilter,
    pagination: pagination,
    sorting: sorting
  }

  const dataTable = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading } = dataTable

  const toggleViewDetails = useCallback(
    (row: IListPrHistory) => {
      const url = `/purchases-requisitions-history/lines/${row.req_num}?price=${Number(row.req_price).toFixed(2)}&req=${
        row.req_num_desc
      }`

      let tempTab: any = []
      let obj = dataMultiTab?.find((o: any) => o?.title === 'PR History')
      let objExist = dataMultiTab?.find((o: any) => o?.title === `PR History ${row?.req_num_desc}`)

      let maxId = Math.max.apply(
        Math,
        dataMultiTab.map((o: any) => o.id)
      )

      dataMultiTab.map((val: any) =>
        tempTab.push({
          id: val.id,
          title: val.title,
          active: val.title !== `PR History ${row?.req_num_desc}` ? false : true,
          link: val.link,
          payload: obj.title == val.title ? dataparams : val.payload
        })
      )

      const payloadMultitab = [
        ...tempTab,
        {
          id: maxId + 1,
          title: `PR History ${row?.req_num_desc}`,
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
          <CardHeader title='Table List PR History' />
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
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={setGlobalFilter}
            onPaginationChange={setPagination}
            onSortingChange={setSorting}
            onShowGlobalFilterChange={setShowGlobalFilter}
            muiSearchTextFieldProps={() => ({
              value: globalFilter,
              onChange: (e: any) => setGlobalFilter(e.target.value),
              sx: {
                '.MuiInputAdornment-root': {
                  display: 'none'
                }
              }
            })}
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
              sorting,
              showGlobalFilter: showGlobalFilter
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
    theme,
    setShowGlobalFilter,
    showGlobalFilter
  ])

  return RenderMain
}

export default MainPage
