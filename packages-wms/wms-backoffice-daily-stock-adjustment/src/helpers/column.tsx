/* eslint-disable unused-imports/no-unused-vars */
import type { MRT_ColumnDef } from 'material-react-table'
import type { ITypeListInventoryAdjustment } from 'src/types'
import { Box, Tooltip, IconButton } from '@mui/material'
import { RemoveRedEyeOutlined, EditOutlined } from '@mui/icons-material'
import dayjs from 'dayjs'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickAction: (_row: ITypeListInventoryAdjustment, action: string) => void,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<ITypeListInventoryAdjustment>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title={row.original.status === 'WITHDRAW' ? 'Edit Withdraw' : 'View Details'}>
          <IconButton
            size='large'
            onClick={() => {
              onClickAction(row.original, row.original.status === 'WITHDRAW' ? 'edit' : 'detail')
            }}
          >
            {row.original.status === 'WITHDRAW' ? <EditOutlined /> : <RemoveRedEyeOutlined />}
          </IconButton>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false,
    size: 20
  },
  {
    accessorKey: 'inventoryAdjustmentNumber',
    header: 'Stock Adjustment Number'
  },
  {
    Cell: ({ cell }) => dayjs(cell.getValue<string>()).format('DD MMM YYYY'),
    accessorKey: 'date',
    header: 'Date',
    muiTableHeadCellFilterTextFieldProps: {
      type: 'date'
    },
    sortingFn: 'datetime'
  },
  {
    accessorKey: 'warehouseName',
    header: 'Warehouse'
  },
  {
    accessorKey: 'status',
    accessorFn: originalRow => originalRow.status,
    header: 'Status',
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'New', value: 'NEW' },
      { text: 'Withdraw', value: 'WITHDRAW' },
      { text: 'Authorized', value: 'AUTHORIZED' }
    ]
  }
]

export default columns
