/* eslint-disable unused-imports/no-unused-vars */
import { MRT_ColumnDef } from 'material-react-table'
import { IListBrand } from '../types'
import { Box, Tooltip, IconButton } from '@mui/material'
import { EditOutlined } from '@mui/icons-material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickBrandAction: (_row: IListBrand) => void,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<IListBrand>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    id: 'action',
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Edit Brand'>
          <Box>
            <IconButton
              size='large'
              onClick={() => {
                onClickBrandAction(row.original)
              }}
            >
              <EditOutlined />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    ),
    size: 10,
    enableColumnFilter: false,
    enableSorting: true
  },
  {
    accessorKey: 'brandCode',
    header: 'Brand Code',
    enableSorting: true
  },
  {
    accessorKey: 'brandName',
    header: 'Brand Name',
    enableColumnActions: true
  },
  {
    accessorKey: 'sitesCode',
    header: 'Sites Code',
    enableSorting: true,
    enableColumnActions: true
  }
]

export default columns
