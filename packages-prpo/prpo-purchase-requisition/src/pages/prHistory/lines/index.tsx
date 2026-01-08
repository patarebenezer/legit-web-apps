import { FC, useCallback, useEffect, useMemo, useState } from 'react'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import MaterialReactTable from 'material-react-table'
import { Card, useTheme } from '@mui/material'

import columns from './column'

import { useGetListTableLines } from '../../../hooks/prHistory'
import { PRHistoryDetail } from 'src/components'
import { IListPrHistory } from 'src/types'
import { useRouter } from 'next/router'
import { useAppSelector } from 'prpo/src/hooks/useStore'

type IProps = {
  requisitionID: string
}

const MainPage: FC<IProps> = props => {
  const theme = useTheme()
  const router = useRouter()

  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === `PR History ${router.query.req}`)?.payload

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 100
  })

  const [dataItem, setDataItem] = useState<IListPrHistory>({})
  const [reqNumSelect, setReqNumSelect] = useState<any>(0)

  const dataTable = useGetListTableLines({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    id: router?.query.requisitionId
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setColumnFilters(activeTabData?.columnFilters)
      setGlobalFilter(activeTabData?.globalFilter)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setReqNumSelect(activeTabData?.reqNumSelect)
      setDataItem(activeTabData?.dataItem)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
    }
    refetch()
  }, [
    activeTabData,
    setColumnFilters,
    setGlobalFilter,
    setShowGlobalFilter,
    setSorting,
    setPagination,
    setReqNumSelect,
    setDataItem,
    refetch
  ])

  const dataparams = {
    page: `PR History ${router.query.req}`,
    columnFilters: columnFilters,
    globalFilter: globalFilter,
    pagination: pagination,
    sorting: sorting,
    reqNumSelect: reqNumSelect,
    dataItem: dataItem
  }

  const toggleItemDetails = useCallback((row: any) => {
    setDataItem(row)
  }, [])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <PRHistoryDetail dataItem={dataItem} />
          <MaterialReactTable
            columns={columns(data)}
            data={data?.data ?? []} //data is undefined on first render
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
              className: row.original.req_line === reqNumSelect ? 'activeRow' : '',
              hover: row.original.req_line === reqNumSelect ? false : true,
              onClick: () => {
                toggleItemDetails(row.original)
                setReqNumSelect(row.original.req_line)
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
            rowCount={data?.totalCount ?? 0}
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
    toggleItemDetails,
    data?.totalCount,
    isError,
    columnFilters,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    theme,
    dataItem,
    setReqNumSelect,
    reqNumSelect,
    setShowGlobalFilter,
    showGlobalFilter
  ])

  return RenderMain
}

export default MainPage
