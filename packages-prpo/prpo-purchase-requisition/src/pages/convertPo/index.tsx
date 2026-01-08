import { FC, useCallback, useEffect, useMemo, useState } from 'react'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

import MaterialReactTable from 'material-react-table'
import { Box, Button, Card, CardHeader, Grid, useTheme } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { CoreAuthActions } from '@prpo/auth'
import columns from './column'

import { useConvertPo, useGetListPoHead, useGetListPrHead, useGetListTable } from '../../hooks/convertPo'

import { FormConvertPo, IListPrHead } from 'src/types'
import { FormConvertPO } from 'src/components'

import * as Utils from '@prpo/utils'
import { useAppSelector, useAppDispatch } from 'prpo/src/hooks/useStore'
import { useRouter } from 'next/router'
import { Save } from '@mui/icons-material'

type IProps = {
  requisitionId?: string
}

const MainPage: FC<IProps> = props => {
  const theme = useTheme()
  const router = useRouter()

  const mutationConvert = useConvertPo()
  const dispatch = useAppDispatch()
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Convert To PO')?.payload

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [reqNum, setReqNum] = useState<number>(0)
  const [reqNumDesc, setReqNumDesc] = useState<string>('')
  const [poNumDesc, setPoNumDesc] = useState<string>('')
  const [startingLine, setStartingLine] = useState<number>(0)
  const [endLine, setEndLine] = useState<number>(0)
  const [startingLineTemp, setStartingLineTemp] = useState<number>(0)
  const [endLineTemp, setEndLineTemp] = useState<number>(0)
  const [poType, setPoType] = useState<string>('Regular')

  const [btnProcessDisable, setBtnProcessDisable] = useState<boolean>(false)

  const dataTable = useGetListTable({
    reqNum: reqNum,
    startingLine: startingLine,
    endLine: endLine,
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const [dataConvert, setDataConvert] = useState<any>([])

  const [isFormConvert, setIsFormConvert] = useState<boolean>(true)
  const [poNum, setPoNum] = useState<number>(0)
  const [btnProcessAction, setBtnProcessAction] = useState<boolean>(false)
  const [btnDisabled, setBtnDisabled] = useState<boolean>(false)
  const [btnProcessLoading, setBtnProcessLoading] = useState<boolean>(false)
  const [rowSelection, setRowSelection] = useState<any>([])

  const { data: prHeadItem, refetch: refetchPrHead } = useGetListPrHead()
  const { data: poHeadItem, refetch: refetchPoHead } = useGetListPoHead()

  const listItem = useMemo(() => {
    return {
      prHead: prHeadItem,
      poHead: poHeadItem
    }
  }, [poHeadItem, prHeadItem])

  const onSubmitFormData = useCallback(
    (val: FormConvertPo) => {
      try {
        setBtnDisabled(false)
        setBtnProcessDisable(false)
        setReqNum(val.req_num)
        setStartingLine(val.line_from)
        setEndLine(val.line_to)
        setDataConvert([])
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [setBtnProcessDisable, setBtnDisabled, setDataConvert, setReqNum, setStartingLine, setEndLine]
  )

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setColumnFilters(activeTabData?.columnFilters)
      setGlobalFilter(activeTabData?.globalFilter)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setReqNum(activeTabData?.reqNum)
      setPoNum(activeTabData?.poNum)
      setStartingLine(activeTabData?.startingLine)
      setEndLine(activeTabData?.endLine)
      setStartingLineTemp(activeTabData?.startingLineTemp)
      setEndLineTemp(activeTabData?.endLineTemp)
      setIsFormConvert(activeTabData?.isFormConvert)
      setRowSelection(activeTabData?.rowSelection)
      setPoType(activeTabData?.poType)
      setReqNumDesc(activeTabData?.reqNumDesc)
      setPoNumDesc(activeTabData?.poNumDesc)
      setDataConvert(activeTabData?.dataConvert)
    }
    refetch()
  }, [
    activeTabData,
    setGlobalFilter,
    setColumnFilters,
    setSorting,
    setPagination,
    setReqNum,
    setStartingLine,
    setEndLine,
    setStartingLineTemp,
    setEndLineTemp,
    setIsFormConvert,
    setRowSelection,
    setPoType,
    setReqNumDesc,
    setPoNumDesc,
    setPoNum,
    setDataConvert,
    refetch
  ])

  const dataparams = useMemo(() => {
    return {
      page: 'Convert To PO',
      columnFilters: columnFilters,
      globalFilter: globalFilter,
      pagination: pagination,
      sorting: sorting,
      reqNum: reqNum,
      poNum: poNum,
      startingLine: startingLine,
      endLine: endLine,
      startingLineTemp: startingLineTemp,
      endLineTemp: endLineTemp,
      isFormConvert: isFormConvert,
      rowSelection: rowSelection,
      poType: poType,
      reqNumDesc: reqNumDesc,
      poNumDesc: poNumDesc,
      dataConvert: dataConvert
    }
  }, [
    columnFilters,
    dataConvert,
    endLine,
    endLineTemp,
    globalFilter,
    isFormConvert,
    pagination,
    poNum,
    poNumDesc,
    poType,
    reqNum,
    reqNumDesc,
    rowSelection,
    sorting,
    startingLine,
    startingLineTemp
  ])

  const toggleViewDetails = useCallback(
    (row: IListPrHead) => {
      if (row.po_num !== null) {
        const url = `/purchase-order`

        let tempTab: any = []
        let obj = dataMultiTab?.find((o: any) => o?.title === 'Convert To PO')
        let objExist = dataMultiTab?.find((o: any) => o?.title === 'PO Head')

        let maxId = Math.max.apply(
          Math,
          dataMultiTab.map((o: any) => o.id)
        )

        dataMultiTab.map((val: any) =>
          tempTab.push({
            id: val.id,
            title: val.title,
            active: val.title !== 'PO Head' ? false : true,
            link: val.link,
            payload: obj.title == val.title ? dataparams : val.payload
          })
        )

        const payloadMultitab = [
          ...tempTab,
          {
            id: maxId + 1,
            title: 'PO Head',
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
      }
    },
    [dataparams, dataMultiTab, dispatch, router]
  )

  const onProcessConvert = useCallback(
    (table: any) => {
      const today = new Date()
      const dd = String(today.getDate()).padStart(2, '0')
      const mm = String(today.getMonth() + 1).padStart(2, '0') //January is 0!
      const yyyy = today.getFullYear()
      const dateNow = yyyy + '-' + mm + '-' + dd
      setBtnProcessLoading(true)
      const updatedBy = {
        user_id: userData.user_id,
        username: userData.user_name,
        userfullname: userData.user_fullname,
        useremail: userData.user_email,
        user_role: userData.user_role
      }

      try {
        mutationConvert.mutate(
          {
            req_num: reqNum,
            po_type: poType ? poType : 'Regular',
            po_num: poNum,
            lineIds: table.getSelectedRowModel().flatRows.map((row: any) => row.original.req_line),
            line_from: startingLine,
            line_to: endLine,
            updated_by: updatedBy,
            update_date: `${dateNow}T01:00:00.217Z`
          },
          {
            onSuccess(data: any) {
              if (data) {
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Convert to PO'
                  })
                )
                refetchPoHead()
                refetchPrHead()
                refetch()
                setDataConvert(data?.data?.result)
                setPoNum(poNum)
                setBtnProcessDisable(true)
                setBtnProcessLoading(false)
                setRowSelection({})

                setStartingLineTemp(0)
                setEndLineTemp(0)
                setPoType('Regular')

                dataparams.poNum = 0
                dataparams.poNumDesc = ''
                dataparams.reqNum = 0
                dataparams.reqNumDesc = ''
                dataparams.rowSelection = {}
                dataparams.poType = 'Regular'
                dataparams.startingLine = 0
                dataparams.endLine = 0
                dataparams.startingLineTemp = 0
                dataparams.endLineTemp = 0
                if (activeTabData?.page !== undefined) {
                  dispatch(CoreAuthActions.authRemoveFormPayload(dataparams))
                }
              } else {
                setBtnProcessLoading(false)
                // setBtnProcessAction(false)
                // setBtnDisabled(true)
              }
            },
            onError(err) {
              // setBtnProcessAction(false)
              setBtnProcessLoading(false)

              setBtnProcessDisable(false)

              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        setBtnProcessDisable(false)
        setBtnProcessLoading(false)

        console.log('err>>response>>submit', error)
      }
    },
    [
      userData.user_id,
      userData.user_name,
      userData.user_fullname,
      userData.user_email,
      userData.user_role,
      mutationConvert,
      reqNum,
      poType,
      poNum,
      startingLine,
      endLine,
      dispatch,
      refetchPoHead,
      refetchPrHead,
      refetch,
      dataparams,
      activeTabData?.page
    ]
  )

  const renderToolbar = useCallback(
    ({ table }: any) => {
      return (
        <Grid container spacing={5} sx={{ p: 2 }}>
          <Grid item xs={12} sx={{ alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Button color='primary' variant='contained' onClick={() => setIsFormConvert(!isFormConvert)}>
                {isFormConvert ? 'Hide' : 'Unhide'}
              </Button>

              {!btnProcessDisable ? (
                <>
                  {btnProcessLoading ? (
                    <LoadingButton
                      sx={{ mr: 3 }}
                      loading
                      loadingPosition='start'
                      startIcon={<Save />}
                      variant='contained'
                    >
                      Process
                    </LoadingButton>
                  ) : (
                    <Button
                      color='primary'
                      variant='contained'
                      disabled={table.getSelectedRowModel().flatRows.length === 0}
                      onClick={() => {
                        onProcessConvert(table)
                        // console.log('val', val)
                      }}
                    >
                      Process
                    </Button>
                  )}
                </>
              ) : (
                <Button color='primary' variant='contained' disabled>
                  Process
                </Button>
              )}
            </Box>
          </Grid>
        </Grid>
      )
    },
    [isFormConvert, onProcessConvert, btnProcessDisable, btnProcessLoading]
  )

  console.log('dataConvert', dataConvert)
  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        {isFormConvert && (
          <Card sx={{ mb: 3 }}>
            <CardHeader title='Convert PO Form' />
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <FormConvertPO
                  setFormData={(val: any) => onSubmitFormData(val)}
                  listItem={listItem}
                  setReqNumDesc={(val: string) => setReqNumDesc(val)}
                  setPoNumDesc={(val: string) => setPoNumDesc(val)}
                  setPoNum={(val: any) => setPoNum(val)}
                  setStartingLine={(val: any) => setStartingLineTemp(val)}
                  setEndLine={(val: any) => setEndLineTemp(val)}
                  btnProcessAction={btnProcessAction}
                  btnSetDisabled={btnDisabled}
                  setPoType={(val: any) => setPoType(val)}
                  setStateDisabled={() => {
                    setBtnDisabled(false)
                    setBtnProcessAction(false)
                  }}
                />
              </Grid>
            </Grid>
          </Card>
        )}

        <Card sx={{ mb: 3 }}>
          <CardHeader title='Table List PR' />
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <MaterialReactTable
                columns={columns([])}
                data={dataConvert.length !== 0 ? dataConvert : data ? data : []} //data is undefined on first render
                initialState={{ showColumnFilters: false, density: 'compact' }}
                manualFiltering
                // manualPagination
                // manualSorting
                // enableRowNumbers
                enableStickyHeader
                enableStickyFooter
                // enableFilters={false}
                enableGlobalFilter={false}
                enableColumnFilters={false}
                enablePagination={false}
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
                renderTopToolbarCustomActions={renderToolbar}
                onColumnFiltersChange={setColumnFilters}
                onGlobalFilterChange={setGlobalFilter}
                onPaginationChange={setPagination}
                onSortingChange={setSorting}
                enableRowSelection
                onRowSelectionChange={setRowSelection}
                positionToolbarAlertBanner='bottom'
                muiSelectCheckboxProps={({ row }) => ({
                  disabled: row.original.po_num !== null,
                  sx: {
                    color: row.original.po_num !== null ? '#BDBDBD' : '',
                    cursor: row.original.po_num !== null ? 'default' : '',
                    opacity: row.original.po_num !== null ? '0.7' : '2',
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
                        background: row.original.po_num !== null ? '#BDBDBD' : '',
                        height: '100%',
                        width: '100%',
                        visibility: 'visible'
                      }
                    }
                  }
                })}
                // rowCount={data?.result?.totalCount ?? 0}
                state={{
                  columnFilters,
                  globalFilter,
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
            </Grid>
          </Grid>
        </Card>
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    isFormConvert,
    listItem,
    btnProcessAction,
    btnDisabled,
    dataConvert,
    data,
    isError,
    renderToolbar,
    columnFilters,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    sorting,
    rowSelection,
    dataparams,
    onSubmitFormData,
    theme.palette.mode,
    toggleViewDetails
  ])

  return RenderMain
}

export default MainPage
