import { MRT_ColumnDef } from 'material-react-table'

import { IListPoReport } from '../../types'

import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (showDetail: (_row: IListPoReport) => void, params: any): MRT_ColumnDef<IListPoReport>[] => [
  // {
  //   header: 'No',
  //   Cell: ({ row }) => <>{row.index + 1 + params?.data?.length * (params?.currentPage - 1)}</>,
  //   enableColumnFilter: false,
  //   size: 50
  // },
  {
    accessorKey: 'po_num_desc',
    header: 'Po Num',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 70
    // enableColumnFilter: false
  },
  {
    accessorKey: 'whse_code',
    header: 'Whse Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 30
    // enableColumnFilter: false
  },
  {
    header: 'Vendor',
    accessorKey: 'vendor_code',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <span>
          {row.original.vendor_code} - {row.original.vendor_name}
        </span>
      ) : (
        <span>-</span>
      ),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'po_date',
    header: 'PO Date',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        moment(cell.getValue<string>()).format('DD-MM-YYYY')
      ) : (
        // <a className="text-primary">{cell.getValue<string>()}</a>
        <span>-</span>
      ),
    enableColumnFilter: false,
    size: 50
  },
  // {
  //   accessorKey: 'due_date',
  //   header: 'Due Date',
  //   Cell: ({ cell }) =>
  //     cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
  //   enableColumnFilter: false,
  //   size: 50
  // },
  {
    accessorKey: 'str_po_status',
    header: 'PO Status',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
  }
  // {
  //   header: 'Action',
  //   Cell: ({ row }) => (
  //     <Button
  //       color='primary'
  //       variant='contained'
  //       size='small'
  //       onClick={() => {
  //         showDetail(row.original)
  //       }}
  //     >
  //       <div style={{ color: 'white' }}>Detail</div>
  //     </Button>
  //   ),
  //   enableColumnFilter: false
  // }
]

export default columns
