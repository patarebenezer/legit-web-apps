/* React Imports */
import React, { useState, useCallback, useMemo } from 'react'

/* MUI Imports */
import { Card, CardHeader, CardContent, CardActions, Grid, Button, Typography, Breadcrumbs, Stack } from '@mui/material'

/* Icon Imports */
import { NavigateNext, Download } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import dayjs from 'dayjs'
import debounce from 'lodash/debounce'
import MaterialReactTable from 'material-react-table'
import { useRouter } from 'next/router'
import { CustomChip, SubmitConfirmationModal, TableSearch } from 'src/components'
import { LoadingButton } from '@mui/lab'
import { generateForecastColumn } from 'src/helpers'
import { useGetDetailGeneratedFc, usePostAuthorizeOrWithdraw, useGetDownloadPromotion } from 'src/hooks'

/* Type Imports */
import type { ColumnFilter } from '@tanstack/react-table'
import type { PaginationState } from '@tanstack/react-table'
import type { IFormattedResponse } from '../types'
import { IPropsDownloadPromotion } from 'src/types'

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
  <Typography key='3' fontWeight='600'>
    Generate New Forecast
  </Typography>
]

interface IProps {
  generatedId: string
}

const MarketingGeneratedForecastHistoryDetailPage: React.FC<IProps> = props => {
  const { generatedId } = props

  /* States */
  const [confirmationModalState, setConfirmationModalState] = useState({
    open: false,
    description: '',
    onConfirmButtonClick: null as (() => void) | null
  })
  const [columnFilters, setColumnFilters] = useState<ColumnFilter[]>([
    {
      id: 'Nama Promosi',
      value: ''
    }
  ])
  const [selectedAction, setSelectedAction] = useState<'AUTHORIZED' | 'WITHDRAW' | null>(null)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  /* Mutations */
  const {
    mutateAsync: markForecast,
    isLoading: isMarkingForecast,
    isSuccess: isForecastMarked
  } = usePostAuthorizeOrWithdraw()
  const { mutate: mutationExport, isLoading: loadingExportData } = useGetDownloadPromotion()

  /* Queries */
  const { data, isLoading, isSuccess, isError, refetch } = useGetDetailGeneratedFc({ id: generatedId })

  /* Hooks */
  const router = useRouter()

  /* Functions */
  const handleFilterPromotionName = debounce((value: string) => {
    setColumnFilters(prev => [
      {
        ...prev[0],
        value
      }
    ])
  }, 500)

  const handleMarkForecast = async (status: 'AUTHORIZED' | 'WITHDRAW') => {
    setSelectedAction(status)
    try {
      await markForecast({
        id: generatedId,
        status
      })
      refetch()
    } catch (error) {
      // nothing
    } finally {
      setSelectedAction(null)
    }
  }

  const handleExportTableList = useCallback(() => {
    const parsedPromotionJson: IPropsDownloadPromotion | null = data?.data.promotionJson
      ? JSON.parse(data.data.promotionJson)
      : null
    if (parsedPromotionJson) {
      mutationExport(
        {
          forecastCode: data?.data.forecastCode,
          ...parsedPromotionJson,
          promotion_json: {
            data: parsedPromotionJson.promotion_json.data.map(promotion => ({
              ...promotion,
              promo_details: promotion.promo_details ?? '',
              promo_target_menuname: promotion.promo_target_menuname.replace(/,/gi, ';'),
              promo_target_outlet_name: promotion.promo_target_outlet_name.replace(/,/gi, ';'),
              editable: true
            }))
          }
        },
        {
          onSuccess: data => {
            const fileName = `MARKETING_${dayjs().format('YYYY-MM-DD')}.xls`
            const url = window.URL.createObjectURL(new Blob([data]))
            const link = document.createElement('a')
            link.href = url
            link.setAttribute('download', fileName)
            document.body.appendChild(link)
            link.click()
            link.remove()
          }
        }
      )
    }
  }, [data, mutationExport])

  /* Variables */
  const columns = useMemo(() => generateForecastColumn(true), [])

  const formattedResponse: IFormattedResponse | null = useMemo(() => {
    if (!isSuccess) return null

    let parsedPromotionJson = JSON.parse(data.data.promotionJson)
    const status = data.data.status === 'WAITING_TO_AUTHORIZATION' ? 'NEW' : data.data.status
    return {
      data: {
        ...data.data,
        status,
        promotionJson: {
          ...parsedPromotionJson,
          promotion_json: {
            data: parsedPromotionJson.promotion_json.data.map((promo: any) => ({
              ...promo,
              promo_target_menuname: promo.promo_target_menuname.split(','),
              promo_target_outlet_name: promo.promo_target_outlet_name.split(',')
            }))
          }
        }
      }
    }
  }, [isSuccess, data])

  const status = formattedResponse?.data.status
  const isNew = status === 'NEW'

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Request New Forecast'
          sx={{ borderBottom: 1, borderColor: 'divider', mb: 5 }}
          action={status ? <CustomChip size='small' label={status} /> : undefined}
        />
        <CardContent sx={{ borderBottom: 1, borderColor: 'divider', mb: 5 }}>
          <Grid container spacing={5}>
            <Grid item xs={12} md={6}>
              <Typography variant='h6' sx={{ textTransform: 'uppercase' }}>
                Forecast Periode:{' '}
                {formattedResponse?.data.promotionJson.forecast_date
                  ? dayjs(formattedResponse.data.promotionJson.forecast_date).format('MMMM YYYY')
                  : '-'}
              </Typography>
            </Grid>
            {/* <Grid item xs={12}>
              <MaterialReactTable
                columns={seasonalEventColumn()}
                data={[
                  {
                    seasonalEvent: 'Indonesia Independence Day',
                    date: '2023-08-17'
                  }
                ]}
                enableTopToolbar={false}
                enableSorting={false}
                enableColumnActions={false}
                initialState={{ density: 'compact' }}
                muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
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
              />
            </Grid> */}
          </Grid>
        </CardContent>
        <CardContent sx={{ borderBottom: 1, borderColor: 'divider', mb: 5 }}>
          <Grid container spacing={5}>
            <Grid item xs={12}>
              <Typography variant='h6' sx={{ textTransform: 'uppercase' }}>
                Promotion Data
              </Typography>
            </Grid>
            <Grid item xs={12} md>
              <TableSearch
                autoComplete='off'
                placeholder='Search promotion name here'
                value={columnFilters[0].value}
                onValueChange={handleFilterPromotionName}
                onClear={() => setColumnFilters(prev => [{ ...prev[0], value: '' }])}
              />
            </Grid>
            <Grid item xs={12}>
              <MaterialReactTable
                columns={columns}
                data={formattedResponse?.data.promotionJson.promotion_json.data ?? []}
                enableTopToolbar={false}
                enableSorting={false}
                enableColumnActions={false}
                onPaginationChange={setPagination}
                initialState={{ density: 'compact', columnVisibility: { Select: false, Action: false } }}
                muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                state={{
                  isLoading,
                  pagination,
                  showAlertBanner: isError,
                  showColumnFilters: false,
                  columnFilters: columnFilters
                }}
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
              />
            </Grid>
          </Grid>
        </CardContent>
        <CardActions sx={{ justifyContent: 'flex-end' }}>
          {isNew ? (
            <>
              <LoadingButton
                fullWidth
                variant='outlined'
                color='secondary'
                startIcon={<Download />}
                disabled={isLoading}
                loading={loadingExportData}
                onClick={handleExportTableList}
              >
                Export XLS
              </LoadingButton>
              <LoadingButton
                loading={isMarkingForecast && selectedAction === 'WITHDRAW'}
                disabled={(isMarkingForecast && selectedAction !== 'WITHDRAW') || isForecastMarked}
                variant='outlined'
                color='secondary'
                onClick={() => {
                  setConfirmationModalState({
                    open: true,
                    description: 'Are you sure to withdraw ?',
                    onConfirmButtonClick: () => {
                      handleMarkForecast('WITHDRAW')
                      setConfirmationModalState(prev => ({ ...prev, open: false }))
                    }
                  })
                }}
              >
                Withdraw
              </LoadingButton>
              <LoadingButton
                loading={isMarkingForecast && selectedAction === 'AUTHORIZED'}
                disabled={(isMarkingForecast && selectedAction !== 'AUTHORIZED') || isForecastMarked}
                variant='contained'
                onClick={() => {
                  setConfirmationModalState({
                    open: true,
                    description: 'Are you sure to authorize ?',
                    onConfirmButtonClick: () => {
                      handleMarkForecast('AUTHORIZED')
                      setConfirmationModalState(prev => ({ ...prev, open: false }))
                    }
                  })
                }}
              >
                Authorized
              </LoadingButton>
            </>
          ) : (
            <>
              <LoadingButton
                fullWidth
                variant='outlined'
                color='secondary'
                startIcon={<Download />}
                disabled={isLoading}
                loading={loadingExportData}
                onClick={handleExportTableList}
              >
                Export XLS
              </LoadingButton>
              <Button variant='outlined' color='secondary' onClick={() => router.back()}>
                Back
              </Button>
            </>
          )}
        </CardActions>
      </Card>
      <SubmitConfirmationModal
        open={confirmationModalState.open}
        onClose={() => setConfirmationModalState(prev => ({ ...prev, open: false }))}
        description={confirmationModalState.description}
        onConfirmButtonClick={confirmationModalState.onConfirmButtonClick}
      />
    </Stack>
  )
}

export default MarketingGeneratedForecastHistoryDetailPage
