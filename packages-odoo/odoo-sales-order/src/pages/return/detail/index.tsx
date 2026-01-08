import React, { FC, useCallback, useMemo, useState, useEffect } from 'react'
import MaterialReactTable from 'material-react-table'
import type { PaginationState, ColumnFiltersState } from '@tanstack/react-table'
import columns from './column'
import { Card, CardHeader, Breadcrumbs, Typography, Grid } from '@mui/material'
import { useAppSelector, useAppDispatch } from 'odoo/src/hooks/useStore'
import { NavigateNext } from '@mui/icons-material'
import Link from 'next/link'
import { useSOReturDetailGetList, useRefreshToken, useSOReturHeadGetList } from 'src/hooks'
import { filterString, filterBoolean, filterInteger, filterDateFrom, filterDateTo, refreshToken } from 'src/utils'
import { ModalError } from 'src/components'
import { useRouter } from 'next/router'

const breadcrumbs = [
  <Link key='1' passHref href='/sales-order/return' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>SO Return</Typography>
  </Link>,
  <Typography key='2' fontWeight='600'>
    SO Return Detail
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
  const [openModal, setOpenModal] = useState<boolean>(false)

  const HandleClickError = useCallback(() => {
    setOpenModal(true)
  }, [])

  const dataTable = useSOReturDetailGetList({
    page: pagination.pageIndex,
    pageSize: pagination.pageSize,
    idSalesOrderReturnHeader: router.query.id,
    itemCode: filterString('item_code', columnFilters),
    idOdooGR: filterInteger('id_odoo_delivery', columnFilters),
    nameOdooGR: filterString('name_odoo_delivery', columnFilters),
    numberGR: filterString('number_delivery', columnFilters),
    quantityDone: filterInteger('quantity_done', columnFilters),
    isSend: filterBoolean('is_send', columnFilters),
    dateGRFrom: filterDateFrom('date_delivery', columnFilters),
    dateGRTo: filterDateTo('date_delivery', columnFilters),
    createdAtFrom: filterDateFrom('created_at', columnFilters),
    createdAtTo: filterDateTo('created_at', columnFilters),
    createdBy: filterString('created_by', columnFilters)
  })
  const { data, isError, refetch, isFetching, isLoading } = dataTable

  const dataTableHeader = useSOReturHeadGetList({
    page: 0,
    pageSize: 10,
    id: router.query.id
  })
  const { data: dataHeader } = dataTableHeader

  const valueDate = useCallback(() => {
    const date = dataHeader?.data[0]?.created_at.split('-')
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
        title: 'Reference',
        value: `:${dataHeader?.data[0]?.number_so ? dataHeader?.data[0]?.number_so : ''}`
      },
      {
        title: 'Accounting Date',
        value: `:${valueDate() ? valueDate() : ''}`
      }
    ]
  }, [dataHeader?.data, valueDate])

  useEffect(() => {
    if (data?.code) {
      refreshToken(mutation, authRedux.refresh_token, dispatch)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <CardHeader title='SO Return Detail' />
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
            columns={columns(HandleClickError, dataHeader?.data[0].error_message)}
            data={data?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: true, density: 'compact' }}
            manualPagination
            enableSorting={false}
            enableHiding={false}
            enableGlobalFilter={false}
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
            muiTableContainerProps={{ sx: { maxHeight: '450px' } }}
            muiTableBodyCellProps={{ size: 'small' }}
          />
        </Card>
        <ModalError
          openModal={openModal}
          toggle={() => setOpenModal(false)}
          errorMessage={dataHeader?.data[0].error_message}
        />
      </>
    )
  }, [
    dataHeaderJournal,
    HandleClickError,
    dataHeader?.data,
    data?.data,
    data?.totalFilter,
    pagination,
    isFetching,
    isLoading,
    isError,
    openModal
  ])

  return RenderMain
}

export default MainPage
