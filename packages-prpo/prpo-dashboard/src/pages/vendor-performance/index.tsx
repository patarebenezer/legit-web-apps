import { FC, useCallback, useMemo, useState, useEffect } from 'react'
import { Card, FormControl, Grid, Skeleton, TextField, Typography, useTheme } from '@mui/material'
import { CardHeader as CardHeaderTop } from 'src/components'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { useGetListVendorPerformance, useGetHeaderVendorPerformance } from '../../hooks'
import columns from './column'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import { SportsEsportsTwoTone, FavoriteTwoTone, BusinessCenterTwoTone, ShoppingBagTwoTone } from '@mui/icons-material'

const MainPage: FC<{}> = () => {
  const theme = useTheme()
  const date = new Date()
  const resultStartDate = new Date(date.getTime() - 86400000 * 7)
  const resultEndDate = new Date(date.getTime() - 86400000)
  resultStartDate.toLocaleDateString()
  resultEndDate.toLocaleDateString()

  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)

  const activeTabData = dataMultiTab?.find((o: any) => o?.title === `Vendor Performance`)?.payload
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [startDate, setStartDate] = useState<string>(resultStartDate.toJSON().slice(0, 10))
  const [endDate, setEndDate] = useState<string>(resultEndDate.toJSON().slice(0, 10))
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 100
  })

  const dataparams = useMemo(() => {
    return {
      page: 'Vendor Performance',
      columnFilters: columnFilters,
      globalFilter: globalFilter,
      showGlobalFilter: showGlobalFilter,
      startDate: startDate,
      endDate: endDate,
      sorting: sorting,
      pagination: pagination
    }
  }, [columnFilters, endDate, globalFilter, pagination, showGlobalFilter, sorting, startDate])

  const siteCode = userData.user_whse.default_site_code ?? 'KNL'
  const dataTable = useGetListVendorPerformance({
    siteCode,
    startDate,
    endDate,
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading } = dataTable

  const dataHeader = useGetHeaderVendorPerformance({
    siteCode,
    startDate,
    endDate
  })
  const { data: headerResult, isFetching: fetchHeader } = dataHeader

  const icons = useCallback((param: string) => {
    if (param === 'FavoriteTwoTone') {
      return <FavoriteTwoTone sx={{ color: '#5b93ff' }} />
    } else if (param === 'SportsEsportsTwoTone') {
      return <SportsEsportsTwoTone sx={{ color: '#ffc93a' }} />
    } else if (param === 'ShoppingBagTwoTone') {
      return <ShoppingBagTwoTone sx={{ color: '#605bff' }} />
    } else {
      return <BusinessCenterTwoTone sx={{ color: '#ff8f6b' }} />
    }
  }, [])

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setColumnFilters(activeTabData?.columnFilters)
      setGlobalFilter(activeTabData?.globalFilter)
      setShowGlobalFilter(activeTabData?.showGlobalFilter)
      setStartDate(activeTabData?.startDate)
      setEndDate(activeTabData?.endDate)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
    }
  }, [
    activeTabData?.columnFilters,
    activeTabData?.endDate,
    activeTabData?.globalFilter,
    activeTabData?.page,
    activeTabData?.pagination,
    activeTabData?.showGlobalFilter,
    activeTabData?.sorting,
    activeTabData?.startDate
  ])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Grid container>
          <Grid item md={6}>
            <Typography variant='h5'>Vendor Performance</Typography>
          </Grid>
          <Grid item md={6}>
            <Grid container spacing={3} sx={{ mb: 3 }} justifyContent={'flex-end'}>
              <Grid item sx={{ maxWidth: '180px' }}>
                <FormControl fullWidth sx={{ background: 'white', borderRadius: '8px' }}>
                  <TextField
                    id='date'
                    label='Start Date'
                    type='date'
                    size='small'
                    fullWidth
                    value={startDate}
                    InputLabelProps={{ shrink: true }}
                    InputProps={{ inputProps: { max: new Date(endDate).toJSON()?.slice(0, 10) } }}
                    onChange={e => e.target.value !== '' && setStartDate(e.target.value)}
                    color='primary'
                  />
                </FormControl>
              </Grid>
              <Grid item sx={{ maxWidth: '180px' }}>
                <FormControl fullWidth sx={{ background: 'white', borderRadius: '8px' }}>
                  <TextField
                    id='date'
                    label='End Date'
                    type='date'
                    size='small'
                    fullWidth
                    value={endDate}
                    InputLabelProps={{ shrink: true }}
                    InputProps={{
                      inputProps: {
                        min: new Date(startDate).toJSON()?.slice(0, 10),
                        max: resultEndDate.toJSON().slice(0, 10)
                      }
                    }}
                    onChange={e => e.target.value !== '' && setEndDate(e.target.value)}
                    color='primary'
                  />
                </FormControl>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
        <Grid container spacing={4} sx={{ mb: 4 }}>
          <Grid item xs={12} md={3}>
            <CardHeaderTop
              icon={<FavoriteTwoTone sx={{ color: '#5b93ff' }} />}
              isfetch={fetchHeader}
              fontSizeHeader='18px'
              data={{ title: headerResult?.totalVendor ? headerResult.totalVendor : 0, desc: 'Total Vendors' }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <CardHeaderTop
              icon={<SportsEsportsTwoTone sx={{ color: '#ffc93a' }} />}
              isfetch={fetchHeader}
              fontSizeHeader='18px'
              data={{ title: `${headerResult?.rate ? headerResult.rate : 0}%`, desc: 'Average Fulfillment Rate' }}
            />
          </Grid>
          {/* <Grid item xs={12} md={3}>
            <CardHeaderTop
              icon={<ShoppingBagTwoTone sx={{ color: '#605bff' }} />}
              isfetch={fetchHeader}
              fontSizeHeader='18px'
              data={{
                title: `${headerResult?.sla ? headerResult.sla.toFixed() : 0} days`,
                desc: 'Average Leadtime/SLA'
              }}
            />
          </Grid> */}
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
            onColumnFiltersChange={setColumnFilters}
            muiSearchTextFieldProps={() => ({
              value: globalFilter,
              onChange: (e: any) => setGlobalFilter(e.target.value),
              sx: {
                '.MuiInputAdornment-root': {
                  display: 'none'
                }
              }
            })}
            onShowGlobalFilterChange={setShowGlobalFilter}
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
    fetchHeader,
    startDate,
    endDate,
    resultEndDate,
    headerResult?.totalVendor,
    headerResult?.rate,
    headerResult?.sla,
    data?.result,
    isError,
    columnFilters,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    sorting,
    showGlobalFilter,
    dataparams,
    theme.palette.mode
  ])

  return RenderMain
}

export default MainPage
