/* React Imports */
import React, { useState, useCallback, useEffect, useMemo } from 'react'

/* MUI Imports */
import {
  Card,
  CardContent,
  CardActions,
  Grid,
  Box,
  Button,
  Typography,
  Breadcrumbs,
  Stack,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Menu,
  MenuItem
} from '@mui/material'

/* Icon Imports */
import { ChevronRight, Download, NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import dayjs from 'dayjs'
import debounce from 'lodash/debounce'
import MaterialReactTable from 'material-react-table'
import { useRouter } from 'next/router'
import { getPeriod } from 'src/utils'
import { LoadingButton } from '@mui/lab'
import { analyzedForecastDetailColumn } from 'src/helpers'
import {
  useExportListAllAnalyzeById,
  useGetListDataAllAnalyzeById,
  useRetryGetDetailAnalyzeById,
  useSaveAnalyzeAdjustment
} from 'src/hooks'
import {
  AnalyzeForecastFilterDialog,
  BorderLinearProgress,
  CustomChip,
  GrandTotalTableSection,
  PeriodBar,
  SuccessAnalyzeForecastModal,
  TableSearch
} from 'src/components'

/* Type Imports */
import type { PaginationState } from '@tanstack/react-table'

const breadcrumbs = [
  <Link key='1' href='/' passHref>
    <Typography component='a' sx={{ cursor: 'pointer', textDecoration: 'none' }}>
      Home
    </Typography>
  </Link>,
  <Link key='2' href='/wms/demand-planner' passHref>
    <Typography component='a' sx={{ cursor: 'pointer', textDecoration: 'none' }}>
      Demand Planner
    </Typography>
  </Link>,
  <Link key='3' href='/wms/demand-planner' passHref>
    <Typography component='a' sx={{ cursor: 'pointer', textDecoration: 'none' }}>
      Generate New Forecast
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Analyze Forecast
  </Typography>
]

interface IProps {
  analyzedId: string
}

const DemandPlannerAnalyzeForecastHistoryPage: React.FC<IProps> = props => {
  const { analyzedId } = props

  /* States */
  const [tableFilter, setTableFilter] = useState({
    search: '',
    week: null as number | null
  })
  const [outletFilter, setOutletFilter] = useState<
    Array<{
      outletCode: string
      outletName: string
      label: string
      checked: boolean
    }>
  >([])
  const [isAdjustingQuantity, setIsAdjustingQuantity] = useState(false)
  const [analyzeCodeResponse, setAnalyzeCodeResponse] = useState('')
  const [isInitialLoad, setIsInitialLoad] = useState(true)
  const [isFilterDialogOpen, setIsFilterDialogOpen] = useState(false)
  const [isSuccessAnalyzeForecastModalOpen, setIsSuccessAnalyzeForecastModalOpen] = useState(false)
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)
  const [selectedViewMode, setSelectedViewMode] = useState('All Week')
  const [selectedPlaceViewMode, setSelectedPlaceViewMode] = useState('all')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  /* Hooks */
  const router = useRouter()

  /* Queries */
  const {
    data: analyzeData,
    isLoading,
    isFetching,
    isSuccess,
    isError,
    failureReason,
    refetch
  } = useGetListDataAllAnalyzeById({
    limit: pagination.pageSize,
    pageIndex: pagination.pageIndex,
    orderBy: 'createdAt',
    sortBy: 'desc',
    search: tableFilter.search,
    week: tableFilter.week ?? undefined,
    id: analyzedId,
    outlet: outletFilter
      .reduce((total, outlet) => {
        if (!outlet.checked) return total

        return [...total, outlet.outletCode]
      }, [] as string[])
      .join(',')
  })

  /* Mutations */
  const {
    mutateAsync: retryGetAnalyzeDetail,
    isLoading: isRetryingGetAnalyzeId,
    isSuccess: isSuccessRetryingAnalyze
  } = useRetryGetDetailAnalyzeById()
  const {
    mutateAsync: saveAnalyzeAdjustment,
    isLoading: isSavingAnalyzeAdjustment,
    isSuccess: isAnalyzeAdjustmentSaved
  } = useSaveAnalyzeAdjustment()
  const { mutateAsync: exportAllAnalyze, isLoading: isExportingAllAnalyze } = useExportListAllAnalyzeById()

  /* Variables */
  const open = !!anchorEl
  const status = analyzeData?.status ?? ''
  const isNew = status === 'NEW'
  const isWithdrawn = status === 'WITHDRAW'

  const tableColumns = useMemo(() => {
    return analyzedForecastDetailColumn({
      id: analyzedId,
      outlets: analyzeData?.data?.[0]?.outlet,
      pageSize: pagination.pageSize,
      pageIndex: pagination.pageIndex,
      viewOnly: !isNew && !isWithdrawn,
      onStartUpdateQuantity: () => setIsAdjustingQuantity(true),
      onFinishUpdateQuantity: () => {
        refetch()
        setIsAdjustingQuantity(false)
      }
    })
  }, [refetch, analyzedId, isNew, isWithdrawn, pagination.pageSize, pagination.pageIndex, analyzeData?.data])

  /* Functions */
  const handleRetryGetAnalyzeDetail = useCallback(async () => {
    try {
      await retryGetAnalyzeDetail({ analyzeId: analyzedId })
      refetch()
    } catch (error) {
      // nothing
    }
  }, [retryGetAnalyzeDetail, refetch, analyzedId])

  const handleViewModeClick = useCallback((params: { value: number | null; label: string }) => {
    setSelectedViewMode(params.label)
    setTableFilter(prev => ({
      ...prev,
      week: params.value
    }))
    setAnchorEl(null)
  }, [])

  const handleSaveAnalyzeAdjustment = async () => {
    try {
      const response = await saveAnalyzeAdjustment(analyzedId)
      setAnalyzeCodeResponse(response.analyzeCode)
      setIsSuccessAnalyzeForecastModalOpen(true)
      refetch()
    } catch (error) {
      // nothing
    }
  }

  const handleExportAnalyze = useCallback(async () => {
    let fileName = `ANALYZE_FORECAST-${dayjs().format('YYYY-MM-DD')}.xls`
    try {
      const response = await exportAllAnalyze({
        id: analyzedId,
        outlet: outletFilter.length
          ? outletFilter
              .reduce((total, outlet) => {
                if (!outlet.checked) return total

                return [...total, outlet.outletCode]
              }, [] as string[])
              .join(',')
          : '',
        week: tableFilter.week
      })
      const url = window.URL.createObjectURL(new Blob([response]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', fileName)
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch (error) {
      // nothing
    }
  }, [exportAllAnalyze, analyzedId, tableFilter.week, outletFilter])

  const handleSearchMenu = debounce((value: string) => {
    setTableFilter(prev => ({
      ...prev,
      search: value
    }))
  }, 500)

  /* Effects */
  useEffect(() => {
    if (isSuccess && isInitialLoad) {
      setOutletFilter(
        analyzeData.outlet.map(outlet => ({
          outletCode: outlet.outletCode,
          outletName: outlet.outletName,
          label: outlet.outletName,
          checked: false
        }))
      )
      setIsInitialLoad(false)
    }
  }, [isSuccess, isInitialLoad, analyzeData?.outlet])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardContent
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: 1,
            borderColor: 'divider'
          }}
        >
          <Typography variant='h6'>
            ANALYZED ID:{' '}
            {`${analyzeData?.forecastCode ?? '-'}${analyzeData?.analyzeCode ? ' - ' + analyzeData?.analyzeCode : ''} `}
            {analyzeData?.forecastDate ? (
              <Typography variant='h6' sx={{ display: 'inline', color: 'rgba(76, 78, 100, 0.38)' }}>
                {`(${dayjs(analyzeData.forecastDate).format('DD MMMM YYYY - HH:mm:ss')})`}
              </Typography>
            ) : null}
          </Typography>
          {status ? (
            <Stack direction='row' spacing={2} alignItems='center'>
              <CustomChip size='small' label={status} />
            </Stack>
          ) : null}
        </CardContent>
        {isLoading || ['IN_PROGRESS', 'ERROR'].includes((failureReason as any)?.message ?? '') ? (
          <CardContent sx={{ mt: 5 }}>
            {isLoading || (failureReason as any)?.message === 'IN_PROGRESS' ? (
              <Stack spacing={5} alignItems='center'>
                <Typography align='center' variant='h4'>
                  Analyze in process
                </Typography>
                <Stack spacing={3} sx={{ width: 'fit-content' }}>
                  <Typography color='primary'>Analyze In Progress..</Typography>
                  <BorderLinearProgress sx={{ width: 700 }} />
                </Stack>
              </Stack>
            ) : (
              <Stack spacing={5} alignItems='center'>
                <Typography color='error' align='center' variant='h4'>
                  Analyze process Error
                </Typography>
                <Typography sx={{ maxWidth: 500, fontWeight: 600 }} align='center'>
                  Oops! It seems our servers are taking a bit longer to respond than usual. We apologize for the
                  inconvenience.
                </Typography>
                <Stack direction='row' spacing={2} sx={{ width: '100%', maxWidth: 400 }}>
                  <Button fullWidth variant='outlined' onClick={() => router.back()}>
                    Close
                  </Button>
                  <LoadingButton
                    fullWidth
                    variant='contained'
                    loading={isRetryingGetAnalyzeId}
                    disabled={isSuccessRetryingAnalyze}
                    onClick={handleRetryGetAnalyzeDetail}
                  >
                    Retry
                  </LoadingButton>
                </Stack>
              </Stack>
            )}
          </CardContent>
        ) : (
          <>
            <PeriodBar forecastDate={analyzeData?.forecastDate} />
            <CardContent sx={{ borderBottom: 1, borderColor: 'divider', mb: 5 }}>
              <Grid container spacing={5} alignItems='center'>
                <Grid item xs='auto'>
                  <Typography>View by: </Typography>
                </Grid>
                <Grid item xs>
                  <FormControl>
                    <RadioGroup
                      row
                      value={selectedPlaceViewMode}
                      onChange={(_, value) => {
                        setSelectedPlaceViewMode(value)
                        if (value === 'all') refetch()
                      }}
                    >
                      <FormControlLabel value='all' control={<Radio />} label='Outlet' />
                      <FormControlLabel value='grand-total' control={<Radio />} label='Grand Total' />
                    </RadioGroup>
                  </FormControl>
                </Grid>
                {!isNew && !isWithdrawn ? (
                  <Grid item xs='auto'>
                    <Typography display='inline-block' sx={{ marginRight: 2 }}>
                      Filter By:
                    </Typography>
                    <Button variant='outlined' endIcon={<ChevronRight />} onClick={e => setAnchorEl(e.currentTarget)}>
                      {selectedViewMode}
                    </Button>
                    <Menu anchorEl={anchorEl} open={open} onClose={() => setAnchorEl(null)}>
                      <MenuItem onClick={() => handleViewModeClick({ value: null, label: 'All Week' })}>
                        All Week
                      </MenuItem>
                      {Array.from(new Array(getPeriod(analyzeData?.forecastDate).totalWeeksInPeriod), (_, index) => (
                        <MenuItem onClick={() => handleViewModeClick({ value: index + 1, label: `Week ${index + 1}` })}>
                          Week {index + 1}
                        </MenuItem>
                      ))}
                    </Menu>
                  </Grid>
                ) : null}
                <Grid item xs={12}>
                  {selectedPlaceViewMode === 'grand-total' ? (
                    <GrandTotalTableSection
                      id={analyzedId}
                      viewOnly={!isNew && !isWithdrawn}
                      outletFilter={outletFilter}
                      week={tableFilter.week}
                      onFilterButtonClick={() => setIsFilterDialogOpen(true)}
                      onStartUpdateQuantity={() => setIsAdjustingQuantity(true)}
                      onFinishUpdateQuantity={() => setIsAdjustingQuantity(false)}
                    />
                  ) : (
                    <Box sx={{ border: '1px solid #CBD5E1', borderRadius: '16px', overflow: 'hidden' }}>
                      <Grid container spacing={5} sx={{ p: 5, alignItems: 'center' }}>
                        <Grid item xs={12} md>
                          <TableSearch
                            placeholder='Search item here'
                            value={tableFilter.search}
                            onValueChange={handleSearchMenu}
                            onClear={() =>
                              setTableFilter(prev => ({
                                ...prev,
                                search: ''
                              }))
                            }
                          />
                        </Grid>
                        <Grid item xs={12} md='auto'>
                          <Button fullWidth size='large' variant='outlined' onClick={() => setIsFilterDialogOpen(true)}>
                            Filter
                          </Button>
                        </Grid>
                      </Grid>
                      <MaterialReactTable
                        manualPagination
                        enableStickyFooter
                        enableStickyHeader
                        enableSorting={false}
                        enableTopToolbar={false}
                        enableColumnActions={false}
                        onPaginationChange={setPagination}
                        rowCount={analyzeData?.total ?? 0}
                        initialState={{ density: 'compact' }}
                        muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                        state={{
                          isLoading,
                          pagination,
                          showAlertBanner: isError,
                          showProgressBars: isFetching
                        }}
                        columns={tableColumns}
                        data={
                          analyzeData?.data.map(data => {
                            const { outlet: outlets } = data
                            const result: Record<string, string | number> = {
                              itemCode: data.itemCode,
                              itemName: data.itemName,
                              unitOfMeasure: data.unitOfMeasure
                            }
                            outlets.forEach(outlet => (result[outlet.outletCode] = outlet.qty))

                            return result
                          }) ?? []
                        }
                        muiTableBodyRowProps={() => ({
                          sx: {
                            backgroundColor: '#FFFFFF',
                            cursor: 'pointer'
                          }
                        })}
                        muiTableHeadRowProps={() => ({
                          sx: {
                            backgroundColor: '#F5F5F7'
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
                      />
                    </Box>
                  )}
                </Grid>
              </Grid>
            </CardContent>
            <CardActions sx={{ justifyContent: 'flex-end' }}>
              <LoadingButton
                fullWidth
                variant='contained'
                loading={isSavingAnalyzeAdjustment}
                disabled={(!isNew && !isWithdrawn) || isAdjustingQuantity || isAnalyzeAdjustmentSaved}
                onClick={handleSaveAnalyzeAdjustment}
              >
                Save Result
              </LoadingButton>
              <LoadingButton
                fullWidth
                variant='outlined'
                color='secondary'
                startIcon={<Download />}
                disabled={isNew || isWithdrawn || isLoading}
                loading={isExportingAllAnalyze}
                onClick={handleExportAnalyze}
              >
                Export XLS
              </LoadingButton>
            </CardActions>
          </>
        )}
      </Card>
      <SuccessAnalyzeForecastModal
        forecastCode={analyzeData?.forecastCode}
        analyzeCode={analyzeCodeResponse}
        open={isSuccessAnalyzeForecastModalOpen}
        onClose={() => setIsSuccessAnalyzeForecastModalOpen(false)}
      />
      <AnalyzeForecastFilterDialog
        open={isFilterDialogOpen}
        defaultValues={outletFilter}
        onClose={() => setIsFilterDialogOpen(false)}
        onSubmit={formValues => {
          setOutletFilter(formValues)
          setIsFilterDialogOpen(false)
        }}
      />
    </Stack>
  )
}

export default DemandPlannerAnalyzeForecastHistoryPage
