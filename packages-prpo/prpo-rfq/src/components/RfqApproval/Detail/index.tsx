import { useMemo, useState } from 'react'

import { Box, CardHeader, Grid, Typography, useTheme } from '@mui/material'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

// import { useAppSelector } from 'prpo/src/hooks/useStore'
import { CoreUtilsNumbro } from '@prpo/utils'
import columns from './column'

interface IProps {
  showGlobalFilter: boolean
  globalFilter: string
  rfqNumSelected: string
  dataLineDetail: any
  showPricing: boolean
  isFetching: boolean
  isError?: boolean
  isLoading?: boolean
  setGlobalFilter: (_val: string) => void
  setShowGlobalFilter: (_val: any) => void
}

export function RfqApprovalDetail(props: IProps) {
  const {
    globalFilter,
    rfqNumSelected,
    dataLineDetail,
    showPricing,
    isFetching,
    isError,
    isLoading,
    setGlobalFilter,
    setShowGlobalFilter,
    showGlobalFilter
  } = props

  const theme = useTheme()

  const [rowSelection, setRowSelection] = useState<any>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const rfqReason = dataLineDetail?.rfq_header?.rfq_reason
  const rfqReasonSplit = rfqReason?.split('\n')
  // console.log(rfqReasonSplit)
  const renderMain = useMemo(() => {
    return (
      <>
        <CardHeader title={`Detail Approval ${rfqNumSelected}`} />
        <Box>
          <MaterialReactTable
            columns={columns(rfqNumSelected)}
            data={dataLineDetail?.rfq_detail || []}
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            enableStickyHeader
            enableStickyFooter
            enablePagination={false}
            getRowId={(row: any) => row.id}
            enableGlobalFilter
            enableColumnFilters={false}
            enableDensityToggle={false}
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
            // renderTopToolbarCustomActions={renderToolbar}
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={setGlobalFilter}
            onPaginationChange={setPagination}
            onSortingChange={setSorting}
            onRowSelectionChange={setRowSelection}
            onShowGlobalFilterChange={setShowGlobalFilter}
            positionToolbarAlertBanner='bottom'
            // rowCount={data?.totalCount ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting,
              rowSelection,
              showGlobalFilter
            }}
            muiTableContainerProps={{ sx: { maxHeight: '250px' } }}
            muiTableBodyCellProps={{ size: 'small' }}
          />
          {showPricing && (
            <Box>
              <Typography variant='body1' sx={{ mt: 5, fontWeight: 700 }}>
                Total Purchase
              </Typography>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  {dataLineDetail?.totalpurchase?.map((e: any, idx: any) => (
                    <Box sx={{ display: 'flex', gap: 5 }}>
                      <Grid item xs={7}>
                        <Typography variant='body2'>{e.vendor_name}</Typography>
                      </Grid>
                      <Grid item xs={5} sx={{ textAlign: 'right' }}>
                        <Typography variant='body2'>{CoreUtilsNumbro.default.formatCurrency(e.total)}</Typography>
                      </Grid>
                    </Box>
                  ))}
                </Grid>
              </Grid>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', gap: 5 }}>
                    <Grid item xs={7}>
                      <Typography variant='body2' sx={{ fontWeight: 800 }}>
                        Total
                      </Typography>
                    </Grid>
                    <Grid item xs={5} sx={{ textAlign: 'right' }}>
                      <Typography variant='body2' sx={{ fontWeight: 800 }}>
                        {CoreUtilsNumbro.default.formatCurrency(dataLineDetail?.grand_total)}
                      </Typography>
                    </Grid>
                  </Box>
                </Grid>
              </Grid>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <Box sx={{ paddingX: 1, mt: 3 }}>
                    <Typography variant='body1' sx={{ fontWeight: 700 }}>
                      Reason
                    </Typography>
                    <>
                      {rfqReasonSplit === undefined ? (
                        <Typography variant='body2'>-</Typography>
                      ) : (
                        <>
                          {rfqReasonSplit?.map((item: any, idx: any) => (
                            <Box sx={{ paddingX: 1 }}>
                              <Typography variant='body2' key={idx}>
                                {item}
                              </Typography>
                            </Box>
                          ))}
                        </>
                      )}
                    </>
                  </Box>
                </Grid>
              </Grid>
              <Grid container spacing={1}>
                <Typography variant='body1' sx={{ mt: 5, mb: 1, fontWeight: 700 }}>
                  Attachment
                </Typography>
                <Grid container spacing={1} sx={{ mb: 5 }}>
                  {dataLineDetail?.rfq_attachment?.map((e: any, idx: any) => (
                    <Grid item xs={12} key={idx}>
                      <a href={`${e.fullpath}`} target='_blank' className='guidance_link' rel='noreferrer'>
                        <Typography
                          variant='body2'
                          color='primary'
                          sx={{ cursor: 'pointer' }}
                          className='guidance_link'
                        >
                          {e.filename}
                        </Typography>
                      </a>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Box>
          )}
        </Box>
      </>
    )
  }, [
    rfqNumSelected,
    dataLineDetail?.rfq_detail,
    dataLineDetail?.totalpurchase,
    dataLineDetail?.grand_total,
    dataLineDetail?.rfq_attachment,
    isError,
    setGlobalFilter,
    setShowGlobalFilter,
    columnFilters,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    sorting,
    rowSelection,
    showGlobalFilter,
    showPricing,
    rfqReasonSplit,
    theme.palette.mode
  ])

  return renderMain
}

export default RfqApprovalDetail
