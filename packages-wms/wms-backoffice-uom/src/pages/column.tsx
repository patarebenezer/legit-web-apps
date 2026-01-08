/* MUI Imports */
import { Box, Tooltip, IconButton } from '@mui/material'

/* Icon Imports */
import { EditOutlined } from '@mui/icons-material'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListUom } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  toggleAction: (_row: IListUom, _action: string) => void,
  pageIndex: number,
  pageSize: number,
  canManage: boolean
): MRT_ColumnDef<IListUom>[] => {
  const columnData: MRT_ColumnDef<IListUom>[] = [
    {
      header: 'No',
      Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
      size: 10
    },
    {
      accessorKey: 'unitOfMeasureValue',
      header: 'UOM',
      Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
      enableSorting: false
    },
    {
      accessorKey: 'unitOfMeasureName',
      header: 'UOM Name',
      enableColumnActions: true,
      Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    },
    {
      accessorKey: 'isBaseUOM',
      header: 'Can Be Used as Base UOM',
      enableSorting: false,
      Cell: ({ cell }) => (cell.getValue<boolean>() === true ? 'true' : 'false'),
      filterFn: 'equals',
      filterVariant: 'select',
      filterSelectOptions: [
        { text: 'true', value: 'true' },
        { text: 'false', value: 'false' }
      ]
    }
  ]

  if (canManage) {
    columnData.splice(1, 0, {
      header: 'Action',
      enableColumnFilter: false,
      Cell: ({ row }) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Tooltip title='Edit'>
            <Box>
              <IconButton
                size='large'
                onClick={() => {
                  toggleAction(row.original, 'edit')
                }}
              >
                <EditOutlined />
              </IconButton>
            </Box>
          </Tooltip>
        </Box>
      )
    })
  }

  return columnData
}

export default columns
