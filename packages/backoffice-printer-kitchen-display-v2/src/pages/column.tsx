import { MRT_ColumnDef } from 'material-react-table'
import { IPropListPrinterKitchenDisplay } from '../types'
import { Box, Tooltip, IconButton } from '@mui/material'
import { DeleteOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickDetail: (_row: IPropListPrinterKitchenDisplay) => void,
  setOpenModalDelete: (_row: IPropListPrinterKitchenDisplay) => void,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<IPropListPrinterKitchenDisplay>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Delete'>
          <IconButton
            size='large'
            onClick={() => {
              setOpenModalDelete(row.original)
            }}
          >
            <DeleteOutlined />
          </IconButton>
        </Tooltip>
        <Tooltip title='View Details'>
          <Box>
            <IconButton
              size='large'
              onClick={() => {
                onClickDetail(row.original)
              }}
            >
              <RemoveRedEyeOutlined />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false
  },
  {
    accessorKey: 'outletName',
    accessorFn: row => (row.outletName ? row.outletName : '-'),
    header: 'Outlet',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'printerName',
    accessorFn: row => (row.printerName ? row.printerName : '-'),
    header: 'Station Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'sharedName',
    accessorFn: row => (row.sharedName ? row.sharedName : '-'),
    header: 'Shared Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'printerTypeName',
    accessorFn: row => (row.printerTypeName ? row.printerTypeName : '-'),
    header: 'Printer Type',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'printerModeName',
    accessorFn: row => (row.printerModeName ? row.printerModeName : '-'),
    header: 'Printer Mode',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'printerConnectionName',
    accessorFn: row => (row.printerConnectionName ? row.printerConnectionName : '-'),
    header: 'Printer Connection',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'isAutoCut',
    accessorFn: row => (row.isAutoCut ? 'Yes' : 'No'),
    header: 'Active Auto Cut',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'printerPort',
    accessorFn: row => row.printerPort ?? '-',
    header: 'Printer Port',
    Cell: ({ cell }) => cell.getValue<string>() ?? <span>-</span>
  },
  {
    accessorKey: 'charPerLine',
    accessorFn: row => row.charPerLine ?? '-',
    header: 'Character Per Line',
    Cell: ({ cell }) => cell.getValue<string>() ?? <span>-</span>
  }
]

export default columns
