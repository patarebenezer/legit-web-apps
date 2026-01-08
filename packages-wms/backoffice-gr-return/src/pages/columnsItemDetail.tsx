/* eslint-disable unused-imports/no-unused-vars */
import { MRT_ColumnDef } from 'material-react-table'
import { ITypeProductList } from '../types'
import { Box, Tooltip, IconButton } from '@mui/material'
import { UndoOutlined } from '@mui/icons-material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnsItemDetail = (
  onClick: (_data: ITypeProductList, _idx: number) => void
): MRT_ColumnDef<ITypeProductList>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    id: 'action',
    header: 'Action',
    size: 10,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Open Modal Return'>
          <IconButton
            size='large'
            onClick={() => {
              onClick(row.original, row.index)
            }}
            disabled={row.original.status === 'CLOSED'}
          >
            <UndoOutlined />
          </IconButton>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'productCode',
    header: 'Item Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : '-')
  },
  {
    accessorKey: 'productName',
    header: 'Item Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : '-')
  },
  {
    accessorKey: 'qtyReceived',
    header: 'Receive Qty',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : '-')
  },
  {
    accessorKey: 'qtyBucket',
    header: 'Basket QTY',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : '-')
  },
  {
    accessorKey: 'bucketCode',
    header: 'Basket Number',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : '-')
  },
  {
    accessorKey: 'qtyReturned',
    header: 'Returned Qty',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : '-')
  }
]

export default columnsItemDetail
