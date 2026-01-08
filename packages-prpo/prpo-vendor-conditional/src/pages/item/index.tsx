import { FC, useCallback, useEffect, useMemo, useState } from 'react'

import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { Box, Button, Card, CardHeader, Grid, useTheme } from '@mui/material'

import { useGetListTable } from '../../hooks/vendorRank'

import columns from './column'
import { IListMDItem } from 'src/types'
import { DetailItem } from 'src/components'
// import { useSelector } from 'react-redux'
import { useAppSelector, useAppDispatch } from 'prpo/src/hooks/useStore'
import { CoreAuthActions } from '@prpo/auth'

const MainPage: FC<{}> = () => {
  const theme = useTheme()
  const dispatch = useAppDispatch()
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [itemDetail, setItemDetail] = useState<IListMDItem>({})
  const [openModalDownload, setOpenModalDownload] = useState<boolean>(false)
  const [openModalUpload, setOpenModalUpload] = useState<boolean>(false)

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 50
  })
  const [highlightSelect, setHighlightSelect] = useState<any>('')

  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Item')?.payload

  const paramUrl = {
    site_code: userData.user_whse.default_site_code ?? 'KNL',
    whse_code: userData.user_whse.default_whse_code ?? 'DJAG'
  }

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setColumnFilters(activeTabData?.columnFilters)
      setGlobalFilter(activeTabData?.globalFilter)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setItemDetail(activeTabData?.itemDetail)
      setHighlightSelect(activeTabData?.highlightSelect)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
    }
  }, [
    activeTabData,
    setColumnFilters,
    setShowGlobalFilter,
    setSorting,
    setPagination,
    setGlobalFilter,
    setItemDetail,
    setHighlightSelect
  ])

  const dataparams = {
    page: 'Item',
    columnFilters: columnFilters,
    globalFilter: globalFilter,
    pagination: pagination,
    sorting: sorting,
    highlightSelect: highlightSelect,
    itemDetail: itemDetail
  }

  const dataTable = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    paramUrl
  })
  const { data, isError, isFetching, isLoading } = dataTable

  const toggleViewDetails = useCallback(
    (row: IListMDItem) => {
      setItemDetail(row)
    },
    [setItemDetail]
  )
  const toggleDelete = useCallback((row: IListMDItem) => {
    console.log(row)
  }, [])

  const toggleModalDownload = useCallback(() => {
    setOpenModalDownload(!openModalDownload)
  }, [openModalDownload])

  const toggleModalUpload = useCallback(() => {
    setOpenModalUpload(!openModalUpload)
  }, [openModalUpload])

  const renderToolbar = useCallback(
    ({ _table }: any) => {
      return (
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <Box sx={{ display: 'inline-flex', alignItems: 'center' }}>
              <Button
                id='master_item_btn_download'
                color='primary'
                variant='contained'
                sx={{ mr: 2 }}
                onClick={toggleModalDownload}
              >
                Download CSV
              </Button>
              <Button id='master_item_btn_upload' color='primary' variant='contained' onClick={toggleModalUpload}>
                Upload CSV
              </Button>
            </Box>
          </Grid>
        </Grid>
      )
    },
    [toggleModalDownload, toggleModalUpload]
  )

  useEffect(() => {
    if (globalFilter) {
      dataparams.globalFilter = ''
      const newDataParams = dataparams
      dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
    }
  }, [globalFilter])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <CardHeader title='Table List Master Data Item' />
          <DetailItem data={itemDetail} />
          <MaterialReactTable
            columns={columns(toggleDelete, data?.result)}
            data={data?.result?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            enableStickyHeader
            enableStickyFooter
            // enableFilters={false}
            enableGlobalFilter={false}
            enableColumnFilters={true}
            muiTableHeadProps={() => ({
              sx: {
                textTransform: 'none'
              }
            })}
            muiTableBodyRowProps={({ row }) => ({
              sx: {
                backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                cursor: 'pointer'
              },
              className: row.original.item_code === highlightSelect ? 'activeRow' : '',
              hover: row.original.item_code === highlightSelect ? false : true,
              onClick: () => {
                toggleViewDetails(row.original)
                setHighlightSelect(row.original.item_code)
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
            renderTopToolbarCustomActions={renderToolbar}
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={setGlobalFilter}
            onShowGlobalFilterChange={setShowGlobalFilter}
            onPaginationChange={setPagination}
            onSortingChange={setSorting}
            enableRowSelection={false}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.result?.totalCount ?? 0}
            state={{
              columnFilters,
              globalFilter: activeTabData?.globalFilter ? activeTabData?.globalFilter : globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting,
              showGlobalFilter
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
            muiTableBodyCellProps={{ size: 'small' }}
          />
        </Card>
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    isLoading,
    showGlobalFilter,
    toggleViewDetails,
    toggleDelete,
    renderToolbar,
    data,
    data?.result?.totalCount,
    isError,
    itemDetail,
    columnFilters,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    theme,
    setHighlightSelect,
    highlightSelect
  ])

  return RenderMain
}

export default MainPage
