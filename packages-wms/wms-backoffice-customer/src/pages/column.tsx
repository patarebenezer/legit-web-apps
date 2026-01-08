/* eslint-disable unused-imports/no-unused-vars */
import { MRT_ColumnDef } from 'material-react-table'
import { IListCustomer, IListPriceGroup } from '../types'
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
  onClickCustomerAction: (_row: IListCustomer, action: string) => void,
  pageIndex: number,
  pageSize: number,
  isManageAccess: boolean,
  optionPriceGroup: IListPriceGroup[]
): MRT_ColumnDef<IListCustomer>[] => [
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
              onClickCustomerAction(row.original, 'detail')
            }}
          >
            <RemoveRedEyeOutlined />
          </IconButton>
        </Tooltip>
        {isManageAccess && (
          <Tooltip title='Edit Customer'>
            <Box>
              <IconButton
                size='large'
                onClick={() => {
                  onClickCustomerAction(row.original, 'edit')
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
    accessorKey: 'code',
    header: 'Customer Code',
    enableSorting: false
  },
  {
    accessorKey: 'name',
    header: 'Customer Name',
    enableColumnActions: true
  },
  {
    enableSorting: false,
    accessorKey: 'address',
    header: 'Address'
  },
  {
    enableSorting: false,
    accessorKey: 'masterPriceGroupNumber',
    accessorFn: value => `Price ${value.masterPriceGroupNumber}`,
    header: 'Price Group',
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: optionPriceGroup?.map((el, i) => ({ text: `Price ${i + 1}`, value: el.number })) || []
  }
]

export default columns
