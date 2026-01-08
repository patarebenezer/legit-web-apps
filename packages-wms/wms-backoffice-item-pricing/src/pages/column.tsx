/* eslint-disable unused-imports/no-unused-vars */
import { MRT_ColumnDef } from 'material-react-table'
import { IListData } from '../types'
import { Box, Tooltip, IconButton } from '@mui/material'
import { RemoveRedEyeOutlined, EditOutlined } from '@mui/icons-material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickItemPricingAction: (_row: IListData, action: string) => void,
  pageIndex: number,
  pageSize: number,
  isAccessManage: boolean
): MRT_ColumnDef<IListData>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10,
    enableHiding: false
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='View Details'>
          <IconButton
            size='large'
            onClick={() => {
              onClickItemPricingAction(row.original, 'detail')
            }}
          >
            <RemoveRedEyeOutlined />
          </IconButton>
        </Tooltip>
        {isAccessManage && (
          <Tooltip title='Edit Item Pricing'>
            <Box>
              <IconButton
                size='large'
                onClick={() => {
                  onClickItemPricingAction(row.original, 'edit')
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
    enableHiding: false
  },
  {
    enableSorting: false,
    accessorKey: 'product.code',
    header: 'Item Code',
    enableHiding: false
  },
  {
    accessorKey: 'product.name',
    header: 'Item Name',
    enableHiding: false,
    enableColumnActions: true
  },
  {
    accessorKey: 'unitOfMeasure.name',
    enableSorting: false,
    header: 'uom',
    enableHiding: false
  }
]
export default columns
