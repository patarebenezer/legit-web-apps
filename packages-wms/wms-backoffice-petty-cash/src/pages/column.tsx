/* MUI Imports */
import { Box, Tooltip, IconButton } from '@mui/material'
import { RemoveRedEyeOutlined } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import { numericFormatter } from 'react-number-format'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { ITypeListTable } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',' })

const columns = (
  onClickAction: (_row: ITypeListTable) => void,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<ITypeListTable>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Action',
    size: 10,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='View Details'>
          <IconButton
            size='large'
            onClick={() => {
              onClickAction(row.original)
            }}
          >
            <RemoveRedEyeOutlined />
          </IconButton>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'code',
    header: 'PC Number'
  },
  {
    Cell: ({ cell, row }) => (row?.original.createdAt ? dayjs(cell.getValue<string>()).format('DD MMM YYYY') : ''),
    accessorFn: originalRow => dayjs(originalRow.createdAt).format('YYYY/MM/DD'),
    accessorKey: 'createdAt',
    header: 'Created Date',
    muiTableHeadCellFilterTextFieldProps: {
      type: 'date'
    },
    sortingFn: 'datetime',
    filterVariant: 'range'
  },
  {
    accessorKey: 'warehouse',
    header: 'Warehouse Name'
  },
  {
    accessorKey: 'reason',
    header: 'Reason'
  },
  {
    accessorKey: 'amount',
    header: 'Amount',
    accessorFn: originalRow => (originalRow.amount == null ? '-' : `Rp ${format(originalRow.amount)} `)
  }
]

export default columns
