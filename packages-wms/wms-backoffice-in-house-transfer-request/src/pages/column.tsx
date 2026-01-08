/* MUI Imports */
import { Box, Tooltip, IconButton } from '@mui/material'

/* Icon Imports */
import { RemoveRedEyeOutlined, EditOutlined } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import { formatSentence } from 'src/utils'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListInHouseTransferRequest } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickItemsEdit: (_row: IListInHouseTransferRequest, action: string) => void,
  pageIndex: number,
  pageSize: number,
  isAccessManage: boolean
): MRT_ColumnDef<IListInHouseTransferRequest>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='View Details'>
          <IconButton
            size='large'
            onClick={() => {
              onClickItemsEdit(row.original, 'detail')
            }}
          >
            <RemoveRedEyeOutlined />
          </IconButton>
        </Tooltip>
        {['DRAFT'].includes(row.original?.status) && isAccessManage && (
          <Tooltip title='Edit'>
            <Box>
              <IconButton
                size='large'
                onClick={() => {
                  onClickItemsEdit(row.original, 'edit')
                }}
              >
                <EditOutlined />
              </IconButton>
            </Box>
          </Tooltip>
        )}
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false,
    size: 10
  },
  {
    accessorKey: 'transferInhouseCode',
    header: 'IH Number'
  },
  {
    accessorKey: 'masterWarehouseName',
    header: 'Warehouse'
  },
  {
    accessorKey: 'warehouseLocationFromName',
    header: 'Origin'
  },
  {
    accessorKey: 'warehouseLocationToName',
    header: 'Destination'
  },
  {
    accessorKey: 'transferDate',
    header: 'Transfer Date',
    Cell: ({ cell, row }) => (row.original.transferDate ? dayjs(cell.getValue<string>()).format('DD MMM YYYY') : ''),
    accessorFn: originalRow => dayjs(originalRow.transferDate).format('YYYY/MM/DD'),
    muiTableHeadCellFilterTextFieldProps: {
      type: 'date'
    },
    sortingFn: 'datetime'
  },
  {
    accessorKey: 'status',
    accessorFn: originalRow => formatSentence(originalRow?.status || ''),
    header: 'Status',
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Draft', value: 'DRAFT' },
      { text: 'New', value: 'NEW' },
      { text: 'In Progress', value: 'IN_PROGRESS' },
      { text: 'Partially Completed', value: 'PARTIALLY_COMPLETED' },
      { text: 'Completed', value: 'COMPLETED' },
      { text: 'Closed', value: 'CLOSED' }
    ]
  }
]

export default columns
