import { MRT_ColumnDef } from 'material-react-table'

import { IListApprovalHead } from '../../types'

import moment from 'moment'
// import { Button } from '@mui/material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (showDetail: (_row: IListApprovalHead) => void, params: any): MRT_ColumnDef<IListApprovalHead>[] => [
  {
    header: 'No',
    Cell: ({ row }) => <>{row.index + 1 + params?.pageSize * (params?.currentPage - 1)}</>,
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'req_num_desc',
    header: 'Req Num',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
    // enableColumnFilter: false
  },
  {
    accessorKey: 'count_detail',
    header: 'Count',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
    // enableColumnFilter: false
  },
  {
    accessorKey: 'stage_approval',
    header: 'Stage',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
    // enableColumnFilter: false
  },
  // {
  //   // accessorKey: 'stage',
  //   header: 'Stage Approval',
  //   Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
  //   size: 50
  //   // enableColumnFilter: false
  //   // enableColumnFilter: false
  // },
  {
    accessorKey: 'whse_code',
    header: 'WHSE Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    // enableColumnFilter: false
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'created_by',
    header: 'Requested By',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
    // enableColumnFilter: false
  },
  {
    accessorKey: 'document_date',
    header: 'Requested',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    // enableColumnFilter: false
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'due_date',
    header: 'Due Date',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    // enableColumnFilter: false
    size: 50
    // enableColumnFilter: false
  }
]

export default columns
