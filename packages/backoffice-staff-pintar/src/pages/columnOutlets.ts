import { MRT_ColumnDef } from 'material-react-table'
import { ListOutletByCampaignIdProps } from 'src/types'

const columnOutlets = (): MRT_ColumnDef<ListOutletByCampaignIdProps>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1,
    size: 5
  },
  {
    header: 'Outlet Name',
    accessorKey: 'outletName'
  },
  {
    header: 'Outlet Code',
    accessorKey: 'outletCode'
  }
]

export default columnOutlets
