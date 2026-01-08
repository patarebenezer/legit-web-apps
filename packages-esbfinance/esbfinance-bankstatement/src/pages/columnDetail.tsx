import { MRT_ColumnDef } from 'material-react-table';
import { IListBankStatementDetail } from '../types';
import moment from 'moment';

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (
  params: any
): MRT_ColumnDef<IListBankStatementDetail>[] => [
    {
      header: 'No',
      Cell: ({ row }) => (
        <>{row.index + 1 + (params?.data?.length * (params?.currentPage - 1))}</>
      ),
      enableColumnFilter: false,
      size: 50,
    },
    // {
    //   accessorKey: 'tgl_transaksi',
    //   header: 'Tgl Transaksi',
    //   Cell: ({ cell }) =>
    //     moment(cell.getValue<string>()).format('DD-MM-YYYY'),
    //   // cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>,
    //   enableColumnFilter: false,
    // },
    {
      accessorKey: 'tgl_transaksi_aggregator',
      header: 'Tgl Sales',
      Cell: ({ cell }) =>
        moment(cell.getValue<string>()).format('DD-MM-YYYY HH:mm:ss'),
      enableColumnFilter: false,
    },
    {
      accessorKey: 'remarks',
      header: 'Remarks',
      Cell: ({ cell }) =>
        cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>,
    },
    {
      accessorKey: 'aggregator_name',
      header: 'Aggregator Name',
      Cell: ({ cell }) =>
        cell.getValue<string>() ? (
          <a className="text-primary">{cell.getValue<string>()}</a>
        ) : (
          <span>-</span>
        ),
      enableColumnFilter: false,
    },
    {
      accessorKey: 'amount',
      header: 'Amount',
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
