import { MRT_ColumnDef } from 'material-react-table'

import { IListRfqGenerateList } from '../../types'

// import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (): MRT_ColumnDef<any>[] => [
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
    accessorKey: 'req_num_desc',
    header: 'Req Num',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    // enableColumnFilter: false
  },
  {
    accessorKey: 'req_line',
    header: 'Req Line',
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
