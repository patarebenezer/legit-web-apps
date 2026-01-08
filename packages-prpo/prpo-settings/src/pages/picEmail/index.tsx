import { FC, useCallback, useEffect, useMemo, useState } from 'react'

import { Button, Card, Grid, debounce, useTheme } from '@mui/material'
import MaterialReactTable, {
  MRT_ColumnFiltersState,
  MRT_PaginationState as PaginationState,
  MRT_SortingState
} from 'material-react-table'

import * as Utils from '@prpo/utils'
import { CoreAuthActions } from '@prpo/auth'

import columns from './column'
import useReziable from '../../../script'

import { FormAddPicEmail, FormEditPicEmail } from 'src/components'

import {
  useActionAddPicEmail,
  useActionDeletePicEmail,
  useActionUpdatePicEmail,
  useGetListTable,
  useGetUserDataList,
  useGetWarehouse
} from 'src/hooks/picEmail'
import { useAppDispatch, useAppSelector } from 'prpo/src/hooks/useStore'

import { IFormAddPicEmail as FormAddType, IFormUpdatePicEmail as FormEditType, IListPicEmail } from 'src/types'

const MainPage: FC<{}> = () => {
  useReziable()
  const theme = useTheme()
  const dispatch = useAppDispatch()

  const mutationDeletePicEmail = useActionDeletePicEmail()
  const mutationAddPicEmail = useActionAddPicEmail()
  const mutationUpdatePicEmail = useActionUpdatePicEmail()

  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'PIC Email Vendor Confirmation')?.payload

  const [rowSelected, setRowSelected] = useState<number>(0)
  const [isDetail, setIsDetail] = useState<boolean>(false)
  const [dataItem, setDataItem] = useState<IListPicEmail | undefined>()
  const [isLoadingAction, setIsLoadingAction] = useState<boolean>(false)

  const [formAddReset, setFormAddReset] = useState<boolean>(false)
  const [formAddTempMultitab, setFormAddTempMultitab] = useState<FormAddType>()
  const [formEditTempMultitab, setFormEditTempMultitab] = useState<FormEditType>()

  const [columnFilters, setColumnFilters] = useState<MRT_ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [sorting, setSorting] = useState<MRT_SortingState>([])

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const getListPicEmail = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = getListPicEmail

  const getListWarehouse = useGetWarehouse()
  const { data: listWarehouse } = getListWarehouse

  const getListUserData = useGetUserDataList()
  const { data: listUserData } = getListUserData

  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])

  useEffect(() => {
    if (activeTabData?.page !== undefined && activeTabData?.formAddState !== undefined) {
      setRowSelected(activeTabData?.rowSelected)
      setColumnFilters(activeTabData?.columnFilters)
      setGlobalFilter(activeTabData?.globalFilter)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setCachePagination(activeTabData?.cachePagination)
      setIsDetail(activeTabData?.isDetail)
      setDataItem(activeTabData?.dataItem)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
      setFormAddTempMultitab(activeTabData?.formAddState)
      setFormEditTempMultitab(activeTabData?.formEditState)
    }
  }, [
    activeTabData?.cachePagination,
    activeTabData?.columnFilters,
    activeTabData?.dataItem,
    activeTabData?.formAddState,
    activeTabData?.formEditState,
    activeTabData?.globalFilter,
    activeTabData?.isDetail,
    activeTabData?.page,
    activeTabData?.pagination,
    activeTabData?.rowSelected,
    activeTabData?.sorting
  ])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const dataparams = {
    page: 'PIC Email Vendor Confirmation',
    columnFilters: columnFilters,
    pagination: pagination,
    cachePagination: cachePagination,
    sorting: sorting,
    rowSelected: rowSelected,
    isDetail: isDetail,
    dataItem: dataItem,
    globalFilter: globalFilter,
    formAddState: formAddTempMultitab,
    formEditState: formEditTempMultitab
  }

  const onSubmitFormAddData = useCallback(
    (val: FormAddType) => {
      setIsLoadingAction(true)
      setFormAddReset(false)
      const payload = {
        ...val,
        created_by: {
          user_id: userData.user_id,
          username: userData.user_name,
          userfullname: userData.user_fullname,
          useremail: userData.user_email,
          user_role: userData.user_role
        },
        user_name_data: {
          ...val.user_name_data,
          useremail: val.user_email
        }
      }

      try {
        mutationAddPicEmail.mutate(payload, {
          onSuccess(data: any) {
            if (data) {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Add Pic Email'
                })
              )
              refetch()
              setFormAddReset(true)
              setIsLoadingAction(false)
              setDataItem(undefined)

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
      mutationAddPicEmail,
      refetch,
      userData.user_email,
      userData.user_fullname,
      userData.user_id,
      userData.user_name,
      userData.user_role
    ]
  )

  const onSubmitFormEditData = useCallback(
    (val: FormEditType) => {
      setIsLoadingAction(true)
      const payload = {
        ...val,
        id: rowSelected,
        created_by: {
          user_id: userData.user_id,
          username: userData.user_name,
          userfullname: userData.user_fullname,
          useremail: userData.user_email,
          user_role: userData.user_role
        },
        user_name_data: {
          ...val.user_name_data,
          useremail: val.user_email
        }
      }
      try {
        mutationUpdatePicEmail.mutate(payload, {
          onSuccess(data: any) {
            if (data) {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Update Pic Email'
                })
              )
              refetch()
              setDataItem(data?.data?.result)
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
      dispatch,
      mutationUpdatePicEmail,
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
      created_by: {
        user_id: userData.user_id,
        username: userData.user_name,
        userfullname: userData.user_fullname,
        useremail: userData.user_email,
        user_role: userData.user_role
      },
      user_name_data: dataItem?.user_name_data
    }
    try {
      mutationDeletePicEmail.mutate(payload, {
        onSuccess(data: any) {
          if (data) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Delete Multiply Quantity'
              })
            )
            refetch()
            setIsDetail(false)
            setIsLoadingAction(false)
            setDataItem(undefined)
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
    dataItem?.user_name_data,
    dispatch,
    mutationDeletePicEmail,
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

  const toggleViewDetails = useCallback(
    (row: IListPicEmail) => {
      setDataItem(row)
      setIsDetail(true)

      dataparams.formEditState = undefined
      const newDataParams = dataparams

      if (activeTabData?.formEditState) {
        dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
      }
    },
    [activeTabData?.formEditState, dataparams, dispatch]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Grid container spacing={1}>
        <Grid item xs={3}>
          <Button
            id='pic_email_add'
            color='primary'
            onClick={() => {
              setIsDetail(false)
              setFormAddReset(false)
              setRowSelected(0)
              setDataItem(undefined)
            }}
            variant='contained'
          >
            Add
          </Button>
        </Grid>
      </Grid>
    )
  }, [])

  const RenderMain = useMemo(() => {
    return (
      <>
        <div id='wrapper' className='wrapper'>
          <Card id='box' className='boxLeft'>
            <MaterialReactTable
              columns={columns(data?.result)}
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
              <FormEditPicEmail
                dataItem={dataItem}
                setFormData={(val: any) => onSubmitFormEditData(val)}
                listWarehouse={listWarehouse?.result}
                actionDelete={onActionDelete}
                isLoadingAction={isLoadingAction}
                setFormTemp={(val: FormEditType) => setFormEditTempMultitab(val)}
                listUserData={listUserData?.result}
              />
            ) : (
              <FormAddPicEmail
                setFormData={(val: any) => onSubmitFormAddData(val)}
                listWarehouse={listWarehouse?.result}
                isReset={formAddReset}
                isLoadingAction={isLoadingAction}
                setFormTemp={(val: FormAddType) => setFormAddTempMultitab(val)}
                listUserData={listUserData?.result}
              />
            )}
          </Card>
        </div>
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    listUserData?.result,
    columnFilters,
    data?.result,
    dataItem,
    dataparams,
    formAddReset,
    globalFilter,
    handleChangePagination,
    handleChangeSearch,
    isDetail,
    isError,
    isFetching,
    isLoading,
    isLoadingAction,
    listWarehouse?.result,
    onActionDelete,
    onSubmitFormAddData,
    onSubmitFormEditData,
    pagination,
    renderToolbar,
    rowSelected,
    showGlobalFilter,
    sorting,
    theme.palette.mode,
    toggleViewDetails
  ])

  return RenderMain
}

export default MainPage
