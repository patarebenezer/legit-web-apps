import { FC, useCallback, useMemo, useState, useEffect } from 'react'

import { Card, CardHeader, useTheme } from '@mui/material'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

import MaterialReactTable from 'material-react-table'

import columns from './column'
import useReziable from '../../../script'

import { RfqApprovalDetail, RfqHistoryDetail } from 'src/components'
import { useAppSelector } from 'prpo/src/hooks/useStore'

import { useApproveRfqApproval, useGetDetailRfqApproval, useGetHeadRfqReport } from 'src/hooks/rfqApproval'

const MainPage: FC<{}> = () => {
  useReziable()
  const theme = useTheme()
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === `RFQ Report`)?.payload

  const [rfqNumSelected, setRfqNumSelected] = useState<string>('')
  const [globalFilterDetail, setGlobalFilterDetail] = useState<string>('')
  const [showGlobalFilterDetail, setShowGlobalFilterDetail] = useState<boolean>(false)
  const [rfqNum, setRfqNum] = useState<number>(0)
  const [gridState, setGridState] = useState<any>('detail')
  const [showPricing, setShowPricing] = useState<boolean>(false)

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 100
  })

  const dataRfqDetailApproval = useGetDetailRfqApproval({
    rfq_num: rfqNum,
    globalFilter: globalFilterDetail
  })
  const {
    data: rfqDetailApprovalList,
    isFetching: rfqDetailApprovalIsFetching,
    refetch: dataRfqDetailRefetch
  } = dataRfqDetailApproval

  const dataTable = useGetHeadRfqReport({
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const mutationActionApproval = useApproveRfqApproval()

  const dataparams = useMemo(() => {
    return {
      page: 'RFQ Report',
      rfqNumSelected: rfqNumSelected,
      gridState: gridState,
      rfqNum: rfqNum,
      pagination: pagination,
      sorting: sorting,
      globalFilter: globalFilter,
      globalFilterDetail: globalFilterDetail,
      showGlobalFilterDetail: showGlobalFilterDetail,
      showGlobalFilter: showGlobalFilter
    }
  }, [
    globalFilter,
    globalFilterDetail,
    gridState,
    pagination,
    rfqNum,
    rfqNumSelected,
    showGlobalFilter,
    showGlobalFilterDetail,
    sorting
  ])

  const toggleViewHistory = useCallback((row: any) => {
    setRfqNumSelected(row.rfq_num_desc)
    setRfqNum(row.rfq_num)
    setGridState('history')
    setColumnFilters([
      {
        id: '1',
        value: 'history'
      }
    ])
    setTimeout(() => setColumnFilters([]), 1000)
  }, [])

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setRfqNumSelected(activeTabData?.rfqNumSelected)
      setGridState(activeTabData?.gridState)
      setRfqNum(activeTabData?.rfqNum)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setGlobalFilter(activeTabData?.globalFilter)
      setGlobalFilterDetail(activeTabData?.globalFilterDetail)
      setShowGlobalFilterDetail(activeTabData?.showGlobalFilterDetail)
      setShowGlobalFilter(activeTabData?.showGlobalFilter)
    }
  }, [
    activeTabData?.globalFilter,
    activeTabData?.globalFilterDetail,
    activeTabData?.gridState,
    activeTabData?.page,
    activeTabData?.pagination,
    activeTabData?.rfqNum,
    activeTabData?.rfqNumSelected,
    activeTabData?.rowSelection,
    activeTabData?.showGlobalFilter,
    activeTabData?.showGlobalFilterDetail,
    activeTabData?.sorting
  ])

  const RenderMain = useMemo(() => {
    return (
      <>
        <div id='wrapper' className='wrapper'>
          <Card id='box' className='boxLeft'>
            <CardHeader title='RFQ Approval Report' />
            <MaterialReactTable
              columns={columns(toggleViewHistory, rfqNumSelected)}
              data={data?.data ?? []}
              initialState={{ showColumnFilters: false, density: 'compact' }}
              manualFiltering
              manualPagination
              enableStickyHeader
              enableStickyFooter
              getRowId={(row: any) => row.approver_id}
              enableGlobalFilter
              enableColumnFilters={false}
              enableDensityToggle={false}
              muiTableBodyRowProps={({ row, table }) => ({
                onClick: () => {
                  setTimeout(() => {
                    if (table.getState().columnFilters.length === 0) {
                      setRfqNumSelected(row.original.rfq_num_desc)
                      setRfqNum(row.original.rfq_num)
                      setGridState('detail')
                      setShowPricing(true)
                      setGlobalFilterDetail('')
                      setShowGlobalFilterDetail(false)
                    }
                  }, 100)
                },
                sx: {
                  backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                  cursor: 'pointer'
                },
                className: row.original.rfq_num_desc === rfqNumSelected ? 'activeRow' : '',
                hover: row.original.rfq_num_desc === rfqNumSelected ? false : true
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
              onShowGlobalFilterChange={setShowGlobalFilter}
              pageCount={data?.totalCount ?? 0}
              positionToolbarAlertBanner='bottom'
              state={{
                columnFilters,
                globalFilter,
                isLoading,
                pagination,
                showAlertBanner: isError,
                showProgressBars: isFetching,
                sorting,
                showGlobalFilter
              }}
              muiTableContainerProps={{ sx: { maxHeight: '400px' } }}
              muiTableBodyCellProps={{ size: 'small' }}
            />
          </Card>
          <div id='handler' className='handler'></div>
          <Card id='box' className='boxRight'>
            {gridState === 'detail' ? (
              <RfqApprovalDetail
                showGlobalFilter={showGlobalFilterDetail}
                globalFilter={globalFilterDetail}
                setGlobalFilter={(val: any) => {
                  setGlobalFilterDetail(val)
                }}
                setShowGlobalFilter={(val: any) => {
                  setShowGlobalFilterDetail(val)
                }}
                dataLineDetail={rfqDetailApprovalList}
                rfqNumSelected={rfqNumSelected}
                showPricing={showPricing}
                isFetching={rfqDetailApprovalIsFetching}
              />
            ) : (
              <RfqHistoryDetail
                dataLineDetail={rfqDetailApprovalList}
                rfqNumSelected={rfqNumSelected}
                isFetching={rfqDetailApprovalIsFetching}
              />
            )}
          </Card>
        </div>
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    toggleViewHistory,
    rfqNumSelected,
    data?.data,
    data?.totalCount,
    isError,
    columnFilters,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    sorting,
    showGlobalFilter,
    gridState,
    showGlobalFilterDetail,
    globalFilterDetail,
    rfqDetailApprovalList,
    showPricing,
    rfqDetailApprovalIsFetching,
    dataparams,
    theme.palette.mode
  ])

  return RenderMain
}

export default MainPage
