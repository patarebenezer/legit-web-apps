import { FC, useCallback, useMemo, useState } from 'react'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import MaterialReactTable from 'material-react-table'
import { Box, Button, Card, CircularProgress, useTheme } from '@mui/material'
import columns from './column'
import { useGetListTableLines, useAddPrHeadLines, useGetUom, useGetListItems, useGetListVendors } from '../../../hooks/prHead'
import useReziable from '../../../../script'
import { isVisible, isEnable } from '../../../../common'
import { FormAddPrHeadLine, IListPrHead } from 'src/types'
import { useDispatch, useSelector } from 'react-redux'
import * as Utils from '@prpo/utils'
import { FormAddPrHeadLines, FormEditPrHeadLines } from 'src/components'

type IProps = {
  requisitionID: string
}

const MainPage: FC<IProps> = props => {
  useReziable()
  const theme = useTheme()
  const mutationAddPrHeadLines = useAddPrHeadLines()
  const userData = useSelector((state: any) => state?.auth?.userData);
  const fieldData = useSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 2)?.auth_object_detail
  )
  const dispatch = useDispatch()

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [dataList, setDataList] = useState<FormAddPrHeadLine[]>([])
  const [reset, setReset] = useState<boolean>(false)
  const [isDetail, setIsDetail] = useState<boolean>(false)
  const [dataItem, setDataItem] = useState<IListPrHead | {}>({})
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 20
  })

  const dataTable = useGetListTableLines({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    id: props.requisitionID
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const { data: masterUom } = useGetUom()
  const { data: masterItem } = useGetListItems()
  const { data: masterVendor } = useGetListVendors()

  const masterData = {
    masterUom: masterUom,
    masterItem: masterItem,
    masterVendor: masterVendor
  }

  const onSubmitFormData = useCallback(
    (val: FormAddPrHeadLine) => {
      val.created_by = {
        user_id: userData.user_id,
        username: userData.user_name,
        userfullname: userData.user_fullname,
        useremail: userData.user_email,
        user_role: userData.user_role
      }
      try {
        // setIsLoadingModalUser(true)
        mutationAddPrHeadLines.mutate(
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
              }
              setReset(!reset)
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
    [setDataList, setReset, dataList, reset]
  )

  const onDeleteFormData = useCallback(
    (val: string) => {
      console.log('err>>response>>deleteId', val)
      // const objIndex = dataList.findIndex(obj => obj.line === val)
      // if (objIndex !== -1) dataList.splice(objIndex, 1)
      // setDataList([...dataList])
      // setReset(!reset)
      // setIsDetail(false)
    },
    [setDataList, setReset, setIsDetail, dataList, reset]
  )

  const onSubmitFormEditData = useCallback(
    (val: FormAddPrHeadLine) => {
      console.log('err>>response>>update', val)

      // const objIndex = dataList.findIndex(obj => obj.line === val.line)
      // if (objIndex === -1) {
      //   return
      // }

      // const updatedProjects = [...dataList.slice(0, objIndex), val, ...dataList.slice(objIndex + 1)]

      // setDataList(updatedProjects)
    },
    [setDataList, setReset, dataList]
  )

  const toggleItemDetails = useCallback(
    (row: IListPrHead) => {
      setDataItem(row)
      setIsDetail(true)
    },
    [dataItem]
  )

  const renderToolbar = useCallback(
    ({ table }: any) => {
      return (
        <Box sx={{ display: 'inline-flex' }}>
          {isVisible(fieldData, 'btn_add') && (
            <Button
              color='primary'
              disabled={isEnable(fieldData, 'btn_add')}
              onClick={() => setIsDetail(false)}
              variant='contained'
            >
              Add
            </Button>
          )}
          {isVisible(fieldData, 'btn_submit') && (
            <Button
              color='primary'
              disabled={isEnable(fieldData, 'btn_submit')}
              variant='contained'
              sx={{ ml: 3 }}
              onClick={() => {
                table.getSelectedRowModel().flatRows.map((row: any) => {
                  console.log('deactivating ', row.getValue('req_line'))
                })
              }}
            >
              Submit PR
            </Button>
          )}
        </Box>
      )
    },
    [refetch, setIsDetail]
  )

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <div id='wrapper' className='wrapper'>
          <Card id='box' className='boxLeft' sx={{ width: '0' }}>
            <MaterialReactTable
              columns={columns([])}
              data={data?.data ?? []} //data is undefined on first render
              initialState={{ showColumnFilters: false, density: 'compact' }}
              manualFiltering
              manualPagination
              enableStickyHeader
              // enableStickyFooter
              enableRowSelection
              enableGlobalFilter={true}
              enableColumnFilters={false}
              enableDensityToggle={false}
              enablePagination={false}
              muiTableBodyRowProps={({ row }) => ({
                sx: {
                  backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                  cursor: 'pointer'
                },
                onClick: () => toggleItemDetails(row.original)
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
              muiTablePaginationProps={{
                rowsPerPageOptions: []
              }}
              positionToolbarAlertBanner='bottom'
              // rowCount={data?.totalRows ?? 0}
              rowCount={10}
              state={{
                columnFilters,
                globalFilter,
                isLoading,
                pagination,
                showAlertBanner: isError,
                showProgressBars: isFetching,
                sorting
              }}
              muiTableContainerProps={{ sx: { maxHeight: '720px', minHeight: '720px' } }}
              muiTableBodyCellProps={{ size: 'small' }}
            />
          </Card>
          <div id='handler' className='handler'></div>
          <Card id='box' className='boxRight' sx={{ overflow: 'auto', width: '40%' }}>
            <div style={{ width: '900px' }}>
              {masterData.masterItem && masterData.masterUom && masterData.masterVendor ? (
                <>
                  {isDetail ? (
                    <FormEditPrHeadLines
                      data={dataItem}
                      masterData={masterData}
                      requisitionID={props.requisitionID}
                      setFormData={(val: FormAddPrHeadLine) => onSubmitFormEditData(val)}
                      actionBack={(val: boolean) => setIsDetail(val)}
                      setDeleteFormData={(val: string) => onDeleteFormData(val)}
                    />
                  ) : (
                    <FormAddPrHeadLines
                      masterData={masterData}
                      isReset={reset}
                      requisitionID={props.requisitionID}
                      setFormData={(val: FormAddPrHeadLine) => onSubmitFormData(val)}
                    />
                  )}
                </>
              ) : (
                <Box sx={{ textAlign: 'center', marginTop: 25 }}>
                  <CircularProgress />
                </Box>
              )}
            </div>
          </Card>
        </div>
      </>
    )
  }, [
    isLoading,
    toggleItemDetails,
    dataList,
    // data?.totalRows,
    isError,
    isDetail,
    setIsDetail,
    renderToolbar,
    columnFilters,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    theme,
    reset,
    dataItem,
    masterData
  ])

  return RenderMain
}

export default MainPage
