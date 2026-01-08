import { IconButton, Tooltip } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'

import { Info, FactCheck } from '@mui/icons-material'
import { Box } from '@mui/system'

// import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (showHistory: (_row: any) => void, rfqNumSelected: any): MRT_ColumnDef<any>[] => [
  {
    accessorKey: 'rfq_num_desc',
    header: 'Rfq Num',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 10
    // enableColumnFilter: false
  },
  {
    accessorKey: 'total_line',
    header: 'Total Line',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 10
    // enableColumnFilter: false
  },
  // {
  //   accessorKey: 'rfq_action',
  //   header: 'Status',
  //   Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
  //   size: 50
  //   // enableColumnFilter: false
  // },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Tooltip title='RFQ History'>
          <IconButton
            aria-label='info'
            sx={{ color: row.original.rfq_num_desc === rfqNumSelected ? 'white' : '#666CFF' }}
            onClick={() => showHistory(row.original)}
          >
            <FactCheck />
          </IconButton>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false,
    size: 120
  }
]

export default columns
