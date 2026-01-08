import { FC, useCallback, useMemo, useState, useEffect } from 'react'

import { Box, Button, Card, CardHeader, useTheme } from '@mui/material'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

import MaterialReactTable from 'material-react-table'

import columns from './column'
import useReziable from '../../../script'

import { ModalApproval, RfqApprovalDetail, RfqHistoryDetail } from 'src/components'
import { useAppSelector, useAppDispatch } from 'prpo/src/hooks/useStore'

import * as Utils from '@prpo/utils'
import { useApproveRfqApproval, useGetDetailRfqApproval, useGetHeadRfqApprovalDetail } from 'src/hooks/rfqApproval'

const MainPage: FC<{}> = () => {
  useReziable()
  const theme = useTheme()
  const dispatch = useAppDispatch()
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === `RFQ Approval`)?.payload

  const [rfqNumSelected, setRfqNumSelected] = useState<string>('')
  const [globalFilterDetail, setGlobalFilterDetail] = useState<string>('')
  const [showGlobalFilterDetail, setShowGlobalFilterDetail] = useState<boolean>(false)
  const [rfqNum, setRfqNum] = useState<number>(0)
  const [gridState, setGridState] = useState<any>('detail')
  const [openModalApproval, setOpenModalApproval] = useState<boolean>(false)
  const [approvalType, setApprovalType] = useState<string>('')
  const [showPricing, setShowPricing] = useState<boolean>(false)
  const [actionNotes, setActionNotes] = useState<string>('')
  const [itemSelected, setItemSelected] = useState<any>([])
  const [rfqHeaderId, setRfqHeaderId] = useState<any>([])
  const [isLoadingAction, setIsLoadingAction] = useState<boolean>(false)

  const [rowSelection, setRowSelection] = useState<any>([])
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

  const dataTable = useGetHeadRfqApprovalDetail({
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const mutationActionApproval = useApproveRfqApproval()

  const dataparams = useMemo(() => {
    return {
      page: 'RFQ Approval',
      rfqNumSelected: rfqNumSelected,
      gridState: gridState,
      rfqNum: rfqNum,
      rowSelection: rowSelection,
      sorting: sorting,
      pagination: pagination,
      showGlobalFilterDetail: showGlobalFilterDetail,
      showGlobalFilter: showGlobalFilter,
      globalFilterDetail: globalFilterDetail,
      globalFilter: globalFilter
    }
  }, [
    sorting,
    globalFilter,
    globalFilterDetail,
    gridState,
    pagination,
    rfqNum,
    rfqNumSelected,
    rowSelection,
    showGlobalFilter,
    showGlobalFilterDetail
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
    setTimeout(() => setColumnFilters([]), 500)
  }, [])

  const toggleModalApproval = useCallback(() => {
    setOpenModalApproval(!openModalApproval)
  }, [openModalApproval])

  const onActionApproved = useCallback(() => {
    const updatedBy = {
      user_id: userData.user_id,
      username: userData.user_name,
      userfullname: userData.user_fullname,
      useremail: userData.user_email,
      user_role: userData.user_role
    }
    setIsLoadingAction(true)

    try {
      const payload = {
        approver_id: itemSelected,
        action: approvalType,
        notes: actionNotes,
        updated_by: updatedBy
      }
      mutationActionApproval.mutate(
        {
          ...payload
        },
        {
          onSuccess(data: any) {
            if (data) {
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: `Success ${approvalType === 'Approved' ? 'Approved' : 'Rejected'} RFQ`
                })
              )
              refetch()
              dataRfqDetailRefetch()
              setOpenModalApproval(!openModalApproval)
              setRowSelection({})
              setItemSelected([])
              setRfqHeaderId([])
              setRfqNumSelected('')
              setRfqNum(0)
              setGridState('detail')
              setShowPricing(false)
              setGlobalFilterDetail('')
              setShowGlobalFilterDetail(false)
              setIsLoadingAction(false)
            }
          },
          onError(err) {
            console.log('err>>response>>submit', err)
            setIsLoadingAction(false)
          }
        }
      )
    } catch (error) {
      console.log('err>>response>>submit', error)
      setIsLoadingAction(false)
    }
  }, [
    userData.user_id,
    userData.user_name,
    userData.user_fullname,
    userData.user_email,
    userData.user_role,
    itemSelected,
    approvalType,
    actionNotes,
    mutationActionApproval,
    dispatch,
    refetch,
    dataRfqDetailRefetch,
    openModalApproval
  ])

  const renderToolbar = useCallback(
    ({ table }: any) => {
      const dataFilter = data?.data?.filter((e: any) => e?.isAllowAction === true)
      let rfqId: number[] = table.getSelectedRowModel().rows.map((row: any) => row.original.approver_id)
      return (
        <Box sx={{ display: 'inline-flex' }}>
          {userData.user_role !== 'R004' && (
            <>
              <Button
                type='submit'
                color='primary'
                variant='contained'
                size='medium'
                onClick={() => {
                  toggleModalApproval()
                  setApprovalType('Approved')
                  let rfqId: number[] = table.getSelectedRowModel().rows.map((row: any) => row.original.approver_id)
                  setItemSelected(rfqId)
                }}
                disabled={dataFilter?.length === 0 || rfqId.length === 0}
                sx={{ mr: 4 }}
              >
                Approve
              </Button>
              <Button
                type='submit'
                color='error'
                variant='contained'
                size='medium'
                onClick={() => {
                  toggleModalApproval()
                  setApprovalType('Rejected')
                  let rfqId: number[] = table.getSelectedRowModel().rows.map((row: any) => row.original.approver_id)
                  setItemSelected(rfqId)
                }}
                disabled={dataFilter?.length === 0 || rfqId.length === 0}
              >
                Reject
              </Button>
            </>
          )}
        </Box>
      )
    },
    [data, userData.user_role, toggleModalApproval]
  )

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setRfqNumSelected(activeTabData?.rfqNumSelected)
      setGridState(activeTabData?.gridState)
      setRfqNum(activeTabData?.rfqNum)
      setRowSelection(activeTabData?.rowSelection)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setShowGlobalFilterDetail(activeTabData?.showGlobalFilterDetail)
      setShowGlobalFilter(activeTabData?.showGlobalFilter)
      setGlobalFilter(activeTabData?.globalFilter)
      setGlobalFilterDetail(activeTabData?.globalFilterDetail)
    }
  }, [
    activeTabData,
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
            <CardHeader title='RFQ Inbox Approval' />
            <MaterialReactTable
              columns={columns(toggleViewHistory, rfqNumSelected)}
              data={data?.data ?? []}
              initialState={{ showColumnFilters: false, density: 'compact' }}
              manualFiltering
              manualPagination
              enableStickyHeader
              enableStickyFooter
              enableRowSelection={userData.user_role === 'R004' ? false : true}
              getRowId={(row: any) => row.approver_id}
              muiSelectAllCheckboxProps={({ table }) => ({
                onChange: () => {
                  if (table?.getSelectedRowModel()?.rows?.length === 0) {
                    let object = Object.fromEntries(
                      table
                        .getRowModel()
                        .rows.filter((row: any) => row.original.isAllowAction === true)
                        .map((row: any) => {
                          return { [row.original.approver_id]: true }
                        })
                        .flatMap(Object.entries)
                    )
                    setRowSelection(object)
                  } else {
                    setRowSelection({})
                  }
                }
              })}
              muiSelectCheckboxProps={({ row }) => ({
                disabled: row.original.isAllowAction === false,
                sx: {
                  color: row.original.isAllowAction === false ? '#BDBDBD' : '',
                  cursor: row.original.isAllowAction === false ? 'default' : '',
                  opacity: row.original.isAllowAction === false ? '0.7' : '2',
                  '& .PrivateSwitchBase-input': {
                    width: 'auto',
                    height: 'auto',
                    top: 'auto',
                    left: 'auto',
                    opacity: '0.7',
                    visibility: 'hidden',

                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      background: row.original.isAllowAction === false ? '#BDBDBD' : '',
                      height: '100%',
                      width: '100%',
                      visibility: 'visible'
                    }
                  }
                }
              })}
              muiSearchTextFieldProps={() => ({
                value: globalFilter,
                onChange: (e: any) => setGlobalFilter(e.target.value),
                sx: {
                  '.MuiInputAdornment-root': {
                    display: 'none'
                  }
                }
              })}
              enableColumnFilters={false}
              enableDensityToggle={false}
              muiTableBodyRowProps={({ row, table }) => ({
                sx: {
                  '&.MuiTableRow-root.Mui-selected': {
                    backgroundColor:
                      row.original.isAllowAction === false && row.index % 2 === 0
                        ? '#ebebf4'
                        : row.original.isAllowAction === true
                        ? '#d9dbff'
                        : 'white'
                  },
                  backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                  cursor: 'pointer'
                },
                onClick: () => {
                  setTimeout(() => {
                    if (table?.getState()?.columnFilters?.length === 0) {
                      setRfqNumSelected(row.original.rfq_num_desc)
                      setRfqNum(row.original.rfq_num)
                      setGridState('detail')
                      setShowPricing(true)
                      setGlobalFilterDetail('')
                      setShowGlobalFilterDetail(false)
                    }
                  }, 100)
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
              renderTopToolbarCustomActions={renderToolbar}
              onColumnFiltersChange={setColumnFilters}
              onShowGlobalFilterChange={setShowGlobalFilter}
              onPaginationChange={setPagination}
              onSortingChange={setSorting}
              onRowSelectionChange={setRowSelection}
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
                rowSelection,
                showGlobalFilter
              }}
              muiTableContainerProps={{ sx: { maxHeight: '400px' } }}
              muiTableBodyCellProps={{ size: 'small' }}
            />
          </Card>
          <div id='handler' className='handler'></div>
          <Card id='box' className='boxRight' style={{ overflowY: 'scroll' }}>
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
        <ModalApproval
          openModal={openModalApproval}
          toggle={toggleModalApproval}
          approvalType={approvalType}
          actionNotes={(val: any) => setActionNotes(val)}
          onApprove={onActionApproved}
          isLoadingAction={isLoadingAction}
        />
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    isLoadingAction,
    toggleViewHistory,
    rfqNumSelected,
    data?.data,
    data?.totalCount,
    userData.user_role,
    isError,
    renderToolbar,
    columnFilters,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    sorting,
    rowSelection,
    showGlobalFilter,
    gridState,
    showGlobalFilterDetail,
    globalFilterDetail,
    rfqDetailApprovalList,
    showPricing,
    rfqDetailApprovalIsFetching,
    openModalApproval,
    toggleModalApproval,
    approvalType,
    onActionApproved,
    dataparams,
    theme.palette.mode
  ])

  return RenderMain
}

export default MainPage
