import { MRT_ColumnDef } from 'material-react-table'
import { CoreUtilsNumbro } from '@prpo/utils'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (showDetail: (_row: any) => void, params: any): MRT_ColumnDef<any>[] => [
  {
    accessorKey: 'rfq_num_desc',
    header: 'Rfq Num',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    // enableColumnFilter: false
  },
  {
    accessorKey: 'rfq_line',
    header: 'Rfq Line',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    // enableColumnFilter: false
  },
  {
    accessorKey: 'item_code',
    header: 'Item Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    // enableColumnFilter: false
  },
  {
    accessorKey: 'item_desc',
    header: 'Item Desc',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    // enableColumnFilter: false
  },
  {
    accessorKey: 'qty',
    header: 'Qty',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    // enableColumnFilter: false
  },
  {
    accessorKey: 'vendor_code',
    header: 'Selected Vendor Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    // enableColumnFilter: false
    size: 220
  },
  {
    accessorKey: 'vendor_name',
    header: 'Selected Vendor Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    // enableColumnFilter: false
    size: 220
  },
  {
    accessorKey: 'after_discount',
    header: 'Selected Price',
    muiTableBodyCellProps: {
      align: 'right'
    },
    muiTableHeadCellProps: {
      align: 'center'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>0</span>
    // enableColumnFilter: false
  },
  {
    accessorKey: 'vendor_curr',
    header: 'Currency',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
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
