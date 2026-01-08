import { FC, useCallback, useMemo, useState, useEffect } from 'react'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

import MaterialReactTable from 'material-react-table'
import { Box, Button, Card, CardHeader, Grid, useTheme } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'
import { useAddRfq, useCreateRfq, useGetItemPrHead, useGetItemRfq, useGetRfqByPrHead } from '../../hooks/rfqGenerate'
import columns from './column'

import { FormCreateRfq as IFormCreateRfq } from 'src/types'

import { CoreAuthActions } from '@prpo/auth'
import { RfqGenerateField } from 'src/components'
import { useAppSelector, useAppDispatch } from 'prpo/src/hooks/useStore'

import * as Utils from '@prpo/utils'
import { useRouter } from 'next/router'

type IProps = {
  requisitionId?: string
}

const MainPage: FC<IProps> = props => {
  const { requisitionId } = props
  const router = useRouter()

  const theme = useTheme()
  const dispatch = useAppDispatch()
  const mutationCreateRfq = useCreateRfq()
  const mutationAddRfq = useAddRfq()
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const userMenu = useAppSelector((state: any) => state.auth?.userData?.user_menu)
  const nameMenuParent = userMenu?.find((o: any) => o.menu_id === 16)?.sub_menu
  const nameMenuChild = nameMenuParent?.find((o: any) => o.menu_id === 23)?.menu_name
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === nameMenuChild)?.payload

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 100
  })

  const [isGenerate, setIsGenerate] = useState<boolean>(true)
  const [btnCommitAction, setBtnCommitAction] = useState<boolean>(false)
  const [valueSearchLines, setValueSearchLines] = useState<string>('0')
  const [actionClearData, setActionClearData] = useState<boolean>(false)
  const [rowSelection, setRowSelection] = useState<any>([])
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [loadGlobalFilter, setLoadGlobalFilter] = useState<string>('')

  const [rfqNumTemp, setRfqNumTemp] = useState<number>(0)
  const [startLine, setStartLine] = useState<number>(0)
  const [endLine, setEndLine] = useState<number>(0)
  const [reqNumDesc, setReqNumDesc] = useState<string>('')
  const [rfqNumDesc, setRfqNumDesc] = useState<string>('')
  const [btnPreview, setBtnPreview] = useState<boolean>(false)

  const { data: listRfq, refetch: listRfqRefetch } = useGetItemRfq()

  const dataTableGetRfqByPrhead = useGetRfqByPrHead({
    reqId: Number(valueSearchLines),
    startLine: startLine,
    endLine: endLine,
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data: dataRfqLine, refetch: listRfqLineRefetch, isError, isFetching, isLoading } = dataTableGetRfqByPrhead
  const { data: dataPrHead } = useGetItemPrHead()

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setColumnFilters(activeTabData?.columnFilters)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setGlobalFilter(activeTabData?.globalFilter)
      setRowSelection(activeTabData?.rowSelection)
      setRfqNumTemp(activeTabData?.rfqNumTemp)
      setIsGenerate(activeTabData?.isGenerate)
      setRfqNumDesc(activeTabData?.rfqNumDesc)
      setReqNumDesc(activeTabData?.reqNumDesc)
      setActionClearData(activeTabData?.actionClearData)
      setBtnPreview(activeTabData?.btnPreview)
      setValueSearchLines(activeTabData?.valueSearchLines)
      setStartLine(activeTabData?.startLine)
      setEndLine(activeTabData?.endLine)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
      setLoadGlobalFilter(activeTabData?.globalFilter)
    }
    listRfqLineRefetch()
  }, [activeTabData, setColumnFilters, setSorting, setPagination, listRfqLineRefetch])

  const listItem = {
    rfqItem: listRfq,
    prHeadList: dataPrHead
  }

  const dataparams = useMemo(() => {
    return {
      page: nameMenuChild,
      columnFilters: columnFilters,
      pagination: pagination,
      sorting: sorting,
      globalFilter: globalFilter,
      rowSelection: rowSelection,
      rfqNumTemp: rfqNumTemp,
      isGenerate: isGenerate,
      rfqNumDesc: rfqNumDesc,
      reqNumDesc: reqNumDesc,
      actionClearData: actionClearData,
      btnPreview: btnPreview,
      valueSearchLines: valueSearchLines,
      startLine: startLine,
      endLine: endLine
    }
  }, [
    actionClearData,
    btnPreview,
    columnFilters,
    endLine,
    globalFilter,
    isGenerate,
    nameMenuChild,
    pagination,
    reqNumDesc,
    rfqNumDesc,
    rfqNumTemp,
    rowSelection,
    sorting,
    startLine,
    valueSearchLines
  ])

  const toggleViewDetails = useCallback(
    (row: any) => {
      const url = `/${router.locale}/rfq/generate/lines/${row.rfq_num}?rfq=${row.rfq_num_desc}`

      let tempTab: any = []
      let obj = dataMultiTab?.find((o: any) => o?.title === nameMenuChild)
      let objExist = dataMultiTab?.find((o: any) => o?.title === `RFQ Line - ${row.rfq_num_desc}`)

      let maxId = Math.max.apply(
        Math,
        dataMultiTab.map((o: any) => o.id)
      )

      dataMultiTab.map((val: any) =>
        tempTab.push({
          id: val.id,
          title: val.title,
          active: val.title !== `RFQ Line - ${row.rfq_num_desc}` ? false : true,
          link: val.link,
          payload: obj.title === val.title ? dataparams : val.payload
        })
      )

      const payloadMultitab = [
        ...tempTab,
        {
          id: maxId + 1,
          title: `RFQ Line - ${row.rfq_num_desc}`,
          link: url,
          active: true,
          payload: {}
        }
      ]

      dispatch(CoreAuthActions.authSetMultiTab(objExist === undefined ? payloadMultitab : tempTab))

      router.push(url)

      // window.open(`/${router.locale}/rfq/generate/lines/${row.rfq_num}?rfq=${row.rfq_num_desc}`, '_blank')
    },
    [dataMultiTab, dataparams, dispatch, router]
  )
  const renderToolbar = useCallback(
    ({ table }: any) => {
      const today = new Date()
      const dd = String(today.getDate()).padStart(2, '0')
      const mm = String(today.getMonth() + 1).padStart(2, '0') //January is 0!
      const yyyy = today.getFullYear()
      const dateNow = yyyy + '-' + mm + '-' + dd
      const val = {
        created_by: {
          user_id: userData.user_id,
          username: userData.user_name,
          userfullname: userData.user_fullname,
          useremail: userData.user_email,
          user_role: userData.user_role
        },
        rfq_num: rfqNumTemp,
        req_num: valueSearchLines,
        list_line: table.getSelectedRowModel().flatRows.map((row: any) => row.original.req_line),
        due_date: dateNow,
        site_code: userData.user_whse.default_site_code
      }
      return (
        <Grid container spacing={5} sx={{ p: 2 }}>
          <Grid item xs={12} sx={{ alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Button
                id='rfq_generate_hide_unhide'
                color='primary'
                variant='contained'
                onClick={() => {
                  setIsGenerate(!isGenerate)
                  setRfqNumDesc('')
                  setReqNumDesc('')
                }}
              >
                {isGenerate ? 'Hide' : 'Unhide'}
              </Button>

              {!btnCommitAction ? (
                <Button
                  id='rfq_generate_commit'
                  color='primary'
                  variant='contained'
                  disabled={table.getSelectedRowModel().flatRows.length === 0}
                  onClick={() => {
                    onSubmitFormData(val)
                    // console.log('val', val)
                  }}
                >
                  Commit
                </Button>
              ) : (
                <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                  Commit
                </LoadingButton>
              )}
            </Box>
          </Grid>
        </Grid>
      )
    },
    [
      userData.user_id,
      userData.user_name,
      userData.user_fullname,
      userData.user_email,
      userData.user_role,
      userData.user_whse.default_site_code,
      rfqNumTemp,
      valueSearchLines,
      isGenerate,
      btnCommitAction
    ]
  )

  const onSubmitFormData = useCallback(
    (val: IFormCreateRfq) => {
      try {
        setBtnCommitAction(true)
        if (rfqNumTemp === 0) {
          mutationCreateRfq.mutate(
            {
              ...val
            },
            {
              onSuccess(data: any) {
                if (data === undefined) {
                  setBtnCommitAction(false)
                }
                if (data) {
                  //set notif success and middleware listen this event
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Create RFQ'
                    })
                  )
                  setBtnCommitAction(false)
                  listRfqRefetch()
                  listRfqLineRefetch()
                  setRowSelection({})
                }
              },
              onError(err) {
                setBtnCommitAction(false)
                console.log('err>>response>>submit', err)
              }
            }
          )
        } else {
          setBtnCommitAction(true)
          mutationAddRfq.mutate(
            {
              ...val
            },
            {
              onSuccess(data: any) {
                if (data === undefined) {
                  setBtnCommitAction(false)
                }
                if (data) {
                  //set notif success and middleware listen this event
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Add RFQ'
                    })
                  )
                  setBtnCommitAction(false)
                  listRfqRefetch()
                  listRfqLineRefetch()
                  setRowSelection({})
                }
              },
              onError(err) {
                setBtnCommitAction(false)
                console.log('err>>response>>submit', err)
              }
            }
          )
        }
      } catch (error) {
        setBtnCommitAction(false)
        console.log('err>>response>>submit', error)
      }
    },
    [rfqNumTemp, mutationCreateRfq, dispatch, listRfqRefetch, listRfqLineRefetch, mutationAddRfq]
  )

  useEffect(() => {
    if ((globalFilter === undefined || globalFilter === '') && loadGlobalFilter !== '' && showGlobalFilter) {
      setGlobalFilter('')
      if (activeTabData?.globalFilter) {
        dispatch(CoreAuthActions.authRemoveFormPayload(dataparams))
      }
    }
  }, [activeTabData?.globalFilter, dataparams, dispatch, globalFilter, loadGlobalFilter, showGlobalFilter])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        {isGenerate && (
          <Card sx={{ mb: 3 }}>
            <CardHeader title='RFQ Generation From Requisitions' />
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <RfqGenerateField
                  valueSearchLine={valueSearchLines}
                  reqNumDesc={reqNumDesc}
                  rfqNumDesc={rfqNumDesc}
                  startLine={startLine}
                  endLine={endLine}
                  btnPreview={btnPreview}
                  setRfqNumDesc={(val: any) => {
                    setRfqNumDesc(val)
                    setRowSelection([])
                  }}
                  setReqNumDesc={(val: any) => {
                    setReqNumDesc(val)
                    setRowSelection([])
                  }}
                  setFormData={(val: any) => onSubmitFormData(val)}
                  requisitionId={router?.query?.req?.toString()}
                  listItem={listItem}
                  searchReqId={(val: any) => setValueSearchLines(val)}
                  setRfqNum={(val: any) => setRfqNumTemp(val)}
                  btnCommitAction={btnCommitAction}
                  setStartLine={(val: any) => setStartLine(val)}
                  setEndLine={(val: any) => setEndLine(val)}
                  setClearData={(val: any) => setActionClearData(val)}
                  setBtnPreview={(val: any) => setBtnPreview(val)}
                />
              </Grid>
            </Grid>
          </Card>
        )}
        <Card sx={{ mb: 3 }}>
          <CardHeader title='Table List RFQ Generation' />
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <MaterialReactTable
                columns={columns()}
                data={actionClearData ? (dataRfqLine?.data === undefined ? [] : dataRfqLine?.data) : []}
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
                  onClick: () => row.original.rfq_num !== null && toggleViewDetails(row.original)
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
                onGlobalFilterChange={setGlobalFilter}
                onPaginationChange={setPagination}
                onSortingChange={setSorting}
                onShowGlobalFilterChange={setShowGlobalFilter}
                enableRowSelection
                onRowSelectionChange={setRowSelection}
                positionToolbarAlertBanner='bottom'
                rowCount={dataRfqLine?.totalCount ?? 0}
                state={{
                  columnFilters,
                  globalFilter: activeTabData?.globalFilter ? activeTabData?.globalFilter : globalFilter,
                  isLoading,
                  pagination,
                  showAlertBanner: isError,
                  showProgressBars: isFetching,
                  sorting,
                  rowSelection,
                  showGlobalFilter
                }}
                muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                muiTableBodyCellProps={{ size: 'small' }}
              />
            </Grid>
          </Grid>
        </Card>
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    isGenerate,
    valueSearchLines,
    reqNumDesc,
    rfqNumDesc,
    startLine,
    endLine,
    btnPreview,
    router?.query?.req,
    listItem,
    btnCommitAction,
    actionClearData,
    dataRfqLine?.data,
    dataRfqLine?.totalCount,
    isError,
    renderToolbar,
    columnFilters,
    activeTabData?.globalFilter,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    sorting,
    rowSelection,
    showGlobalFilter,
    dataparams,
    onSubmitFormData,
    theme.palette.mode,
    toggleViewDetails
  ])

  return RenderMain
}

export default MainPage
