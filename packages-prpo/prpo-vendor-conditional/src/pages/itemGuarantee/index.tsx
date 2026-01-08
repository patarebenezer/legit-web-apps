import { FC, useCallback, useEffect, useMemo, useState } from 'react'

import { Button, Card, Grid, debounce, useTheme } from '@mui/material'
import MaterialReactTable, {
  MRT_ColumnFiltersState,
  MRT_PaginationState as PaginationState,
  MRT_SortingState
} from 'material-react-table'

import columns from './column'
import useReziable from '../../../script'

import { FormAddItemGuarantee, FormEditItemGuarantee } from 'src/components'

import { CoreAuthActions } from '@prpo/auth'
import * as Utils from '@prpo/utils'

import { useAppDispatch, useAppSelector } from 'prpo/src/hooks/useStore'
import useGetListTable from 'src/hooks/itemGuarantee/useGetListTable'
import {
  useActionAddItemGuarantee,
  useActionDeleteItemGuarantee,
  useActionUpdateItemGuarantee
} from 'src/hooks/itemGuarantee'
import { IFormItemGuarantee } from 'src/types'

const MainPage: FC<{}> = () => {
  useReziable()
  const theme = useTheme()
  const dispatch = useAppDispatch()
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)

  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Item Guarantee')?.payload

  const mutationDelete = useActionDeleteItemGuarantee()
  const mutationAddItemGuarantee = useActionAddItemGuarantee()
  const mutationUpdateItemGuarantee = useActionUpdateItemGuarantee()

  const [rowSelected, setRowSelected] = useState<number>(0)
  const [isDetail, setIsDetail] = useState<boolean>(false)
  const [isLoadingAction, setIsLoadingAction] = useState<boolean>(false)

  const [columnFilters, setColumnFilters] = useState<MRT_ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [sorting, setSorting] = useState<MRT_SortingState>([])

  const [formAddReset, setFormAddReset] = useState<boolean>(false)
  const [formTempAddItemGuarantee, setFormTempAddItemGuarantee] = useState<any>()
  const [formTempEditItemGuarantee, setFormTempEditItemGuarantee] = useState<any>()

  const [dataItem, setDataItem] = useState<any>({})

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])

  const getListItemGuarantee = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })

  const { data, isError, isFetching, isLoading, refetch } = getListItemGuarantee

  const dataparams = useMemo(() => {
    return {
      page: 'Item Guarantee',
      columnFilters: columnFilters,
      pagination: pagination,
      cachePagination: cachePagination,
      sorting: sorting,
      rowSelected: rowSelected,
      isDetail: isDetail,
      dataItem: dataItem,
      globalFilter: globalFilter,
      formAddState: formTempAddItemGuarantee,
      formEditState: formTempEditItemGuarantee
    }
  }, [
    cachePagination,
    columnFilters,
    dataItem,
    formTempAddItemGuarantee,
    formTempEditItemGuarantee,
    globalFilter,
    isDetail,
    pagination,
    rowSelected,
    sorting
  ])

  const onSubmitFormAddData = useCallback(
    (val: IFormItemGuarantee) => {
      setIsLoadingAction(true)
      setFormAddReset(false)
      const payload = {
        ...val,
        site_code: userData.user_whse.default_site_code,
        user: {
          user_id: userData.user_id,
          username: userData.user_name,
          userfullname: userData.user_fullname,
          useremail: userData.user_email,
          user_role: userData.user_role
        }
      }
      try {
        mutationAddItemGuarantee.mutate(payload, {
          onSuccess(data: any) {
            if (data) {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Add Item Guarantee'
                })
              )
              refetch()
              setFormAddReset(true)
              setIsLoadingAction(false)

              dataparams.formAddState = undefined
              const newDataParams = dataparams

              if (activeTabData?.formAddState) {
                dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
              }
            } else {
              setIsDetail(false)
              setIsLoadingAction(false)
            }
          },
          onError(err: any) {
            console.log('err>>response>>submit', err)
            setIsDetail(false)
            setIsLoadingAction(false)
          }
        })
      } catch (error) {
        console.log('err>>response>>submit', error)
        setIsLoadingAction(false)
      }
    },
    [
      activeTabData?.formAddState,
      dataparams,
      dispatch,
      mutationAddItemGuarantee,
      refetch,
      userData.user_email,
      userData.user_fullname,
      userData.user_id,
      userData.user_name,
      userData.user_role,
      userData.user_whse.default_site_code
    ]
  )

  const onSubmitFormEditData = useCallback(
    (val: any) => {
      setIsLoadingAction(true)
      const payload = {
        ...val,
        id: rowSelected,
        site_code: dataItem.site_code,
        whse_code: dataItem.whse_code,
        user: {
          user_id: userData.user_id,
          username: userData.user_name,
          userfullname: userData.user_fullname,
          useremail: userData.user_email,
          user_role: userData.user_role
        }
      }
      try {
        mutationUpdateItemGuarantee.mutate(payload, {
          onSuccess(data: any) {
            if (data) {
              const newDataItem = {
                ...data?.data?.result,
                vendor_name: val.vendor_name
              }
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Update Item Guarantee'
                })
              )
              refetch()

              setDataItem(newDataItem)
              setIsLoadingAction(false)

              dataparams.formEditState = undefined
              const newDataParams = dataparams

              if (activeTabData?.formEditState) {
                dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
              }
            } else {
              setIsLoadingAction(false)
            }
          },
          onError(err: any) {
            console.log('err>>response>>submit', err)
            setIsLoadingAction(false)
          }
        })
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [
      activeTabData?.formEditState,
      dataItem?.site_code,
      dataItem?.whse_code,
      dataparams,
      dispatch,
      mutationUpdateItemGuarantee,
      refetch,
      rowSelected,
      userData.user_email,
      userData.user_fullname,
      userData.user_id,
      userData.user_name,
      userData.user_role
    ]
  )

  const onActionDelete = useCallback(() => {
    setIsLoadingAction(true)

    const payload = {
      id: rowSelected,
      user: {
        user_id: userData.user_id,
        username: userData.user_name,
        userfullname: userData.user_fullname,
        useremail: userData.user_email,
        user_role: userData.user_role
      }
    }
    try {
      mutationDelete.mutate(payload, {
        onSuccess(data: any) {
          if (data) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Delete Item Guarantee'
              })
            )
            refetch()
            setRowSelected(0)
            setIsDetail(false)
            setDataItem(undefined)
            setIsLoadingAction(false)
          }
        },
        onError(err: any) {
          console.log('err>>response>>submit', err)
          setIsDetail(false)
          setIsLoadingAction(false)
        }
      })
    } catch (error) {
      console.log('err>>response>>submit', error)
    }
  }, [
    dispatch,
    mutationDelete,
    refetch,
    rowSelected,
    userData.user_email,
    userData.user_fullname,
    userData.user_id,
    userData.user_name,
    userData.user_role
  ])

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const handleChangeSearch = useCallback(
    (value: string) => {
      debouncedResults(() => {
        if (!value) {
          setPagination(cachePagination)
        } else {
          setPagination({
            pageIndex: 0,
            pageSize: cachePagination.pageSize
          })
        }
        setGlobalFilter(value)
      })
    },
    [debouncedResults, cachePagination]
  )

  const onRemoveDataParams = useCallback(() => {
    dataparams.formAddState = undefined
    const newDataParams = dataparams

    if (activeTabData?.formAddState) {
      setFormAddReset(true)
      dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
    }
  }, [activeTabData?.formAddState, dataparams, dispatch])

  const toggleViewDetails = useCallback((row: any) => {
    setDataItem(row)
    setIsDetail(true)
  }, [])

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setRowSelected(activeTabData?.rowSelected)
      setColumnFilters(activeTabData?.columnFilters)
      setGlobalFilter(activeTabData?.globalFilter)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setCachePagination(activeTabData?.cachePagination)
      setIsDetail(activeTabData?.isDetail)

      setDataItem(activeTabData?.dataItem)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
      setFormTempAddItemGuarantee(activeTabData?.formTempAddItemGuarantee)
      setFormTempEditItemGuarantee(activeTabData?.formTempEditItemGuarantee)
    }
  }, [
    activeTabData?.cachePagination,
    activeTabData?.columnFilters,
    activeTabData?.dataItem,

    activeTabData?.formAddState,
    activeTabData?.formEditState,
    activeTabData?.formTempAddItemGuarantee,
    activeTabData?.formTempEditItemGuarantee,
    activeTabData?.globalFilter,
    activeTabData?.isDetail,
    activeTabData?.page,
    activeTabData?.pagination,
    activeTabData?.rowSelected,
    activeTabData?.sorting,
    activeTabData?.valueItemSearch,
    activeTabData?.valueVendorCode
  ])

  const renderToolbar = useCallback(() => {
    return (
      <Grid container spacing={1}>
        <Grid item xs={3}>
          <Button
            id='mq_add'
            color='primary'
            variant='contained'
            disabled={isLoadingAction}
            onClick={() => {
              setIsDetail(false)
              setRowSelected(0)
              setDataItem(undefined)

              onRemoveDataParams()
            }}
          >
            Add
          </Button>
        </Grid>
      </Grid>
    )
  }, [isLoadingAction, onRemoveDataParams])

  const RenderMain = useMemo(() => {
    return (
      <>
        <div id='wrapper' className='wrapper'>
          <Card id='box' className='boxLeft'>
            <MaterialReactTable
              columns={columns([])}
              data={data?.result?.data ?? []} //data is undefined on first render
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
                className: row.original.id === rowSelected ? 'activeRow' : '',
                hover: row.original.id === rowSelected ? false : true,
                onClick: () => {
                  toggleViewDetails(row.original)
                  setRowSelected(row.original.id)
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
              onGlobalFilterChange={handleChangeSearch}
              onShowGlobalFilterChange={setShowGlobalFilter}
              onPaginationChange={handleChangePagination}
              onSortingChange={setSorting}
              enableRowSelection={false}
              positionToolbarAlertBanner='bottom'
              rowCount={data?.result?.totalCount ?? 0}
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
            {isDetail ? (
              <FormEditItemGuarantee
                setFormTemp={(val: any) => {
                  setFormTempEditItemGuarantee(val)
                }}
                dataItem={dataItem}
                setFormData={(val: any) => onSubmitFormEditData(val)}
                onActionDelete={() => onActionDelete()}
                isLoadingAction={isLoadingAction}
              />
            ) : (
              <FormAddItemGuarantee
                setFormTemp={(val: any) => {
                  setFormTempAddItemGuarantee(val)
                }}
                setFormData={(val: any) => onSubmitFormAddData(val)}
                isReset={formAddReset}
                isLoadingAction={isLoadingAction}
              />
            )}
          </Card>
        </div>
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    data?.result?.data,
    data?.result?.totalCount,
    isError,
    renderToolbar,
    handleChangeSearch,
    handleChangePagination,
    columnFilters,
    isLoading,
    pagination,
    isFetching,
    sorting,
    globalFilter,
    showGlobalFilter,
    isDetail,
    dataItem,
    isLoadingAction,
    formAddReset,
    dataparams,
    theme.palette.mode,
    rowSelected,
    toggleViewDetails,
    onSubmitFormEditData,
    onActionDelete,
    onSubmitFormAddData
  ])

  return RenderMain
}

export default MainPage
