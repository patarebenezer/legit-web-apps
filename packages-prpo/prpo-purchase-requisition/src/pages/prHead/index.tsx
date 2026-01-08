import { FC, useCallback, useEffect, useMemo, useState } from 'react'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import MaterialReactTable from 'material-react-table'
import { Button, Card, Grid, styled, useTheme } from '@mui/material'
import columns from './column'
import { useGetListTableHead, useAddPrHead } from '../../hooks/prHead'
import useReziable from '../../../script'
import { FormAddPrHead as IFormAddPrHead, IListPrHead } from 'src/types'
import * as Utils from '@prpo/utils'
import { CoreAuthActions } from '@prpo/auth'
import { FormAddPrHead, FormEditPrHead } from 'src/components'
import { useAppDispatch, useAppSelector } from 'prpo/src/hooks/useStore'
import moment from 'moment'
import { CardProps } from 'reactstrap'

const CardLeftWrapper = styled(Card)<CardProps>(({ theme }) => ({
  width: '25%',
  [theme.breakpoints.down('lg')]: {
    width: '100%'
  }
}))

const MainPage: FC<{}> = () => {
  useReziable()
  const theme = useTheme()
  const mutationAddPrHead = useAddPrHead()
  const dispatch = useAppDispatch()
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'PR Head')?.payload

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [sorting, setSorting] = useState<SortingState>([])

  const [reset, setReset] = useState<boolean>(false)
  const [isDetail, setIsDetail] = useState<boolean>(false)
  const [dataItem, setDataItem] = useState<IListPrHead | {}>({})
  const [reqNumSelect, setReqNumSelect] = useState<any>(0)

  const [reqSource, setReqSource] = useState<any>(' ')

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 100
  })

  const dataTable = useGetListTableHead({
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setReqNumSelect(activeTabData?.reqNumSelect)
      setColumnFilters(activeTabData?.columnFilters)
      setGlobalFilter(activeTabData?.globalFilter)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setIsDetail(activeTabData?.isDetail)
      setDataItem(activeTabData?.dataItem)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
    }
  }, [
    activeTabData,
    setReqNumSelect,
    setColumnFilters,
    setSorting,
    setPagination,
    setIsDetail,
    setDataItem,
    setShowGlobalFilter
  ])

  const dataparams = {
    page: 'PR Head',
    columnFilters: columnFilters,
    pagination: pagination,
    sorting: sorting,
    reqNumSelect: reqNumSelect,
    isDetail: isDetail,
    dataItem: dataItem,
    req_source: reqSource,
    globalFilter: globalFilter
  }

  const onSubmitFormData = useCallback(
    (val: IFormAddPrHead) => {
      val.created_by = {
        user_id: userData.user_id,
        username: userData.user_name,
        userfullname: userData.user_fullname,
        useremail: userData.user_email,
        user_role: userData.user_role
      }
      val.req_source = val.req_source
      val.site_code = userData.user_whse.default_site_code
      val.warehouse = userData.user_whse.default_whse_code
      val.date = moment(new Date()).format('YYYY-MM-DD')
      try {
        // setIsLoadingModalUser(true)
        setIsDetail(true)
        mutationAddPrHead.mutate(
          {
            ...val
          },
          {
            onSuccess(data: any) {
              if (data) {
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add PR Head'
                  })
                )
                refetch()
                setReset(true)
                setIsDetail(false)
                setReqSource(' ')

                dataparams.req_source = undefined
                const newDataParams = dataparams

                if (activeTabData?.req_source) {
                  dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
                }
              } else {
                setReset(false)
              }
            },
            onError(err) {
              console.log('err>>response>>submit', err)
            }
          }
        )
        // console.log('val', val)
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [dispatch, mutationAddPrHead, reset, refetch, dataparams, activeTabData, setReqSource]
  )

  const onUpdateFormData = useCallback(
    (val: IFormAddPrHead) => {
      val.created_by = {
        user_id: userData.user_id,
        username: userData.user_name,
        userfullname: userData.user_fullname,
        useremail: userData.user_email,
        user_role: userData.user_role
      }
      val.req_source = val.req_source?.split(' - ')[0]
      try {
        console.log('err>>response>>update', val)
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [dispatch, mutationAddPrHead, reset, refetch]
  )

  const toggleItemDetails = useCallback(
    (row: IListPrHead) => {
      setDataItem(row)
      setIsDetail(true)
    },
    [dataItem]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Grid container spacing={1}>
        <Grid item xs={3}>
          <Button
            color='primary'
            onClick={() => {
              setIsDetail(false)
              setReqNumSelect(0)
            }}
            variant='contained'
          >
            Add
          </Button>
        </Grid>
      </Grid>
    )
  }, [refetch, setIsDetail, setReqNumSelect])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <div id='wrapper' className='wrapper'>
          <CardLeftWrapper id='box' className='boxLeft'>
            <MaterialReactTable
              columns={columns(data)}
              data={data?.data ?? []} //data is undefined on first render
              initialState={{
                showColumnFilters: false,
                density: 'compact'
              }}
              manualFiltering
              manualPagination
              enableStickyHeader
              enableStickyFooter
              enableGlobalFilter={true}
              enableColumnFilters={false}
              enableDensityToggle={false}
              muiTableBodyRowProps={({ row }) => ({
                sx: {
                  backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                  cursor: 'pointer'
                },
                className: row.original.req_num === reqNumSelect ? 'activeRow' : '',
                hover: row.original.req_num === reqNumSelect ? false : true,
                onClick: () => {
                  toggleItemDetails(row.original)
                  setReqNumSelect(row.original.req_num)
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
              onShowGlobalFilterChange={setShowGlobalFilter}
              onPaginationChange={setPagination}
              onSortingChange={setSorting}
              enableRowSelection={false}
              positionToolbarAlertBanner='bottom'
              rowCount={data?.totalCount ?? 0}
              state={{
                columnFilters,
                isLoading,
                pagination,
                showAlertBanner: isError,
                showProgressBars: isFetching,
                sorting,
                globalFilter,
                showGlobalFilter
              }}
              muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
              muiTableBodyCellProps={{ size: 'small' }}
            />
          </CardLeftWrapper>
          <div id='handler' className='handler'></div>
          <Card id='box' className='boxRight'>
            {isDetail ? (
              <FormEditPrHead
                data={dataItem}
                setFormData={(val: IFormAddPrHead) => onUpdateFormData(val)}
                actionBack={(val: boolean) => {
                  setIsDetail(val)
                  setReqNumSelect(0)
                }}
                dataParams={dataparams}
              />
            ) : (
              <FormAddPrHead
                isReset={reset}
                setFormData={(val: IFormAddPrHead) => onSubmitFormData(val)}
                setReqSource={val => setReqSource(val)}
              />
            )}
          </Card>
        </div>
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    isLoading,
    toggleItemDetails,
    setReqNumSelect,
    setReqSource,
    reqNumSelect,
    dataparams,
    data,
    // data?.totalRows,
    data?.totalCount,
    showGlobalFilter,
    isError,
    isDetail,
    setIsDetail,
    renderToolbar,
    columnFilters,
    showGlobalFilter,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    theme,
    reset,
    dataItem
  ])

  return RenderMain
}

export default MainPage
