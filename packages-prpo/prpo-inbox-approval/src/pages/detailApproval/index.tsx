import { FC, useCallback, useMemo, useState, useEffect } from 'react'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import MaterialReactTable from 'material-react-table'
import { Box, Button, Card, CardHeader, Grid, useTheme } from '@mui/material'

import columnsManagerPurch from './columnManagerPurch'
import {
  useActionApproval,
  useActionApprovalUser,
  useGetListTable,
  useGetDetailAttachment
} from '../../hooks/detailApproval'
import { useAppSelector, useAppDispatch } from 'prpo/src/hooks/useStore'
import { ModalNotes, ModalSubmit, ModalAttachment } from 'src/components'
import useReziable from '../../../script'
import * as Utils from '@prpo/utils'
import { useRouter } from 'next/router'
import { CoreAuthActions } from '@prpo/auth'

type IProps = {
  requisitionId: string
}

const MainPage: FC<IProps> = props => {
  const { requisitionId } = props

  useReziable()
  const theme = useTheme()
  const router = useRouter()

  const mutationActionApproval = useActionApproval()
  const mutationActionApprovalUser = useActionApprovalUser()

  const dispatch = useAppDispatch()
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === `Inbox Approval ${router.query.req}`)?.payload
  const currentTab = dataMultiTab?.find((o: any) => o?.title === `Inbox Approval ${router.query.req}`)
  const index = dataMultiTab?.findIndex((o: any) => {
    return o?.id === currentTab?.id
  })
  const indexOfObject = dataMultiTab?.find((o: any, idx: number) => {
    return index !== dataMultiTab?.length - 1 ? idx === index + 1 : idx === index - 1
  })

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [sorting, setSorting] = useState<SortingState>([])
  const [itemSelected, setItemSelected] = useState<any>([])
  const [itemRow, setItemRow] = useState<any>({})
  const [modalType, setModalType] = useState<string>('0')

  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const [openModalNotes, setOpenModalNotes] = useState<boolean>(false)
  const [openModalAttachment, setOpenModalAttachment] = useState<boolean>(false)
  const [rowSelection, setRowSelection] = useState<any>([])
  const [id, setId] = useState<number>(0)
  const [btnLoadingProcess, setBtnLoadingProcess] = useState<any>(false)

  const toggleModalAdd = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 100
  })

  const { data: allData, refetch: refetchAttachment } = useGetDetailAttachment(id)

  const dataTable = useGetListTable({
    userRole: userData?.user_role,
    userId: userData?.user_id,
    stageApproval: router.query.stage_approval?.toString(),
    requisitionId: router.query.req_num,
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data: outstandingLine, isError, isFetching, isLoading, refetch } = dataTable

  // console.log('data', data?.result?.)
  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setColumnFilters(activeTabData?.columnFilters)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setRowSelection(activeTabData?.rowSelection)
      setGlobalFilter(activeTabData?.globalFilter)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
      refetch()
      refetchAttachment()
    }
  }, [
    activeTabData,
    setColumnFilters,
    setShowGlobalFilter,
    setGlobalFilter,
    setSorting,
    setPagination,
    refetch,
    refetchAttachment
  ])

  const dataparams = {
    page: `Inbox Approval ${router.query.req}`,
    columnFilters: columnFilters,
    pagination: pagination,
    sorting: sorting,
    rowSelection: rowSelection,
    globalFilter: globalFilter
  }

  const toggleViewNotes = useCallback(
    (row: any) => {
      setOpenModalNotes(!openModalNotes)
      setItemRow(row)
    },
    [openModalNotes, setItemRow]
  )
  const toggleViewAttachment = useCallback(() => {
    setOpenModalAttachment(!openModalAttachment)
  }, [openModalAttachment])

  const toggleViewTableAttachment = useCallback(
    (row: any) => {
      setOpenModalAttachment(!openModalAttachment)
      setItemRow(row)
      setId(row.detail_id)
      refetchAttachment()
    },
    [openModalAttachment, refetchAttachment]
  )

  const renderToolbar = useCallback(
    ({ table }: any) => {
      return (
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Button
                id='inbox_approval_detail_approve'
                color='primary'
                variant='contained'
                sx={{ ml: 3 }}
                disabled={table.getSelectedRowModel().flatRows.length === 0}
                onClick={() => {
                  setItemSelected(table.getSelectedRowModel().flatRows.map((row: any) => row.original)),
                    setOpenModalAdd(!openModalAdd),
                    setModalType('1')
                }}
              >
                Approve
              </Button>
              <Button
                id='inbox_approval_detail_reject'
                color='error'
                variant='contained'
                sx={{ ml: 3 }}
                disabled={table.getSelectedRowModel().flatRows.length === 0}
                onClick={() => {
                  setItemSelected(table.getSelectedRowModel().flatRows.map((row: any) => row.original)),
                    setOpenModalAdd(!openModalAdd),
                    setModalType('2')
                }}
              >
                Reject
              </Button>
            </Box>
          </Grid>
        </Grid>
      )
    },
    [itemSelected, openModalAdd, modalType]
  )

  const onActionApprove = useCallback(() => {
    const updatedBy = {
      user_id: userData.user_id,
      username: userData.user_name,
      userfullname: userData.user_fullname,
      useremail: userData.user_email,
      user_role: userData.user_role
    }

    try {
      setBtnLoadingProcess(true)
      let lineIdsUser: number[] = []
      let lineIdsPurchase: number[] = []
      itemSelected.filter((o: any) => o.approval_type === 1).map((i: any) => lineIdsUser.push(i.req_line))
      itemSelected.filter((o: any) => o.approval_type === 2).map((i: any) => lineIdsPurchase.push(i.req_line))

      if (lineIdsUser.length) {
        mutationActionApprovalUser.mutate(
          {
            actionType: 1,
            req_num: Number(router.query.req_num),
            lineIds: lineIdsUser,
            updated_by: updatedBy,
            update_date: '2023-01-22T22:17:53.778Z'
          },
          {
            onSuccess(data: any) {
              if (data) {
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Approve Lines'
                  })
                )
                refetch()
                setOpenModalAdd(!openModalAdd)
                setRowSelection({})
                setBtnLoadingProcess(false)

                if (lineIdsUser.length === outstandingLine?.result?.data?.length) {
                  router.push(indexOfObject.link)
                  dispatch(CoreAuthActions.authRemoveTab(currentTab))
                }
              }
            },
            onError(err) {
              setBtnLoadingProcess(false)
              console.log('err>>response>>submit', err)
            }
          }
        )
      } else {
        mutationActionApproval.mutate(
          {
            actionType: 1,
            req_num: Number(router.query.req_num),
            lineIds: lineIdsPurchase,
            updated_by: updatedBy,
            update_date: '2023-01-22T22:17:53.778Z'
          },
          {
            onSuccess(data: any) {
              if (data) {
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Approve Lines'
                  })
                )
                refetch()
                setOpenModalAdd(!openModalAdd)
                setRowSelection({})
                setBtnLoadingProcess(false)
                if (lineIdsPurchase.length === outstandingLine?.result?.data?.length) {
                  router.push(indexOfObject.link)
                  dispatch(CoreAuthActions.authRemoveTab(currentTab))
                }
              }
            },
            onError(err) {
              setBtnLoadingProcess(false)
              console.log('err>>response>>submit', err)
            }
          }
        )
      }
      // setIsLoadingModalUser(true)
    } catch (error) {
      setBtnLoadingProcess(false)
      console.log('err>>response>>submit', error)
    }
  }, [
    dispatch,
    mutationActionApproval,
    refetch,
    openModalAdd,
    setRowSelection,
    setBtnLoadingProcess,
    router.query.req_num,
    outstandingLine?.result?.data
  ])

  const onActionReject = useCallback(() => {
    const updatedBy = {
      user_id: userData.user_id,
      username: userData.user_name,
      userfullname: userData.user_fullname,
      useremail: userData.user_email,
      user_role: userData.user_role
    }

    try {
      setBtnLoadingProcess(true)
      let lineIdsUser: number[] = []
      let lineIdsPurchase: number[] = []
      itemSelected.filter((o: any) => o.approval_type === 1).map((i: any) => lineIdsUser.push(i.req_line))
      itemSelected.filter((o: any) => o.approval_type === 2).map((i: any) => lineIdsPurchase.push(i.req_line))

      if (lineIdsUser.length) {
        mutationActionApprovalUser.mutate(
          {
            actionType: 2,
            req_num: Number(router.query.req_num),
            lineIds: lineIdsUser,
            updated_by: updatedBy,
            update_date: '2023-01-22T22:17:53.778Z'
          },
          {
            onSuccess(data: any) {
              if (data) {
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Reject Lines'
                  })
                )
                refetch()
                setOpenModalAdd(!openModalAdd)
                setRowSelection({})
                setBtnLoadingProcess(false)
                if (lineIdsUser.length === outstandingLine?.result?.data?.length) {
                  router.push(indexOfObject.link)
                  dispatch(CoreAuthActions.authRemoveTab(currentTab))
                }
              }
            },
            onError(err) {
              setBtnLoadingProcess(false)
              console.log('err>>response>>submit', err)
            }
          }
        )
      } else {
        mutationActionApproval.mutate(
          {
            actionType: 2,
            req_num: Number(router.query.req_num),
            lineIds: lineIdsPurchase,
            updated_by: updatedBy,
            update_date: '2023-01-22T22:17:53.778Z'
          },
          {
            onSuccess(data: any) {
              if (data) {
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Reject Lines'
                  })
                )
                refetch()
                setOpenModalAdd(!openModalAdd)
                setRowSelection({})
                setBtnLoadingProcess(false)
                if (lineIdsPurchase.length === outstandingLine?.result?.data?.length) {
                  router.push(indexOfObject.link)
                  dispatch(CoreAuthActions.authRemoveTab(currentTab))
                }
              }
            },
            onError(err) {
              setBtnLoadingProcess(false)

              console.log('err>>response>>submit', err)
            }
          }
        )
      }
      // setIsLoadingModalUser(true)
    } catch (error) {
      setBtnLoadingProcess(false)

      console.log('err>>response>>submit', error)
    }
  }, [
    dispatch,
    mutationActionApproval,
    refetch,
    openModalAdd,
    setRowSelection,
    setBtnLoadingProcess,
    router.query.req_num
  ])

  useEffect(() => {
    refetchAttachment()
  }, [id])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <CardHeader title='Outstanding Approval Lines' />
          <MaterialReactTable
            columns={columnsManagerPurch(toggleViewNotes, toggleViewTableAttachment, outstandingLine?.result)}
            data={outstandingLine?.result?.data ?? []} //data is undefined on first render
            initialState={{ columnVisibility: { detail_id: false }, showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            // manualSorting
            // enableRowNumbers
            // enableFilters={false}
            enableStickyHeader
            enableStickyFooter
            enableGlobalFilter={true}
            enableColumnFilters={false}
            muiTableHeadProps={() => ({
              sx: {
                textTransform: 'none'
              }
            })}
            muiTableBodyRowProps={({ row }) => ({
              sx: {
                backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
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
            muiSearchTextFieldProps={() => ({
              value: globalFilter,
              onChange: (e: any) => setGlobalFilter(e.target.value),
              sx: {
                '.MuiInputAdornment-root': {
                  display: 'none'
                }
              }
            })}
            renderTopToolbarCustomActions={renderToolbar}
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={setGlobalFilter}
            onPaginationChange={setPagination}
            onSortingChange={setSorting}
            enableRowSelection
            onRowSelectionChange={setRowSelection}
            onShowGlobalFilterChange={setShowGlobalFilter}
            positionToolbarAlertBanner='bottom'
            rowCount={outstandingLine?.result?.totalCount ?? 0}
            state={{
              columnFilters,
              globalFilter,
              showGlobalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting,
              rowSelection
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
            muiTableBodyCellProps={{ size: 'small' }}
          />
        </Card>
        <ModalSubmit
          openModal={openModalAdd}
          toggle={toggleModalAdd}
          actionApprove={onActionApprove}
          actionReject={onActionReject}
          modalType={modalType}
          btnProcessLoading={btnLoadingProcess}
        />
        <ModalNotes openModal={openModalNotes} toggle={toggleViewNotes} row={itemRow} setFormData={(val: any) => {}} />
        <ModalAttachment
          openModal={openModalAttachment}
          toggle={toggleViewAttachment}
          row={itemRow}
          listDataAttachment={allData ?? []}
        />
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    toggleViewNotes,
    toggleViewAttachment,
    // data?.result,
    outstandingLine,
    isError,
    renderToolbar,
    columnFilters,
    globalFilter,
    showGlobalFilter,
    isLoading,
    pagination,
    isFetching,
    sorting,
    rowSelection,
    openModalAdd,
    toggleModalAdd,
    onActionApprove,
    onActionReject,
    modalType,
    openModalNotes,
    itemRow,
    openModalAttachment,
    theme.palette.mode,
    btnLoadingProcess
  ])

  return RenderMain
}

export default MainPage
