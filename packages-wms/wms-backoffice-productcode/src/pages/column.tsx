/* MUI Imports */
import { Box, Tooltip, IconButton } from '@mui/material'

/* Icon Imports */
import { EditOutlined } from '@mui/icons-material'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListProductCode } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickProductCodeAction: (_row: IListProductCode, _action: string) => void,
  pageSize: number,
  pageIndex: number,
  canManage: boolean
): MRT_ColumnDef<IListProductCode>[] => {
  const columnData: MRT_ColumnDef<IListProductCode>[] = [
    {
      header: 'No',
      Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
      size: 10
    },
    {
      accessorKey: 'code',
      header: 'Product Code',
      enableSorting: false
    },
    {
      accessorKey: 'description',
      header: 'Description',
      enableColumnActions: true
    }
  ]

  if (canManage) {
    columnData.splice(1, 0, {
      header: 'Action',
      enableSorting: false,
      Cell: ({ row }) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Tooltip title='Edit Product Code'>
            <Box>
              <IconButton
                size='large'
                onClick={() => {
                  onClickProductCodeAction(row.original, 'edit')
                }}
              >
                <EditOutlined />
              </IconButton>
            </Box>
          </Tooltip>
        </Box>
      ),
      size: 10
    })
  }

  return columnData
}

export default columns
