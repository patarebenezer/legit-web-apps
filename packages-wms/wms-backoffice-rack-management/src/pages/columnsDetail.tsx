import { MRT_ColumnDef } from 'material-react-table'
import { TLevelList } from '../types'
import { Box, Tooltip, IconButton } from '@mui/material'
import { EditOutlined, DeleteOutline, PrintOutlined } from '@mui/icons-material'
import { numericFormatter } from 'react-number-format'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',' })

const columnsDetail = (
  onDeleteList: (_idx: number) => void,
  onClickEdit: (_data: TLevelList, _idx: number) => void,
  onClickPrint: (_rackId: string) => void
): MRT_ColumnDef<TLevelList>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    accessorKey: 'rackNumber',
    header: 'ID Level',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <>-</>)
  },
  {
    accessorKey: 'levelName',
    header: 'Level Name'
  },
  {
    accessorKey: 'capacity',
    header: 'Capacity',
    accessorFn: originalRow => (originalRow.capacity == null ? '-' : `${format(originalRow.capacity)} Kg`)
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Edit'>
          <IconButton size='large' onClick={() => onClickEdit(row.original, row.index)}>
            <EditOutlined />
          </IconButton>
        </Tooltip>
        <Tooltip title='Delete'>
          <IconButton size='large' onClick={() => onDeleteList(row.index)} disabled={Boolean(row.original.rackId)}>
            <DeleteOutline />
          </IconButton>
        </Tooltip>
        <Tooltip title='Print'>
          <IconButton
            size='large'
            disabled={Boolean(!row.original.rackId)}
            onClick={() => onClickPrint(row.original.rackId)}
          >
            <PrintOutlined />
          </IconButton>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  }
]

export default columnsDetail
