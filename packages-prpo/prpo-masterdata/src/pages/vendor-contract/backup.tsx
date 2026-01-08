import { FC, useCallback, useMemo, useState } from 'react'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import MaterialReactTable from 'material-react-table'
import { Box, Button, Card, useTheme } from '@mui/material'
import columns from './column'
import { useGetVendorContract } from '../../hooks/vendor-contract'
import useReziable from '../../../script'
import { FormAddPrHead as IFormAddPrHead, IListPrHead } from 'src/types'
import { useDispatch, useSelector } from 'react-redux'
import { FormAddVendorContract, FormEditVendorContract } from 'src/components'

const MainPage: FC<{}> = () => {
  useReziable()
  const theme = useTheme()
  // const mutationAddPrHead = useAddPrHead()
  const dispatch = useDispatch()
  const userData = useSelector((state: any) => state?.auth?.userData)

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [reset, setReset] = useState<boolean>(false)
  const [isDetail, setIsDetail] = useState<boolean>(false)
  const [dataItem, setDataItem] = useState<IListPrHead | {}>({})
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const dataTable = useGetVendorContract({
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  console.log('data', data)

  const onSubmitFormData = useCallback(
    (val: IFormAddPrHead) => {
      val.created_by = {
        user_id: userData.user_id,
        username: userData.user_name,
        userfullname: userData.user_fullname,
        useremail: userData.user_email,
        user_role: userData.user_role
      }
      try {
        // setIsLoadingModalUser(true)
        // mutationAddPrHead.mutate(
        //   {
        //     ...val
        //   },
        //   {
        //     onSuccess(data: any) {
        //       if (data) {
        //         //set notif success and middleware listen this event
        //         dispatch(
        //           Utils.utilActions.UtilsShowAlert({
        //             type: 'success',
        //             msg: 'Success Add PR Head'
        //           })
        //         )
        //         refetch()
        //         setReset(true)
        //       } else {
        //         setReset(false)
        //       }
        //     },
        //     onError(err) {
        //       console.log('err>>response>>submit', err)
        //     }
        //   }
        // )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [dispatch, reset, refetch]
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
      try {
        console.log('err>>response>>update', val)
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [dispatch, reset, refetch]
  )

  const toggleItemDetails = useCallback(
    (row: any) => {
      console.log('row', row)

      setDataItem(row)
      setIsDetail(true)
    },
    [dataItem]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Button color='primary' onClick={() => setIsDetail(false)} variant='contained'>
          Add
        </Button>
      </Box>
    )
  }, [refetch, setIsDetail])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <div id='wrapper' className='wrapper'>
          <Card id='box' className='boxLeft' sx={{ width: '0' }}>
            <MaterialReactTable
              columns={columns(data?.result)}
              data={data?.result?.data ?? []} //data is undefined on first render
              initialState={{ showColumnFilters: false, density: 'compact' }}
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
              // renderTopToolbarCustomActions={renderToolbar}
              onColumnFiltersChange={setColumnFilters}
              onGlobalFilterChange={setGlobalFilter}
              onPaginationChange={setPagination}
              onSortingChange={setSorting}
              enableRowSelection={false}
              positionToolbarAlertBanner='bottom'
              rowCount={data?.result?.totalCount ?? 0}
              state={{
                columnFilters,
                globalFilter,
                isLoading,
                pagination,
                showAlertBanner: isError,
                showProgressBars: isFetching,
                sorting
              }}
              muiTableContainerProps={{ sx: { minHeight: '400px', maxHeight: '600px' } }}
              muiTableBodyCellProps={{ size: 'small' }}
            />
          </Card>
          <div id='handler' className='handler'></div>
          <Card id='box' className='boxRight'>
            {isDetail ? (
              <FormEditVendorContract data={dataItem} actionBack={(val: boolean) => setIsDetail(val)} />
            ) : (
              <FormAddVendorContract isReset={reset} />
            )}
          </Card>
        </div>
      </>
    )
  }, [
    isLoading,
    toggleItemDetails,
    data,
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
    dataItem
  ])

  return RenderMain
}

export default MainPage
