import { Avatar, Badge } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'

import { IListApproval } from '../../types'
import { styled } from '@mui/material/styles'

import { Description } from '@mui/icons-material'

// import moment from 'moment'
// import { Button } from '@mui/material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const BadgeContentErrorSpan = styled('span')(({ theme }) => ({
  width: 5,
  height: 5,
  borderRadius: '50%',
  backgroundColor: theme.palette.error.main,
  boxShadow: `0 0 0 2px ${theme.palette.background.paper}`
}))

const columns = (showDetail: (_row: any) => void, params: any): MRT_ColumnDef<IListApproval>[] => [
  {
    accessorKey: 'req_num_desc',
    header: 'Req Num',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    // enableColumnFilter: false
    size: 50
  },
  {
    accessorKey: 'req_line',
    header: 'Req Line',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    // enableColumnFilter: false
    size: 50
  },
  {
    accessorKey: 'remarks',
    header: 'Notes',
    Cell: ({ cell, row }) => (
      <Badge
        overlap='circular'
        onClick={() => {
          cell.getValue<string>() !== '' && showDetail(row.original)
        }}
        sx={{ cursor: 'pointer' }}
        badgeContent={cell.getValue<string>() && <BadgeContentErrorSpan />}
      >
        <Description />
      </Badge>
    ),
    size: 50
  },
  {
    accessorKey: 'item_code',
    header: 'Item Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    // enableColumnFilter: false
    size: 50
  },
  {
    accessorKey: 'item_desc',
    header: 'Item Desc',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    // enableColumnFilter: false
  },
  {
    accessorKey: 'qty',
    header: 'QTY',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    // enableColumnFilter: false
    size: 50
  },
  {
    accessorKey: 'uom',
    header: 'UoM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    // enableColumnFilter: false
    size: 50
  },
  {
    accessorKey: 'whse_code',
    header: 'WHSE Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    // enableColumnFilter:
    // enableColumnFilter: false
    size: 50
  },
  {
    accessorKey: 'whse_name',
    header: 'WHSE Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    // enableColumnFilter:
    // enableColumnFilter: false
    size: 50
  },
  {
    accessorKey: 'stage_approval',
    header: 'Stage Approval',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'site_code',
    header: 'Site Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    // enableColumnFilter: false
    size: 50
  }
]

export default columns
