import { MRT_ColumnDef } from 'material-react-table'

import { IListPrHistory } from '../../types'
import { CoreUtilsNumbro } from '@prpo/utils'

import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (showDetail: (_row: IListPrHistory) => void, params: any): MRT_ColumnDef<IListPrHistory>[] => [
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
    accessorKey: 'status_header',
    header: 'Req Status',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'req_price',
    header: 'Requisitions Cost',
    muiTableBodyCellProps: {
      align: 'right'
    },
    muiTableHeadCellProps: {
      align: 'center'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        CoreUtilsNumbro.default.formatCurrency(Number(cell.getValue<string>()).toFixed(2))
      ) : (
        <span>0</span>
      ),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'created_by.username',
    header: 'Created By',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'document_date',
    header: 'Document Date',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    enableColumnFilter: false,
    size: 50
  }
]

export default columns
