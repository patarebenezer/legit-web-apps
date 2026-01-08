/* eslint-disable unused-imports/no-unused-vars */
import { MRT_ColumnDef } from 'material-react-table'
import { ITypeListInventoryAdjustment } from '../types'
import { Box, Tooltip, IconButton } from '@mui/material'
import { ContentPasteGoOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'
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
        <Tooltip title={row.original.status === 'AUTHORIZED' ? 'View' : 'Process'}>
          <IconButton
            size='large'
            onClick={() => {
              onClickAction(row.original, 'process')
            }}
          >
            {row.original.status === 'AUTHORIZED' ? <RemoveRedEyeOutlined /> : <ContentPasteGoOutlined />}
          </IconButton>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false,
    size: 10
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
    accessorKey: 'type',
    header: 'Transaction Type',
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Monthly', value: 'MONTHLY' },
      { text: 'Daily', value: 'DAILY' }
    ]
  },
  {
    accessorKey: 'brand',
    header: 'Brand'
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
