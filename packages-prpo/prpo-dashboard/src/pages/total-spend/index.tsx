/* eslint-disable react-hooks/exhaustive-deps */
import { FC, useCallback, useEffect, useMemo, useState } from 'react'
import { Button, Card, CardHeader, FormControl, Grid, TextField, Typography, useTheme } from '@mui/material'
import { CardHeader as CardHeaderTop } from 'src/components'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { useGetListTotalSpend, useGetHeaderTotalSpend, useGetListTotalSpendAdvance } from '../../hooks'
import columns from './column'
import { AdvanceSearch } from 'src/components'
// import { CoreUtilsNumbro } from '@prpo/utils'
import { CoreAuthActions } from '@prpo/auth'
import { useAppSelector, useAppDispatch } from 'prpo/src/hooks/useStore'
import { SportsEsportsTwoTone, FavoriteTwoTone, BusinessCenterTwoTone, ShoppingBagTwoTone } from '@mui/icons-material'

const MainPage: FC<{}> = () => {
  const theme = useTheme()
  const dispatch = useAppDispatch()
  const date = new Date()
  const resultStartDate = new Date(date.getTime() - 86400000 * 7)
  const resultEndDate = new Date(date.getTime() - 86400000)
  resultStartDate.toLocaleDateString()
  resultEndDate.toLocaleDateString()

  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)

  const activeTabData = dataMultiTab?.find((o: any) => o?.title === `Total Spend`)?.payload
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [sorting, setSorting] = useState<SortingState>([])
  const [startDate, setStartDate] = useState<string>(resultStartDate.toJSON().slice(0, 10))
  const [endDate, setEndDate] = useState<string>(resultEndDate.toJSON().slice(0, 10))
  const [based, setBased] = useState<number>(2)
  const [kriteria, setKriteria] = useState<any>([])
  const [paramsAdvance, setParamAdvance] = useState<any>({})
  const [isAdvanceSearch, setIsAdvanceSearch] = useState<boolean>(false)
  const [isShowTable, setIsShowTable] = useState<boolean>(true)
  const [formEditState, setFormEditState] = useState<any>({})
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 100
  })

  const siteCode = userData.user_whse.default_site_code ?? 'KNL'
  const dataTable = useGetListTotalSpend({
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

  const dataTableAdvance = useGetListTotalSpendAdvance({
    ...paramsAdvance,
    ...{ columnFilters, globalFilter, pagination, sorting }
  })
  const {
    data: dataAdvance,
    isError: isErrorAdvance,
    isFetching: isFetchingAdvance
    // isLoading: isLoadingAdvance
  } = dataTableAdvance

  // console.log('dataAdvance'), dataAdvance

  const dataHeader = useGetHeaderTotalSpend({
    siteCode,
    startDate,
    endDate
  })
  const { data: headerResult, isFetching: fetchHeader } = dataHeader

  const dataparams = useMemo(() => {
    return {
      page: 'Total Spend',
      columnFilters: columnFilters,
      globalFilter: globalFilter,
      showGlobalFilter: showGlobalFilter,
      startDate: startDate,
      endDate: endDate,
      sorting: sorting,
      pagination: pagination,
      based: based,
      kriteria: kriteria,
      paramsAdvance: paramsAdvance,
      isAdvanceSearch: isAdvanceSearch,
      isShowTable: isShowTable,
      formEditState: formEditState
    }
  }, [
    based,
    columnFilters,
    endDate,
    globalFilter,
    pagination,
    showGlobalFilter,
    sorting,
    startDate,
    kriteria,
    paramsAdvance,
    isAdvanceSearch,
    isShowTable,
    formEditState
  ])

  console.log('activeTabData', activeTabData)

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setColumnFilters(activeTabData?.columnFilters)
      setGlobalFilter(activeTabData?.globalFilter)
      setShowGlobalFilter(activeTabData?.showGlobalFilter)
      setStartDate(activeTabData?.startDate)
      setEndDate(activeTabData?.endDate)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setBased(activeTabData?.based)
      setKriteria(activeTabData?.kriteria)
      setParamAdvance(activeTabData?.paramsAdvance)
      setIsAdvanceSearch(activeTabData?.isAdvanceSearch)
      setIsShowTable(activeTabData?.isShowTable)
      setFormEditState(activeTabData?.formEditState)
    }
  }, [
    activeTabData?.columnFilters,
    activeTabData?.endDate,
    activeTabData?.globalFilter,
    activeTabData?.page,
    activeTabData?.pagination,
    activeTabData?.showGlobalFilter,
    activeTabData?.sorting,
    activeTabData?.startDate,
    activeTabData?.based,
    activeTabData?.kriteria,
    activeTabData?.paramsAdvance,
    activeTabData?.isAdvanceSearch,
    activeTabData?.isShowTable,
    activeTabData?.formEditState
  ])

  const onSubmitFormData = useCallback(
    (val: any) => {
      try {
        setKriteria(val.kriteria)
        setIsShowTable(true)
        setParamAdvance(val)
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [setKriteria, setIsShowTable, setParamAdvance]
  )

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Grid container>
          <Grid item md={6}>
            <div style={{ display: 'flex' }}>
              <Typography variant='h5'>Total Spend</Typography>
              {!isAdvanceSearch ? (
                <Button
                  sx={{ ml: 2 }}
                  color='primary'
                  size='small'
                  variant='contained'
                  onClick={() => {
                    setIsAdvanceSearch(true)
                    setIsShowTable(false)
                  }}
                >
                  Advance Search
                </Button>
              ) : (
                <Button
                  sx={{ ml: 2, mb: 4 }}
                  color='error'
                  size='small'
                  variant='contained'
                  onClick={() => {
                    setIsAdvanceSearch(false)
                    setIsShowTable(true)
                    dataparams.formEditState = undefined
                    const newDataParams = dataparams

                    if (activeTabData?.formEditState) {
                      dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
                    }
                  }}
                >
                  Close Advance Search
                </Button>
              )}
            </div>
          </Grid>
          {!isAdvanceSearch && (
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
          )}
        </Grid>
        {!isAdvanceSearch && (
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} md={3} onClick={() => setBased(2)}>
              <CardHeaderTop
                active={based === 2}
                icon={<FavoriteTwoTone sx={{ color: '#5b93ff' }} />}
                data={{ name: 'Vendor' }}
              />
            </Grid>
            <Grid item xs={12} md={3} onClick={() => setBased(1)}>
              <CardHeaderTop
                active={based === 1}
                icon={<SportsEsportsTwoTone sx={{ color: '#ffc93a' }} />}
                data={{ name: 'Item' }}
              />
            </Grid>
            <Grid item xs={12} md={3} onClick={() => setBased(3)}>
              <CardHeaderTop
                active={based === 3}
                icon={<ShoppingBagTwoTone sx={{ color: '#605bff' }} />}
                data={{ name: 'Warehouse' }}
              />
            </Grid>
            <Grid item xs={12} md={3} onClick={() => setBased(4)}>
              <CardHeaderTop
                active={based === 4}
                icon={<BusinessCenterTwoTone sx={{ color: '#ff8f6b' }} />}
                data={{ name: 'Division' }}
              />
            </Grid>
          </Grid>
        )}

        {isAdvanceSearch && (
          <Card sx={{ mb: 3 }}>
            <CardHeader title='Advance Search' />
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <AdvanceSearch
                  setFormData={(val: any) => onSubmitFormData(val)}
                  setForm={(val: any) => setFormEditState(val)}
                />
              </Grid>
            </Grid>
          </Card>
        )}
        {isShowTable && (
          <Card>
            <MaterialReactTable
              columns={columns(isAdvanceSearch ? dataAdvance?.result : data?.result)}
              data={isAdvanceSearch ? dataAdvance?.result?.data ?? [] : data?.result?.data ?? []} //data is undefined on first render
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
              rowCount={isAdvanceSearch ? dataAdvance?.result?.totalCount ?? 0 : data?.result?.totalCount ?? 0}
              // rowCount={data?.result?.totalCount ?? 0}
              state={{
                columnFilters,
                globalFilter,
                isLoading,
                pagination,
                showAlertBanner: isAdvanceSearch ? isErrorAdvance : isError,
                showProgressBars: isAdvanceSearch ? isFetchingAdvance : isFetching,
                sorting,
                showGlobalFilter,
                columnVisibility: !isAdvanceSearch
                  ? {
                      vendor_code: based === 2 ? true : false,
                      vendor_name: based === 2 ? true : false,
                      item_code: based === 1 ? true : false,
                      item_desc: based === 1 ? true : false,
                      whse_code: based === 3 ? true : false,
                      whse_name: based === 3 ? true : false,
                      item_prefix: based === 4 ? true : false
                    }
                  : {
                      vendor_code: kriteria.includes('Vendor'),
                      vendor_name: kriteria.includes('Vendor'),
                      item_code: kriteria.includes('Item'),
                      item_desc: kriteria.includes('Item'),
                      whse_code: kriteria.includes('Werehouse'),
                      whse_name: kriteria.includes('Werehouse'),
                      item_prefix: kriteria.includes('Division')
                    }
              }}
              muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
              muiTableBodyCellProps={{ size: 'small' }}
            />
          </Card>
        )}
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    fetchHeader,
    startDate,
    endDate,
    resultEndDate,
    based,
    headerResult?.spendvendor,
    headerResult?.vendor_name,
    headerResult?.spenditem,
    headerResult?.item_code,
    headerResult?.item_desc,
    headerResult?.spendwhse,
    headerResult?.whse_name,
    headerResult?.spenddivision,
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
    theme.palette.mode,
    kriteria,
    setIsShowTable
  ])

  return RenderMain
}

export default MainPage
