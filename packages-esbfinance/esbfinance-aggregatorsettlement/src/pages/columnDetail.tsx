import { MRT_ColumnDef } from 'material-react-table';
import { IListAggregatorSattlementDetail } from '../types';
import moment from 'moment';

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (params: any): MRT_ColumnDef<IListAggregatorSattlementDetail>[] => [
  {
    header: 'No',
    Cell: ({ row }) => (
      <>{row.index + 1 + (params?.data?.length * (params?.currentPage - 1))}</>
    ),
    enableColumnFilter: false,
    size: 50,
  },
  {
    accessorKey: 'store_name',
    header: 'Store Name',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>,
    enableColumnFilter: false,
  },
  {
    accessorKey: 'trans_date',
    header: 'Trans Date',
    Cell: ({ cell }) =>
      moment(cell.getValue<string>()).format('DD-MM-YYYY HH:mm:ss')
    // cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>,
  },
  {
    accessorKey: 'net_amount',
    header: 'Net Amount',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        <a className="text-primary">{cell.getValue<string>()}</a>
      ) : (
        <span>-</span>
      ),
    enableColumnFilter: false,
  },
  {
    accessorKey: 'gross_amount',
    header: 'Gross Amount',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        <a className="text-primary">{cell.getValue<string>()}</a>
      ) : (
        <span>-</span>
      ),
    enableColumnFilter: false,
  },
  {
    accessorKey: 'tax_pb1',
    header: 'Tax (PB1)',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        <a className="text-primary">{cell.getValue<string>()}</a>
      ) : (
        <span>-</span>
      ),
    enableColumnFilter: false,
  },
  {
    accessorKey: 'mdr_amount',
    header: 'MDR',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        <a className="text-primary">{cell.getValue<string>()}</a>
      ) : (
        <span>-</span>
      ),
    enableColumnFilter: false,
  },
  {
    accessorKey: 'discount_amount',
    header: 'Discount',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        <a className="text-primary">{cell.getValue<string>()}</a>
      ) : (
        <span>-</span>
      ),
    enableColumnFilter: false,
  },
  {
    accessorKey: 'promotion_amount',
    header: 'Promotion',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        <a className="text-primary">{cell.getValue<string>()}</a>
      ) : (
        <span>-</span>
      ),
    enableColumnFilter: false,
  },
  {
    accessorKey: 'wht_amount',
    header: 'WHT',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        <a className="text-primary">{cell.getValue<string>()}</a>
      ) : (
        <span>-</span>
      ),
    enableColumnFilter: false,
  },
];

export default columns;
