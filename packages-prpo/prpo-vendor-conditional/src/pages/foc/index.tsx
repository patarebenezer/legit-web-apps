import { FC, useCallback, useEffect, useMemo, useState } from 'react'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import MaterialReactTable from 'material-react-table'
import { Box, Card, CircularProgress, styled, useTheme, Grid, Button } from '@mui/material'
import columns from './column'
import { useGetListTable, useCreateFoc, useUpdateFoc, useDeleteFoc } from 'src/hooks/foc'
import { useGetListVendor } from 'src/hooks/multipleQuantity'
import useReziable from '../../../script'
// import { FormAddPrHead as IFormAddPrHead, IListPrHead } from 'src/types'
import * as Utils from '@prpo/utils'
import { CoreAuthActions } from '@prpo/auth'
import { FormAddFoc, FormEditFoc } from 'src/components'
import { useAppDispatch, useAppSelector } from 'prpo/src/hooks/useStore'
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
  const mutationCreate = useCreateFoc()
  const mutationUpdate = useUpdateFoc()
  const mutationDelete = useDeleteFoc()
  const dispatch = useAppDispatch()
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Free of Charge')?.payload

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [sorting, setSorting] = useState<SortingState>([])

  const [reset, setReset] = useState<boolean>(false)
  const [isDetail, setIsDetail] = useState<boolean>(false)
  const [dataItem, setDataItem] = useState<any | {}>({})
  const [reqNumSelect, setReqNumSelect] = useState<any>(0)
  const [valueItemSearch, setValueItemSearch] = useState<string>('')
  const [formAddReset, setFormAddReset] = useState<boolean>(false)
  const [formAddState, setFormAddState] = useState<any>({})
  const [formEditState, setFormEditState] = useState<any>({})
  const [btnSaveAction, setBtnSaveAction] = useState<boolean>(false)
  const [reqSource, setReqSource] = useState<any>(' ')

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
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const getListVendor = useGetListVendor()
  const { data: listVendor } = getListVendor

  // const getListItem = useGetListItem(valueItemSearch)
  // const { data: listItem } = getListItem

  useEffect(() => {
    if (activeTabData?.page !== undefined && activeTabData?.formEditState !== undefined) {
      setReqNumSelect(activeTabData?.reqNumSelect)
      setColumnFilters(activeTabData?.columnFilters)
      setGlobalFilter(activeTabData?.globalFilter)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setIsDetail(activeTabData?.isDetail)
      setDataItem(activeTabData?.dataItem)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
      setFormAddState(activeTabData?.formAddState)
      setFormEditState(activeTabData?.formEditState)
    }
  }, [
    activeTabData,
    setReqNumSelect,
    setColumnFilters,
    setSorting,
    setPagination,
    setIsDetail,
    setDataItem,
    setShowGlobalFilter,
    setFormAddState,
    setFormEditState
  ])

  const dataparams = {
    page: 'Free of Charge',
    columnFilters: columnFilters,
    pagination: pagination,
    sorting: sorting,
    reqNumSelect: reqNumSelect,
    isDetail: isDetail,
    dataItem: dataItem,
    req_source: reqSource,
    globalFilter: globalFilter,
    formAddState: formAddState,
    formEditState: formEditState
  }

  const renderToolbar = useCallback(() => {
    return (
      <Grid container spacing={1}>
        <Grid item xs={3}>
          <Button
            color='primary'
            onClick={() => {
              setIsDetail(false)
              setFormAddReset(false)
              setReqNumSelect('')

              dataparams.formAddState = undefined
              const newDataParams = dataparams

              if (activeTabData?.formAddState) {
                setFormAddReset(true)
                dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
              }
            }}
            variant='contained'
          >
            Add
          </Button>
        </Grid>
      </Grid>
    )
  }, [])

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
    [dataItem, setDataItem, setReset, dataparams, activeTabData]
  )

  const onSubmitFormAddData = useCallback(
    (val: any) => {
      setFormAddReset(false)
      try {
        let payload: any = {
          // site_code: userData?.user_whse?.default_site_code,
          // site_name: 'string',
          // whse_code: userData?.user_whse?.default_whse_code,
          // whse_name: 'string',
          item_code: val.item_code,
          item_name: val.item_desc,
          vendor_code: val.vendor_code,
          vendor_name: val.vendor_name,
          min_order: Number(val.qty_minimum_order),
          uom_min: val.uom_min_order,
          free_of_charge: Number(val.qty_foc_item),
          uom_foc: val.uom_foc,
          multiply: val.applies_multiply === 'Yes' ? true : false,
          startdate: `${val.start_date}T12:00:00.272Z`,
          enddate: `${val.end_date}T12:00:00.272Z`,
          user: {
            user_id: userData.user_id,
            username: userData.user_name,
            userfullname: userData.user_fullname,
            useremail: userData.user_email,
            user_role: userData.user_role
          }
        }
        setBtnSaveAction(true)
        mutationCreate.mutate(
          { ...payload },
          {
            onSuccess(data: any) {
              if (data) {
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Create Free of Charge'
                  })
                )
                refetch()
                setFormAddReset(true)
                setReset(!reset)
                dataparams.formAddState = undefined
                const newDataParams = dataparams

                if (activeTabData?.formAddState) {
                  dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
                }
              } else {
                setReset(false)
              }
              setBtnSaveAction(false)
            },
            onError(err: any) {
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [dataparams, activeTabData, setReset, reset, setBtnSaveAction]
  )

  const onSubmitFormEditData = useCallback(
    (val: any) => {
      try {
        let payload: any = {
          id: dataItem.id,
          // site_code: userData?.user_whse?.default_site_code,
          // site_name: 'string',
          // whse_code: userData?.user_whse?.default_whse_code,
          // whse_name: 'string',
          item_code: val.item_code,
          item_name: val.item_desc,
          vendor_code: val.vendor_code,
          vendor_name: val.vendor_name,
          min_order: Number(val.qty_minimum_order),
          uom_min: val.uom_min_order,
          free_of_charge: Number(val.qty_foc_item),
          uom_foc: val.uom_foc,
          multiply: val.applies_multiply === 'Yes' ? true : false,
          startdate: `${val.start_date}T12:00:00.272Z`,
          enddate: `${val.end_date}T12:00:00.272Z`,
          user: {
            user_id: userData.user_id,
            username: userData.user_name,
            userfullname: userData.user_fullname,
            useremail: userData.user_email,
            user_role: userData.user_role
          }
        }

        mutationUpdate.mutate(
          { ...payload },
          {
            onSuccess(data: any) {
              if (data) {
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Update Free of Charge'
                  })
                )
                refetch()
                setFormAddReset(true)
                setReset(!reset)
                dataparams.formEditState = undefined
                const newDataParams = dataparams

                if (activeTabData?.formEditState) {
                  dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
                }
              } else {
                setReset(false)
              }
            },
            onError(err: any) {
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [dataparams, activeTabData, dataItem]
  )

  const onActionDelete = useCallback(() => {
    try {
      let payload: any = {
        id: dataItem.id,
        user: {
          user_id: userData.user_id,
          username: userData.user_name,
          userfullname: userData.user_fullname,
          useremail: userData.user_email,
          user_role: userData.user_role
        }
      }

      mutationDelete.mutate(
        { ...payload },
        {
          onSuccess(data: any) {
            if (data) {
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete Free of Charge'
                })
              )
              refetch()
              setIsDetail(false)
              setReset(!reset)
              dataparams.formEditState = undefined
              const newDataParams = dataparams

              if (activeTabData?.formEditState) {
                dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
              }
            } else {
              setReset(false)
            }
          },
          onError(err: any) {
            console.log('err>>response>>submit', err)
          }
        }
      )
    } catch (error) {
      console.log('err>>response>>submit', error)
    }
  }, [dataItem])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <div id='wrapper' className='wrapper'>
          <Card id='box' className='boxLeft'>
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
                className: row.original.id === reqNumSelect ? 'activeRow' : '',
                hover: row.original.id === reqNumSelect ? false : true,
                onClick: () => {
                  toggleItemDetails(row.original)
                  setReqNumSelect(row.original.id)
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
          </Card>
          <div id='handler' className='handler'></div>
          <Card id='box' className='boxRight'>
            <div style={{ width: '100%' }}>
              {listVendor !== undefined ? (
                <>
                  {isDetail ? (
                    <FormEditFoc
                      setFormData={(val: any) => onSubmitFormEditData(val)}
                      listVendor={listVendor}
                      // listItem={listItem}
                      searchItem={(val: string) => setValueItemSearch(val)}
                      dataItem={dataItem}
                      setForm={(val: any) => setFormEditState(val)}
                      actionDelete={onActionDelete}
                    />
                  ) : (
                    <FormAddFoc
                      isReset={formAddReset}
                      setFormData={(val: any) => onSubmitFormAddData(val)}
                      listVendor={listVendor}
                      // listItem={listItem}
                      searchItem={(val: string) => setValueItemSearch(val)}
                      setForm={(val: any) => setFormAddState(val)}
                      btnSaveAction={btnSaveAction}
                    />
                  )}
                </>
              ) : (
                <Box sx={{ textAlign: 'center', my: 25 }}>
                  <CircularProgress />
                </Box>
              )}
            </div>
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
    onActionDelete,
    reqNumSelect,
    dataparams,
    data,
    data?.totalCount,
    showGlobalFilter,
    isError,
    isDetail,
    setIsDetail,
    columnFilters,
    showGlobalFilter,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    theme,
    reset,
    dataItem,
    renderToolbar,
    btnSaveAction
  ])

  return RenderMain
}

export default MainPage
