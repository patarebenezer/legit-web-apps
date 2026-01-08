import { MRT_ColumnDef } from 'material-react-table'
import { CoreUtilsNumbro } from '@prpo/utils'
import { IListMDMatrix } from '../../types'

// import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (showDetail: (_row: IListMDMatrix) => void, params: any): MRT_ColumnDef<IListMDMatrix>[] => [
  {
    header: 'No',
    Cell: ({ row }) => <>{row.index + 1 + params?.pageSize * (params?.currentPage - 1)}</>,
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'product_code',
    header: 'Product Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'whse_code',
    header: 'WHSE Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'whse_name',
    header: 'WHSE Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 100
  },
  {
    accessorKey: 'amount',
    header: 'Amount',
    muiTableBodyCellProps: {
      align: 'right'
    },
    muiTableHeadCellProps: {
      align: 'center'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>0</span>,
    enableColumnFilter: false,
    size: 100
  },
  {
    accessorKey: 'approval_level',
    header: 'Approval Level',
    muiTableBodyCellProps: {
      align: 'center'
    },
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>0</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'stage_approval',
    header: 'Stage Approval',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'approver_1',
    header: 'Approver 1',
    Cell: ({ cell }) => (cell.getValue<any>() ? cell.getValue<any>().username : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'approver_2',
    header: 'Approver 2',
    Cell: ({ cell }) => (cell.getValue<any>() ? cell.getValue<any>().username : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'approver_3',
    header: 'Approver 3',
    Cell: ({ cell }) => (cell.getValue<any>() ? cell.getValue<any>().username : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'notify_1',
    header: 'Notify 1',
    Cell: ({ cell }) => (cell.getValue<any>() ? cell.getValue<any>().username : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'notify_2',
    header: 'Notify 2',
    Cell: ({ cell }) => (cell.getValue<any>() ? cell.getValue<any>().username : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'notify_3',
    header: 'Notify 3',
    Cell: ({ cell }) => (cell.getValue<any>() ? cell.getValue<any>().username : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  }
]

export default columns
