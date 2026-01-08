import { FC, useEffect, useMemo, useState } from 'react'
import { Card, FormControl, Grid, Skeleton, TextField, Typography, useTheme } from '@mui/material'
import { CardHeader as CardHeaderTop } from 'src/components'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { useGetListCostAnalysis, useGetHeaderCostAnalysis } from '../../hooks'
import columns from './column'
import { CoreUtilsNumbro } from '@prpo/utils'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import { SportsEsportsTwoTone, FavoriteTwoTone, BusinessCenterTwoTone, ShoppingBagTwoTone } from '@mui/icons-material'
import moment from 'moment'

const MainPage: FC<{}> = () => {
  const theme = useTheme()
  const date = new Date()
  const resultStartDate = new Date(date.getTime() - 86400000 * 7)
  const resultEndDate = new Date(date.getTime() - 86400000)
  resultStartDate.toLocaleDateString()
  resultEndDate.toLocaleDateString()

  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)

  const activeTabData = dataMultiTab?.find((o: any) => o?.title === `Cost Analysis`)?.payload
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [sorting, setSorting] = useState<SortingState>([])
  const [based, setBased] = useState<number>(2)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 100
  })

  const startDate = resultStartDate.toJSON().slice(0, 10)
  const endDate = resultEndDate.toJSON().slice(0, 10)
  const siteCode = userData.user_whse.default_site_code ?? 'KNL'
  const dataTable = useGetListCostAnalysis({
    siteCode,
    startDate,
    endDate,
    based,
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading } = dataTable

  const dataHeader = useGetHeaderCostAnalysis({
    siteCode,
    startDate,
    endDate
  })
  const { data: headerResult, isFetching: fetchHeader } = dataHeader

  const dataparams = useMemo(() => {
    return {
      page: 'Cost Analysis',
      columnFilters: columnFilters,
      globalFilter: globalFilter,
      showGlobalFilter: showGlobalFilter,
      startDate: startDate,
      endDate: endDate,
      sorting: sorting,
      pagination: pagination,
      based: based
    }
  }, [based, columnFilters, endDate, globalFilter, pagination, showGlobalFilter, sorting, startDate])

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setColumnFilters(activeTabData?.columnFilters)
      setGlobalFilter(activeTabData?.globalFilter)
      setShowGlobalFilter(activeTabData?.showGlobalFilter)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setBased(activeTabData?.based)
    }
  }, [
    activeTabData?.columnFilters,
    activeTabData?.endDate,
    activeTabData?.globalFilter,
    activeTabData?.page,
    activeTabData?.pagination,
    activeTabData?.showGlobalFilter,
    activeTabData?.sorting,
    activeTabData?.based
  ])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Grid container>
          <Grid item md={2} sx={{ pb: 4 }}>
            <Typography variant='h5'>Cost Analysis</Typography>
          </Grid>
          <Grid item md={10} sx={{ textAlign: 'right' }}>
            <div
              style={{
                fontSize: '15px',
                fontWeight: '500',
                paddingTop: '8px'
              }}
            >
              Source Date: {moment(resultEndDate.toJSON().slice(0, 10)).format('DD MMM YYYY')}
            </div>
          </Grid>
        </Grid>

        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} md={3} onClick={() => setBased(2)}>
            <CardHeaderTop
              active={based === 2}
              icon={<FavoriteTwoTone sx={{ color: '#5b93ff' }} />}
              // isfetch={fetchHeader}
              data={{
                name: 'Vendor'
                // title:
                //   headerResult?.spendvendorWeek !== 0
                //     ? `Rp. ${CoreUtilsNumbro.default.formatCurrency(headerResult?.spendvendorWeek)}`
                //     : 'Data Not Available',
                // desc: headerResult?.vendor_name
              }}
            />
          </Grid>
          <Grid item xs={12} md={3} onClick={() => setBased(1)}>
            <CardHeaderTop
              active={based === 1}
              icon={<SportsEsportsTwoTone sx={{ color: '#ffc93a' }} />}
              // isfetch={fetchHeader}
              data={{
                name: 'Item'
                // title:
                //   headerResult?.spenditemWeek !== 0
                //     ? `Rp. ${CoreUtilsNumbro.default.formatCurrency(headerResult?.spenditemWeek)}`
                //     : 'Data Not Available',
                // desc: headerResult?.item_code !== '' ? `${headerResult?.item_desc} (${headerResult?.item_code})` : ''
              }}
            />
          </Grid>
          <Grid item xs={12} md={3} onClick={() => setBased(3)}>
            <CardHeaderTop
              active={based === 3}
              icon={<ShoppingBagTwoTone sx={{ color: '#605bff' }} />}
              // isfetch={fetchHeader}
              data={{
                name: 'Warehouse'
                // title:
                //   headerResult?.spendwhseWeek !== 0
                //     ? `Rp. ${CoreUtilsNumbro.default.formatCurrency(headerResult?.spendwhseWeek)}`
                //     : 'Data Not Available',
                // desc: headerResult?.whse_name
              }}
            />
          </Grid>
          <Grid item xs={12} md={3} onClick={() => setBased(4)}>
            <CardHeaderTop
              active={based === 4}
              icon={<BusinessCenterTwoTone sx={{ color: '#ff8f6b' }} />}
              // isfetch={fetchHeader}
              data={{
                name: 'Division'
                // title:
                //   headerResult?.spenddivisionWeek !== 0
                //     ? `Rp. ${CoreUtilsNumbro.default.formatCurrency(headerResult?.spenddivisionWeek)}`
                //     : 'Data Not Available',
                // desc: headerResult?.spenddivisionWeek !== 0 ? 'Division' : ''
              }}
            />
          </Grid>
        </Grid>
        <Card>
          <MaterialReactTable
            columns={columns(data?.result)}
            data={data?.result?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            enableStickyHeader
            enableStickyFooter
            enableColumnFilters={false}
            muiTableHeadProps={() => ({
              sx: {
                textTransform: 'none'
              }
            })}
            muiTableBodyRowProps={({ row }) => ({
              sx: {
                backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                cursor: 'pointer'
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
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={setGlobalFilter}
            onPaginationChange={setPagination}
            onShowGlobalFilterChange={setShowGlobalFilter}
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
              sorting,
              showGlobalFilter,
              columnVisibility: {
                vendor_code: based === 2 ? true : false,
                vendor_name: based === 2 ? true : false,
                item_code: based === 1 ? true : false,
                item_desc: based === 1 ? true : false,
                whse_code: based === 3 ? true : false,
                whse_name: based === 3 ? true : false,
                item_prefix: based === 4 ? true : false,
                division: based === 4 ? true : false
              }
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
            muiTableBodyCellProps={{ size: 'small' }}
          />
        </Card>
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    fetchHeader,
    headerResult,
    isLoading,
    data,
    data?.result?.totalCount,
    isError,
    columnFilters,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    showGlobalFilter,
    theme,
    based,
    startDate,
    endDate,
    dataparams,
    resultEndDate
  ])

  return RenderMain
}

export default MainPage
