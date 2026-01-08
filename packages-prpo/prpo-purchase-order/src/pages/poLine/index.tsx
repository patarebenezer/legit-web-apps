import { FC, useCallback, useEffect, useMemo, useState } from 'react'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import MaterialReactTable from 'material-react-table'
import { Card, useTheme } from '@mui/material'
import columns from './column'
import { useGetListTableLines, useAddPrHeadLines, useReroutePo } from '../../hooks/prHead'
import useReziable from '../../../script'
import { FormAddPoLine, FormUpdatePrHeadLine, IFormReroute } from 'src/types'
import { useAppDispatch, useAppSelector } from 'prpo/src/hooks/useStore'
import * as Utils from '@prpo/utils'
import { CoreAuthActions } from '@prpo/auth'
import { FormAddPoLine as FormAddPoLineComp, FormEditPoLine } from 'src/components'
import { useRouter } from 'next/router'

type IProps = {
  requisitionID: string
}

const MainPage: FC<IProps> = props => {
  useReziable()
  const theme = useTheme()
  const router = useRouter()
  const mutationAddPrHeadLines = useAddPrHeadLines()
  const mutationReroute = useReroutePo()
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dispatch = useAppDispatch()

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [sorting, setSorting] = useState<SortingState>([])
  const [reset, setReset] = useState<boolean>(false)
  const [isDetail, setIsDetail] = useState<boolean>(false)
  const [isReroute, setIsReroute] = useState<boolean>(false)
  const [dataItem, setDataItem] = useState<FormUpdatePrHeadLine>()
  const [formAddState, setFormAddState] = useState<any>({})
  const [formEditState, setFormEditState] = useState<any>({})
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 20
  })
  const [poNumSelect, setPoNumSelect] = useState<any>(0)

  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.active === true).payload
  const poNumDesc = dataMultiTab?.find((o: any) => o?.active === true).title

  const dataTable = useGetListTableLines({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    id: props.requisitionID
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  // const changeStatus =
  // data?.find((o: any) => o?.po_line === dataItem?.po_line)?.str_po_status === dataItem?.str_po_status

  // console.log('dataTable', data)

  const dataparams = {
    page: poNumDesc,
    columnFilters: columnFilters,
    globalFilter: globalFilter,
    pagination: pagination,
    sorting: sorting,
    isDetail: isDetail,
    dataItem: dataItem,
    poNumSelect: poNumSelect,
    formEditState: formEditState,
    formAddState: formAddState
  }

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setColumnFilters(activeTabData?.columnFilters)
      setSorting(activeTabData?.sorting)
      setGlobalFilter(activeTabData?.globalFilter)
      setPagination(activeTabData?.pagination)
      setIsDetail(activeTabData?.isDetail)
      setDataItem(activeTabData?.dataItem)
      setPoNumSelect(activeTabData?.poNumSelect)
      setFormAddState(activeTabData?.formAddState)
      setFormEditState(activeTabData?.formEditState)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
    }
  }, [
    activeTabData,
    setPoNumSelect,
    setColumnFilters,
    setGlobalFilter,
    setShowGlobalFilter,
    setSorting,
    setPagination,
    setIsDetail,
    setDataItem,
    setFormAddState,
    setFormEditState
  ])

  useEffect(() => {
    if (data) {
      // console.log(data[0]?.po_num, data[0]?.str_po_status)
      // console.log(router.query.poId, data[0]?.po_num)
      // console.log(router.query.poId === data[0]?.po_num?.toString(), data[0]?.str_po_status === 'Ordered')

      if (router.query.poId === data[0]?.po_num?.toString() && data[0]?.str_po_status === 'Ordered') {
        const newValue = { ...activeTabData?.dataItem }
        newValue.str_po_status = 'Ordered'
        // console.log("masuk", newValue);

        setDataItem(newValue)
      }
    }
  }, [setDataItem, data])

  const onSubmitFormEditData = useCallback(
    (val: any) => {
      const payload: any = {
        po_num: val.po_num,
        po_line: val.po_line,
        remarks: val.remarks,
        item_desc: val.item_name,
        due_date: val.due_date,
        updated_by: {
          user_id: userData.user_id,
          username: userData.user_name,
          userfullname: userData.user_fullname,
          useremail: userData.user_email,
          user_role: userData.user_role
        }
      }

      // 1 - Planned
      // 2 - Ordered
      // 3 - Filled
      // 4 - Completed

      payload.po_status =
        val.str_po_status === 'Planned'
          ? 1
          : val.str_po_status === 'Ordered'
          ? 2
          : val.str_po_status === 'Filled'
          ? 3
          : 4

      mutationAddPrHeadLines.mutate(
        {
          ...payload
        },
        {
          onSuccess(data: any) {
            if (data) {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Update PO Line'
                })
              )
              refetch()
            }
            setReset(!reset)
          },
          onError(err: any) {
            console.log('err>>response>>submit', err)
          }
        }
      )
    },
    [setReset]
  )

  const toggleItemDetails = useCallback(
    (row: any) => {
      setDataItem(row)
      setIsDetail(true)
      setReset(!reset)

      dataparams.formEditState = undefined
      const newDataParams = dataparams

      if (activeTabData?.formEditState) {
        dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
      }
    },
    [dataItem, activeTabData]
  )

  const onActionReroute = useCallback((val: any) => {
    setIsReroute(true)
    const payload: IFormReroute = {
      po_num: val.po_num,
      po_line: val.po_line,
      created_by: {
        user_id: userData.user_id,
        username: userData.user_name,
        userfullname: userData.user_fullname,
        useremail: userData.user_email,
        user_role: userData.user_role
      }
    }
    mutationReroute.mutate(
      {
        ...payload
      },
      {
        onSuccess(data: any) {
          if (data) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: `Reroute to PR ${data?.data?.result?.req_num_desc} Succeeded`
              })
            )
            setIsReroute(false)
            setIsDetail(false)
            refetch()
          }
        },
        onError(err: any) {
          console.log('err>>response>>submit', err)
        }
      }
    )
  }, [])

  const RenderMain = useMemo(() => {
    return (
      <>
        <div id='wrapper' className='wrapper'>
          <Card id='box' className='boxLeft'>
            <MaterialReactTable
              columns={columns([])}
              data={data ?? []}
              initialState={{ showColumnFilters: false, density: 'compact' }}
              manualFiltering
              manualPagination
              enableStickyHeader
              enableGlobalFilter={true}
              enableColumnFilters={false}
              enableDensityToggle={false}
              enablePagination={false}
              muiTableBodyRowProps={({ row }) => ({
                sx: {
                  backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                  cursor: 'pointer'
                },
                className: row.original.po_line === poNumSelect ? 'activeRow' : '',
                hover: row.original.po_line === poNumSelect ? false : true,
                onClick: () => {
                  toggleItemDetails(row.original)
                  setPoNumSelect(row.original.po_line)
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
              muiTablePaginationProps={{
                rowsPerPageOptions: []
              }}
              positionToolbarAlertBanner='bottom'
              rowCount={10}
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
              muiTableContainerProps={{ sx: { maxHeight: '720px' } }}
              muiTableBodyCellProps={{ size: 'small' }}
            />
          </Card>
          <div id='handler' className='handler'></div>
          <Card id='box' className='boxRight'>
            <>
              {isDetail ? (
                <FormEditPoLine
                  data={dataItem}
                  masterData={[]}
                  setFormData={(val: FormAddPoLine) => onSubmitFormEditData(val)}
                  actionBack={(val: boolean) => setIsDetail(val)}
                  setForm={(val: any) => setFormEditState(val)}
                  actionReroute={(val: any) => onActionReroute(val)}
                  isReroute={isReroute}
                />
              ) : (
                <FormAddPoLineComp isReset={reset} />
              )}
            </>
          </Card>
          <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
        </div>
      </>
    )
  }, [
    isReroute,
    dataparams,
    isLoading,
    toggleItemDetails,
    isError,
    isDetail,
    setIsDetail,
    columnFilters,
    globalFilter,
    setShowGlobalFilter,
    showGlobalFilter,
    pagination,
    isFetching,
    sorting,
    theme,
    reset,
    dataItem,
    setPoNumSelect,
    poNumSelect
  ])

  return RenderMain
}

export default MainPage
