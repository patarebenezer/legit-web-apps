import React, { FC, useCallback, useMemo, useState, useEffect } from 'react'
import MaterialReactTable from 'material-react-table'
import type { PaginationState, ColumnFiltersState } from '@tanstack/react-table'
import columns from './column'
import { Card, CardHeader, Breadcrumbs, Typography, Grid } from '@mui/material'
import { useAppSelector, useAppDispatch } from 'odoo/src/hooks/useStore'
import { NavigateNext } from '@mui/icons-material'
import Link from 'next/link'
import { useJournalTrxDetailGetList, useRefreshToken, useJournalTrxHeadGetList } from 'src/hooks'
import { filterInteger, filterString, filterDateTo, filterDateFrom, refreshToken } from 'src/utils'
import { useRouter } from 'next/router'

const breadcrumbs = [
  <Link key='1' passHref href='/journal/memorial-journal' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Memorial Journal</Typography>
  </Link>,
  <Typography key='2' fontWeight='600'>
    Detail Memorial Journal
  </Typography>
]

const MainPage: FC<{}> = () => {
  const mutation = useRefreshToken()
  const dispatch = useAppDispatch()
  const router = useRouter()

  const authRedux = useAppSelector(state => state.auth?.data)

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const dataTableHeader = useJournalTrxHeadGetList({
    page: pagination.pageIndex,
    pageSize: pagination.pageSize,
    id: router.query.id
  })
  const { data: dataHeader } = dataTableHeader

  const dataTable = useJournalTrxDetailGetList({
    page: pagination.pageIndex,
    pageSize: pagination.pageSize,
    idJournalHeader: router.query.id,
    region: filterString('region', columnFilters),
    brand: filterString('brand', columnFilters),
    outlet: filterString('outlet', columnFilters),
    accountCodeDebit: filterString('account_code_debit', columnFilters),
    accountCodeCredit: filterString('account_code_credit', columnFilters),
    amountCredit: filterInteger('amount_credit', columnFilters),
    amountDebit: filterInteger('amount_debit', columnFilters),
    createdAtFrom: filterDateFrom('created_at', columnFilters),
    createdAtTo: filterDateTo('created_at', columnFilters),
    createdBy: filterString('created_by', columnFilters)
  })
  const { data, isError, isFetching, isLoading } = dataTable

  const valueDate = useCallback(() => {
    const date = dataHeader?.data[0]?.date_trx.split('-')
    if (date) {
      const dd = date[2]
      const mm = date[1]
      const yyyy = date[0]

      const outputDate = `${dd}/${mm}/${yyyy}`

      return outputDate
    }
  }, [dataHeader?.data])

  const dataHeaderJournal = useMemo(() => {
    return [
      {
        title: 'Source',
        value: `:${dataHeader?.data[0]?.source ? dataHeader?.data[0]?.source : ''}`
      },
      {
        title: 'Accounting Date',
        value: `:${valueDate() ? valueDate() : ''}`
      },
      {
        title: 'Reference',
        value: `:${dataHeader?.data[0]?.number ? dataHeader?.data[0]?.number : ''}`
      },
      {
        title: 'Journal',
        value: `:${dataHeader?.data[0]?.name_trx ? dataHeader?.data[0]?.name_trx : ''}`
      }
    ]
  }, [dataHeader?.data, valueDate])

  useEffect(() => {
    if (data?.data) {
      refreshToken(mutation, authRedux.refresh_token, dispatch)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <CardHeader title='Memorial Journal' />
          <Grid container spacing={1} sx={{ paddingInline: 3 }}>
            {dataHeaderJournal.map((value: any, index: number) => (
              <React.Fragment key={index}>
                <Grid item xs={6} md={3}>
                  <Typography variant='body1' sx={{ fontWeight: 900, marginInline: 5 }}>
                    {value?.title}
                  </Typography>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Typography>{value?.value}</Typography>
                </Grid>
              </React.Fragment>
            ))}
          </Grid>
          <MaterialReactTable
            columns={columns()}
            data={data?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: true, density: 'compact' }}
            manualPagination
            enableSorting={false}
            enableGlobalFilter={false}
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableStickyHeader
            enableStickyFooter
            muiLinearProgressProps={({}) => ({
              color: 'inherit',
              sx: { color: '#b95b8c !important' }
            })}
            muiTableBodyRowProps={() => ({
              sx: {
                backgroundColor: '#FFFFFF'
              }
            })}
            muiTableHeadRowProps={() => ({
              sx: {
                backgroundColor: '#F5F5F7'
              }
            })}
            onColumnFiltersChange={setColumnFilters}
            onPaginationChange={setPagination}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.totalFilter ?? 0}
            state={{
              pagination,
              showProgressBars: isFetching,
              isLoading
            }}
            muiToolbarAlertBannerProps={
              isError
                ? {
                    color: 'error',
                    children: 'Error loading data'
                  }
                : undefined
            }
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
            muiTableBodyCellProps={{ size: 'small' }}
          />
        </Card>
      </>
    )
  }, [dataHeaderJournal, data?.data, data?.totalFilter, pagination, isFetching, isLoading, isError])

  return RenderMain
}

export default MainPage
