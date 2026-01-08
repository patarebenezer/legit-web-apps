/* MUI Imports */
import { Stack, IconButton } from '@mui/material'
import { LoadingButton } from '@mui/lab'

/* Icon Imports */
import { ContentPasteGo, ImportExport, VisibilityOutlined } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import dayjs from 'dayjs'
import isBetween from 'dayjs/plugin/isBetween'
import { getPeriod } from 'src/utils'
import { CustomChip } from 'src/components'
import { numericFormatter } from 'react-number-format'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListGeneratedForecast } from 'src/types'

type IParams = {
  pageSize: number
  pageIndex: number
  onSortButtonClick: () => void
  onClickBtnAnlyze: (_generatedId: string, _analyzeId: string) => void
  loadingId?: string
}

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

dayjs.extend(isBetween)

const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',' })

const columns = (params: IParams): MRT_ColumnDef<IListGeneratedForecast>[] => {
  const { pageSize, pageIndex, loadingId, onSortButtonClick, onClickBtnAnlyze } = params

  return [
    {
      muiTableHeadCellProps: {
        align: 'center'
      },
      muiTableBodyCellProps: {
        align: 'center'
      },
      header: 'No',
      Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
      size: 60
    },
    {
      header: 'Action',
      muiTableHeadCellProps: {
        align: 'center'
      },
      muiTableBodyCellProps: {
        align: 'center'
      },
      Cell: ({ row }) => {
        const isLoading = row.original.id === loadingId
        const isWithdrawn = row.original.status === 'WITHDRAW'
        const isDraft = row.original.status === 'DRAFT'
        const isAuthorized = row.original.status === 'AUTHORIZED'
        const canAnalyze = ['READY_TO_ANALYZED', 'ANALYZED'].includes(row.original.status)
        const currentPeriod = getPeriod()
        const nextPeriod = getPeriod(dayjs(currentPeriod.lastDateOfPeriod).add(1, 'day').format('YYYY-MM-DD'))
        const isInAnalyzePeriod = row.original.forecastDate
          ? dayjs(row.original.forecastDate).isBetween(
              currentPeriod.firstDateOfPeriod,
              nextPeriod.lastDateOfPeriod,
              'day',
              '[]'
            )
          : false
        return (
          <Stack direction='row' spacing={2}>
            <Link
              href={
                isDraft
                  ? `/wms/demand-planner/generate-forecast?draftId=${row.original.id}`
                  : `/wms/demand-planner/generated/${row.original.id}`
              }
              passHref
            >
              <IconButton>
                {isWithdrawn || isAuthorized || isDraft ? <ContentPasteGo /> : <VisibilityOutlined />}
              </IconButton>
            </Link>
            <LoadingButton
              size='small'
              variant='contained'
              loading={isLoading}
              disabled={!canAnalyze || !isInAnalyzePeriod}
              sx={{
                color: isInAnalyzePeriod && canAnalyze && !isLoading ? 'white !important' : undefined
              }}
              onClick={() => onClickBtnAnlyze(row.original.id, row.original.analyzeId)}
            >
              Analyze
            </LoadingButton>
          </Stack>
        )
      }
    },
    {
      header: 'Generated ID',
      accessorKey: 'forecastCode',
      accessorFn: originalRow => originalRow.forecastCode || '-'
    },
    {
      header: 'Forecast Date',
      accessorKey: 'forecastDate',
      accessorFn: originalRow =>
        originalRow.forecastDate ? dayjs(originalRow.forecastDate).format('DD MMMM YYYY - HH:mm:ss') : '-'
    },
    {
      header: 'Status',
      Cell: ({ row }) => {
        const status = row.original.status
        if (!status) return '-'
        return <CustomChip size='small' label={row.original.status} />
      }
    },
    {
      header: 'Counted Analyze',
      accessorKey: 'countedAnalyst',
      accessorFn: originalRow => (originalRow.countedAnalyst == null ? '-' : format(originalRow.countedAnalyst))
    },
    {
      size: 60,
      header: 'Sorter',
      Header: () => (
        <IconButton size='small' onClick={onSortButtonClick}>
          <ImportExport />
        </IconButton>
      )
    }
  ]
}

export default columns
