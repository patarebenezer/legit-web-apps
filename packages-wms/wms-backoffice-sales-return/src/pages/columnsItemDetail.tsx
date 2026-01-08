/* eslint-disable unused-imports/no-unused-vars */
import { MRT_ColumnDef } from 'material-react-table'
import { ITypeProductList } from '../types'
import { Box, Tooltip, IconButton } from '@mui/material'
import { UndoOutlined } from '@mui/icons-material'
import dayjs from 'dayjs'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnsItemDetail = (onClick: (_data: ITypeProductList) => void): MRT_ColumnDef<ITypeProductList>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    header: 'Action',
    size: 10,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Open Modal Return'>
          <IconButton
            size='large'
            onClick={() => {
              onClick(row.original)
            }}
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
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : '-'),
    accessorFn: originalRow => (originalRow.expiredDate ? dayjs(originalRow.expiredDate).format('DD MMM YYYY') : '-'),
    accessorKey: 'expiredDate',
    header: 'Expired Date'
  },
  {
    accessorKey: 'uOM',
    header: 'UOM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : '-')
  },
  {
    accessorKey: 'qtyPickAndPack',
    header: 'QTY PICK & PACK',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : '-')
  },
  {
    accessorKey: 'qtyReturn',
    header: 'Qty Return',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : '-')
  }
]

export default columnsItemDetail
