/* MUI Imports */
import { IconButton } from '@mui/material'

/* Icon Imports */
import { ContentPasteGo, VisibilityOutlined } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import dayjs from 'dayjs'
import { CustomChip } from 'src/components'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListGeneratedForecast } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (pageSize: number, pageIndex: number): MRT_ColumnDef<IListGeneratedForecast>[] => [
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
    muiTableHeadCellProps: {
      align: 'center'
    },
    muiTableBodyCellProps: {
      align: 'center'
    },
    header: 'Action',
    Cell: ({ row }) => {
      const status = row.original.status === 'WAITING_TO_AUTHORIZATION' ? 'NEW' : row.original.status
      const isNew = status === 'NEW'
      return (
        <Link href={`/wms/demand-planner/generated/${row.original.id}`} passHref>
          <IconButton>{isNew ? <ContentPasteGo /> : <VisibilityOutlined />}</IconButton>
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
    header: 'Forecast Date',
    accessorKey: 'forecastDate',
    accessorFn: originalRow =>
      originalRow.forecastDate ? dayjs(originalRow.forecastDate).format('DD MMMM YYYY - HH:mm:ss') : '-'
  },
  {
    header: 'Status',
    Cell: ({ row }) => {
      const status = row.original.status === 'WAITING_TO_AUTHORIZATION' ? 'NEW' : row.original.status
      if (!status) return '-'
      return <CustomChip size='small' label={status} />
    }
  }
]

export default columns
