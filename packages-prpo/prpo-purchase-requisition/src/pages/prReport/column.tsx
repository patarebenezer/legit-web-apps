import { MRT_ColumnDef } from 'material-react-table'

import { IListPrReport } from '../../types'
import { CoreUtilsNumbro } from '@prpo/utils'

// import { Box } from '@mui/material'
import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (showDetail: (_row: IListPrReport) => void, params: any): MRT_ColumnDef<IListPrReport>[] => [
  {
    header: 'NO',
    Cell: ({ row }) => <>{row.index + 1 + params?.pageSize * (params?.currentPage - 1)}</>,
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'req_num_desc',
    header: 'REQ NUM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'req_line',
    header: 'REQ LINE',
    muiTableBodyCellProps: {
      align: 'center'
    },
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'po_num_desc',
    header: 'PO NUM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>0</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'rfq_num_desc',
    header: 'RFQ NUM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>0</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'item_code',
    header: 'ITEM CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'item_desc',
    header: 'ITEM DESC',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 250
    // enableColumnFilter: false
  },
  {
    accessorKey: 'str_line_status_purchasing',
    header: 'STATUS LINE PURCHASING',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 260
    // enableColumnFilter: false
  },
  {
    accessorKey: 'qty',
    header: 'QTY',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>0</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'uom',
    header: 'UoM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>0</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    header: 'VENDOR',
    accessorKey: 'vendor_code',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <span>
          {row.original.vendor_code} - {row.original.vendor_name}
        </span>
      ) : (
        <span>-</span>
      ),
    // enableColumnFilter: false
    size: 250
  },
  {
    accessorKey: 'after_discount',
    header: 'AFTER DISC',
    muiTableBodyCellProps: {
      align: 'right'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        CoreUtilsNumbro.default.formatCurrency(Number(cell.getValue<string>()).toFixed(2))
      ) : (
        <span>0</span>
      ),
    size: 100
    // enableColumnFilter: false
  },
  {
    accessorKey: 'document_date',
    header: 'DOCUMENT DATE',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    size: 220
    // enableColumnFilter: false
  },
  {
    accessorKey: 'due_date',
    header: 'DUE DATE',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY hh:mm:ss') : <span>-</span>,
    size: 220
  },
  {
    accessorKey: 'site_code',
    header: 'SITE CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'whse_code',
    header: 'WHSE CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'update_date',
    header: 'LAST UPDATED',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY hh:mm:ss') : <span>-</span>,
    size: 220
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
