/* MUI Imports */
import { IconButton } from '@mui/material'

/* Icon Imports */
import { ContentPasteGo, VisibilityOutlined } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import dayjs from 'dayjs'
import isBetween from 'dayjs/plugin/isBetween'
import { CustomChip } from 'src/components'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListAnalyzedForecast } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

dayjs.extend(isBetween)

const columns = (pageSize: number, pageIndex: number): MRT_ColumnDef<IListAnalyzedForecast>[] => [
  {
    header: 'No',
    muiTableHeadCellProps: {
      align: 'center'
    },
    muiTableBodyCellProps: {
      align: 'center'
    },
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 60
  },
  {
    header: 'Action',
    size: 120,
    muiTableHeadCellProps: {
      align: 'center'
    },
    muiTableBodyCellProps: {
      align: 'center'
    },
    Cell: ({ row }) => {
      const isWithdrawn = row.original.analyzeStatus === 'WITHDRAW'

      return (
        <Link href={`/wms/demand-planner/analyze/${row.original.analyzeId}`} passHref>
          <IconButton>{isWithdrawn ? <ContentPasteGo /> : <VisibilityOutlined />}</IconButton>
        </Link>
      )
    }
  },
  {
    header: 'Generated ID',
    accessorKey: 'forecastCode',
    accessorFn: originalRow => originalRow.forecastCode || '-'
  },
  {
    header: 'Analyzed ID',
    accessorKey: 'analyzeId',
    accessorFn: originalRow => originalRow.analyzeCode || '-'
  },
  {
    header: 'Analyzed Date',
    accessorKey: 'analyzeStatusDate',
    accessorFn: originalRow =>
      originalRow.analyzeStatusDate ? dayjs(originalRow.analyzeStatusDate).format('DD MMMM YYYY - HH:mm:ss') : '-'
  },
  {
    header: 'Status',
    Cell: ({ row }) => {
      const status = row.original.analyzeStatus
      if (!status) return '-'
      return <CustomChip size='small' label={row.original.analyzeStatus} />
    }
  }
]

export default columns
